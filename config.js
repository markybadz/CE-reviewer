// Store and site settings. This copy is for running the app straight from the repo, where every
// question is present, so it counts as the full version. tools/build.mjs writes the public copy
// (FULL_BUILD = false, links and site address from the deploy settings).
self.FULL_BUILD = true;
self.STORE_BUILD = false;     // true only in the Google Play build (no Donate screen, no APK update check)
self.SITE_URL = "";          // where the server lives, e.g. https://ce-reviewer.pages.dev
self.BUY_GUMROAD_URL = "";   // Gumroad product page
self.BUY_FACEBOOK_URL = "";  // Facebook page for GCash / Maya orders
self.PRICE_TEXT = "";        // e.g. "₱499, one-time"
self.PRO_COUNTS = null;      // filled in by the build
