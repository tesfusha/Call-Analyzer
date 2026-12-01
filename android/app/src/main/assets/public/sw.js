/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "2a52cf8999d01941e69918feded65ebe"
  }, {
    "url": "pwa-512x512.png",
    "revision": "1e3f7db10e47bf4d181d4131fee06b2a"
  }, {
    "url": "pwa-192x192.png",
    "revision": "0e911bf8a3cd63e229cab0ae295d8ea7"
  }, {
    "url": "logo.png",
    "revision": "03d51680ae0407a3a285604e60f008c4"
  }, {
    "url": "index.html",
    "revision": "4109a34878eb9624552271d58a71848c"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "32eb893c0ecb5d830357a4c99941b9aa"
  }, {
    "url": "assets/web-CbhBmkoN.js",
    "revision": null
  }, {
    "url": "assets/web-CIEdly91.js",
    "revision": null
  }, {
    "url": "assets/web-BKQEVVqW.js",
    "revision": null
  }, {
    "url": "assets/vendor-recharts-DV2Utsxt.js",
    "revision": null
  }, {
    "url": "assets/vendor-motion-DPPNDVKt.js",
    "revision": null
  }, {
    "url": "assets/vendor-icons-CEWermxV.js",
    "revision": null
  }, {
    "url": "assets/vendor-firebase-BTqKuq4A.js",
    "revision": null
  }, {
    "url": "assets/useLockBodyScroll-CNhkR6VG.js",
    "revision": null
  }, {
    "url": "assets/use-reduced-motion-Dq6x_zlA.js",
    "revision": null
  }, {
    "url": "assets/uicons-regular-rounded-J3WOUERV-0sU45oCT.woff2",
    "revision": null
  }, {
    "url": "assets/schedule-CdWWXujx.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-BWaJ3C7D.js",
    "revision": null
  }, {
    "url": "assets/purify.es-Chx6Wqs2.js",
    "revision": null
  }, {
    "url": "assets/pdfExport-Bhw-KuWy.js",
    "revision": null
  }, {
    "url": "assets/milestoneShare-B-2OCtSm.js",
    "revision": null
  }, {
    "url": "assets/jspdf.plugin.autotable-D3GmMTme.js",
    "revision": null
  }, {
    "url": "assets/jspdf.es.min-BIuJ7Pkk.js",
    "revision": null
  }, {
    "url": "assets/index.es-DU4XWMCy.js",
    "revision": null
  }, {
    "url": "assets/index-D_Vj51hl.css",
    "revision": null
  }, {
    "url": "assets/index-C7o7Nbj7.js",
    "revision": null
  }, {
    "url": "assets/html2canvas-C3WgL5rV.js",
    "revision": null
  }, {
    "url": "assets/esm-CAsBuSwt.js",
    "revision": null
  }, {
    "url": "assets/backNavigation-CIIDZUcq.js",
    "revision": null
  }, {
    "url": "assets/WishComposerModal-CMKNfCJV.js",
    "revision": null
  }, {
    "url": "assets/WhatsNewModal-CAUdldBF.js",
    "revision": null
  }, {
    "url": "assets/UsageTab-B76wxEFu.js",
    "revision": null
  }, {
    "url": "assets/UpdateNoticeModal-BrNi5W_L.js",
    "revision": null
  }, {
    "url": "assets/TrendChartV106-U662hsjv.js",
    "revision": null
  }, {
    "url": "assets/SpecialEventsEditor-CZQ1weJH.js",
    "revision": null
  }, {
    "url": "assets/SettingsTab-CbkuCWJT.js",
    "revision": null
  }, {
    "url": "assets/RemindersModal--xrp9nVu.js",
    "revision": null
  }, {
    "url": "assets/PromoVideoStudio-C88IpF2D.js",
    "revision": null
  }, {
    "url": "assets/PeopleViewV106-CnKtAv8G.js",
    "revision": null
  }, {
    "url": "assets/LandingHeroV105-CIYJGtzG.js",
    "revision": null
  }, {
    "url": "assets/HelpSupportModal-BQJ7UQoz.js",
    "revision": null
  }, {
    "url": "assets/EthiopianCalendarView-Di17s5Gh.js",
    "revision": null
  }, {
    "url": "assets/DateTimePicker-DFFBo8Sh.js",
    "revision": null
  }, {
    "url": "assets/DateRangePicker-CVBE_wGr.js",
    "revision": null
  }, {
    "url": "assets/ContactMilestoneModal-qwTWVC2l.js",
    "revision": null
  }, {
    "url": "assets/ContactDetailModal-uDRhgevH.js",
    "revision": null
  }, {
    "url": "assets/CallsContext-CsqO86Ls.js",
    "revision": null
  }, {
    "url": "assets/CallDetailModal-CkkoUXdM.js",
    "revision": null
  }, {
    "url": "assets/AppShellV110-Bhogazja.js",
    "revision": null
  }, {
    "url": "assets/AppShellV107-WbdHBKCo.js",
    "revision": null
  }, {
    "url": "assets/AppShellV106-BvfSkfxv.js",
    "revision": null
  }, {
    "url": "assets/AppGuideModal-D33NWlYN.js",
    "revision": null
  }, {
    "url": "assets/AndroidPermissionsModal-D3k1w53t.js",
    "revision": null
  }, {
    "url": "assets/AnalyticsTab-Ckt4LPTr.js",
    "revision": null
  }, {
    "url": "assets/AdminTab-HHUQ1koA.js",
    "revision": null
  }, {
    "url": "assets/AchievementsModal-IasCkjUG.js",
    "revision": null
  }, {
    "url": "assets/aistudio/image_fbb59671.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_f8ced35a.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_f6896df8.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_f0f23aa5.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_e5098aa9.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_d6ef650c.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_c90b73fb.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_c8eba0ec.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_c7692eea.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_ae26741c.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_a2dc812c.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_917c0aee.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_773e9016.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_6b20a983.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_64ebf1f0.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_514d07fc.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_511718c6.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_46f7b5e5.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_3706b578.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_314f0b6d.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_2d985a36.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_2549b22e.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_0e34bf14.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_08af2589.png",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "32eb893c0ecb5d830357a4c99941b9aa"
  }, {
    "url": "logo.png",
    "revision": "03d51680ae0407a3a285604e60f008c4"
  }, {
    "url": "pwa-192x192.png",
    "revision": "0e911bf8a3cd63e229cab0ae295d8ea7"
  }, {
    "url": "pwa-512x512.png",
    "revision": "1e3f7db10e47bf4d181d4131fee06b2a"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "2a52cf8999d01941e69918feded65ebe"
  }, {
    "url": "manifest.webmanifest",
    "revision": "55ff1376239ab76eddbe649f20e2a127"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api\//, /^\/__/]
  }));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
