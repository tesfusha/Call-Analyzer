import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function collectUsedFlaticonClasses(dir: string, out: Set<string>): void {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectUsedFlaticonClasses(full, out);
    } else if (/\.(ts|tsx|js|jsx|html|css)$/.test(entry.name)) {
      const text = fs.readFileSync(full, 'utf8');
      const matches = text.match(/fi-rr-[a-z0-9-]+/g);
      if (matches) {
        for (const m of matches) out.add(m);
      }
    }
  }
}

/**
 * Keeps only modern woff2 (eliminating ~1.61 MB of legacy .eot/.woff assets from dist & APK)
 * and trims ~153 kB of unused Flaticon glyph rules down to only the fi-rr-* icons used in src/.
 */
function trimFlaticonUicons(srcRoot: string): Plugin {
  return {
    name: 'trim-flaticon-uicons',
    enforce: 'pre',
    transform(code, id) {
      const normalized = id.replace(/\\/g, '/');
      if (!normalized.endsWith('@flaticon/flaticon-uicons/css/regular/rounded.css')) {
        return null;
      }

      const used = new Set<string>();
      collectUsedFlaticonClasses(srcRoot, used);

      // Keep only woff2 inside @font-face (100% supported on Android WebView / Chrome / Safari / Firefox)
      const fontFaceMatch = code.match(/@font-face\{[^}]+\}/);
      const baseRuleMatch = code.match(/i\[class\^=fi-rr-\][^}]+\}/);
      if (!fontFaceMatch || !baseRuleMatch) {
        return null;
      }

      const woff2FontFace = fontFaceMatch[0].replace(
        /src:[^;]+;/,
        (srcDecl) => {
          const woff2 = srcDecl.match(/url\([^)]+\.woff2[^)]*\)\s*format\(["']woff2["']\)/);
          return woff2 ? `src:${woff2[0]};` : srcDecl;
        },
      );

      const keptRules: string[] = [woff2FontFace, baseRuleMatch[0]];
      const glyphRegex = /\.(fi-rr-[a-z0-9-]+):before\{[^}]+\}/g;
      let match: RegExpExecArray | null;
      while ((match = glyphRegex.exec(code)) !== null) {
        if (used.has(match[1])) {
          keptRules.push(match[0]);
        }
      }

      return {
        code: keptRules.join(''),
        map: null,
      };
    },
  };
}

export default defineConfig(async ({command}) => {
  const srcRoot = path.resolve(import.meta.dirname, 'src');
  const buildOnlyPlugins =
    command === 'build'
      ? [
          trimFlaticonUicons(srcRoot),
          (await import('vite-plugin-pwa')).VitePWA({
            registerType: 'autoUpdate',
            includeAssets: [
              'logo.png',
              'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'Call Analyzer - ETH',
          short_name: 'CallAnalyzer',
          description:
            'Ethiopian call history analytics, dual-SIM Birr cost tracking, quiet-contact reminders, and 13-month Ethiopian calendar.',
          theme_color: '#FFFFFF',
          background_color: '#F5F7FA',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          globIgnores: ['**/*.eot', '**/*.woff'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallbackDenylist: [/^\/api\//, /^\/__/],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
          type: 'module',
        },
      }),
        ]
      : [
          {
            name: 'dev-pwa-register-stub',
            resolveId(id) {
              if (id === 'virtual:pwa-register') return '\0virtual:pwa-register';
              return null;
            },
            load(id) {
              if (id === '\0virtual:pwa-register') {
                return 'export function registerSW() { return async () => {}; }\n';
              }
              return null;
            },
          } satisfies Plugin,
        ];

  return {
    plugins: [react(), tailwindcss(), ...buildOnlyPlugins],
    optimizeDeps: {
      // Only crawl the real app entry — never scan .agents/ or android/ HTML files on cold start.
      entries: ['index.html'],
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      cssTarget: 'chrome87',
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/firebase/')) return 'vendor-firebase';
            if (id.includes('node_modules/recharts/')) return 'vendor-recharts';
            if (id.includes('node_modules/motion/')) return 'vendor-motion';
            if (id.includes('node_modules/lucide-react/')) return 'vendor-icons';
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch:
        process.env.DISABLE_HMR === 'true'
          ? null
          : {
              ignored: [
                '**/.agents/**',
                '**/android/**',
                '**/dist/**',
                '**/dev-dist/**',
                '**/tests/**',
                '**/graphify-out/**',
              ],
            },
    },
  };
});
