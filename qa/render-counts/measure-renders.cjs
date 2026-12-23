// Counts React component renders for a few guest-mode actions, so a refactor of
// the CallsContext slices can be compared before and after.
//
// Usage:
//   npx vite build --minify false --outDir /tmp/ca-named   # readable component names
//   npx vite preview --port 4173 --outDir /tmp/ca-named
//   node qa/render-counts/measure-renders.cjs http://localhost:4173/
//
// Uses the Playwright that ships with the environment (require('playwright')).
// The counter is a minimal React DevTools hook: after each commit it walks the
// fiber tree and counts function components that did work in that commit. Like
// DevTools, it does not descend into a subtree React bailed out of, because
// such a subtree keeps the previous commit's fibers and their old flags.
// Numbers vary a little between runs for chart animations; the rest are stable.

const { chromium } = require('playwright');

const DEVTOOLS_HOOK = `
(() => {
  const stats = { commits: 0, renders: 0, byName: {} };
  window.__renderStats = stats;
  window.__resetRenderStats = () => { stats.commits = 0; stats.renders = 0; stats.byName = {}; };
  const PERFORMED_WORK = 1;
  const FUNCTION_TAGS = new Set([0, 11, 14, 15]); // function, forwardRef, memo, simple memo
  const walk = (rootFiber) => {
    const stack = [rootFiber];
    while (stack.length) {
      const f = stack.pop();
      if (!f) continue;
      if (FUNCTION_TAGS.has(f.tag) && (f.flags & PERFORMED_WORK)) {
        stats.renders++;
        const t = f.type && (f.type.type || f.type.render || f.type);
        const name = (t && (t.displayName || t.name)) || 'anonymous';
        stats.byName[name] = (stats.byName[name] || 0) + 1;
      }
      if (f.sibling) stack.push(f.sibling);
      if (f.child && !(f.alternate && f.child === f.alternate.child)) stack.push(f.child);
    }
  };
  window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
    supportsFiber: true, renderers: new Map(), isDisabled: false,
    inject(renderer) { const id = this.renderers.size + 1; this.renderers.set(id, renderer); return id; },
    onCommitFiberRoot(_id, root) { stats.commits++; walk(root.current); },
    onCommitFiberUnmount() {}, onPostCommitFiberRoot() {}, checkDCE() {},
  };
})();`;

async function main() {
  const url = process.argv[2] || 'http://localhost:4173/';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
  page.setDefaultTimeout(5000);
  await page.addInitScript(DEVTOOLS_HOOK);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  const measure = async (label, action) => {
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.__resetRenderStats());
    await action();
    await page.waitForTimeout(2000);
    const s = await page.evaluate(() => window.__renderStats);
    const top = Object.entries(s.byName)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, n]) => `${name}:${n}`)
      .join(' ');
    console.log(`${label.padEnd(30)} commits=${String(s.commits).padStart(3)} renders=${String(s.renders).padStart(5)} | ${top}`);
  };

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(6000);
  await page.getByText('Continue as Guest').click();
  await page.waitForTimeout(2500);
  await page.getByText('Skip', { exact: true }).click();
  await page.waitForTimeout(1500);
  const nav = page.locator('nav').last().locator('button, a');

  // Alerts slice only, with the Calls tab underneath.
  await page.locator('header button[aria-label^="Notifications"]').click();
  await page.waitForTimeout(1500);
  await measure('alerts: mark read', () => page.getByRole('button', { name: /^Mark read/ }).click());
  await measure('alerts: snooze today', () => page.getByRole('button', { name: 'Snooze today' }).click());
  await page.getByRole('button', { name: 'Close notifications' }).click();

  // I18n slice: nearly every component reads `t`, so most of the tree re-renders.
  await nav.nth(5).click();
  await page.waitForTimeout(1500);
  await measure('i18n: switch to Amharic', () => page.getByText('አማርኛ', { exact: true }).first().click());
  await measure('i18n: switch to English', () => page.getByText('EN', { exact: true }).first().click());

  // Tab switches are App-local state, not context.
  await measure('tab: open Calls', () => nav.nth(0).click());
  await measure('tab: open Analytics', () => nav.nth(1).click());

  console.log('page errors:', errors.length ? JSON.stringify(errors) : 'none');
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
