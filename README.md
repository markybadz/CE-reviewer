# CE Board Exam Reviewer

A practice app for the Philippine Civil Engineering licensure exam. It covers the three board subjects:

- **MSTE**: Mathematics, Surveying & Transportation Engineering
- **HGE**: Hydraulics & Geotechnical Engineering
- **PSAD**: Structural Design & Construction

## Features

- **Practice mode**: answer an item, check it, and read the worked solution right away.
- **Mock exam mode**: timed session (minutes per item is adjustable), answers and solutions shown at the end, scored against the 70% passing mark.
- **Retry missed items**: run a session with only the questions you got wrong last time.
- **Progress page**: coverage and accuracy per subject, weakest topics, and recent session scores. Progress is saved in the browser (localStorage).

## All-free mode (current)

The app is free for everyone right now: GitHub Pages serves the repo itself (https://markybadz.github.io/CE-reviewer/), where `config.js` has `FULL_BUILD = true`, so every question, mock exams and Hard mode are open and there is no Unlock button. The Android APK carries everything too and is published to GitHub Releases. The Donate screen stays.

To start selling later: set the repo variable `PAID_MODE` to `true`, then follow "Free and full versions" and "Deploying" below (Cloudflare secrets, then make the repo private). All the paid-mode code stays in the repo.

## Free and full versions

The public site and the Android APK carry only the **free set** (about 100 fixed questions plus 12 easy random-number sets, see `FREE_FIXED` and `FREE_TEMPLATES` in `tools/build.mjs`). Everything else (the full bank, mock exams, Hard mode and Hard weekly challenges) unlocks with a code:

- **Own codes** (`CE-XXXX-XXXX-XXXX-XXXX`) for GCash / Maya sales. Make them on the seller page, `<site>/admin/`.
- **Gumroad license keys** work as codes once `GUMROAD_PRODUCT_ID` is set.

How it is protected: `tools/build.mjs` writes the free site to `dist/` and the paid questions into `build/pro-bundle.mjs`, which only the Cloudflare Pages Function `functions/api/pro.js` imports. A phone gets it after `/api/unlock` accepts its code and keeps it for offline use. Each code works on `MAX_DEVICES` phones (default 3); the seller page can check, move (clear phones) or turn off a code. The repo itself must stay **private**, because it holds every question.

Server settings (set by the deploy workflow, see below): secrets `CODE_SECRET`, `ADMIN_PASSWORD`, optional `GUMROAD_PRODUCT_ID`, `MAX_DEVICES`; KV binding `UNLOCKS`. The server code is in `server/lib.js` and `functions/api/`.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`: build the free site and paid bundle, test the unlock server, build the Android APK from the free site, and publish all of it to Cloudflare Pages (APK at `<site>/install/CE-Reviewer.apk`).

GitHub repo settings it needs: secrets `CLOUDFLARE_API_TOKEN` (permissions: Account > Cloudflare Pages > Edit and Account > Workers KV Storage > Edit), `CLOUDFLARE_ACCOUNT_ID`, `ADMIN_PASSWORD`, `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`. Optional variables: `BUY_GUMROAD_URL`, `BUY_FACEBOOK_URL`, `PRICE_TEXT`, `GUMROAD_PRODUCT_ID`, `MAX_DEVICES`, `SITE_URL` (only for a custom domain), `CF_PAGES_PROJECT`.

Nothing has to be set up in the Cloudflare dashboard: `tools/cloudflare-setup.mjs` (run by the workflow) creates the Pages project, the `ce-unlocks` KV namespace bound as `UNLOCKS`, and the server secrets (`CODE_SECRET` is made once at random and never changed; `ADMIN_PASSWORD` and `GUMROAD_PRODUCT_ID` are copied from GitHub on every deploy). The run summary shows the site address.

To ship an update, bump `version.js` and push to `main`. Open websites show "A new version is ready", and the Android app compares its version with the site's `version.js` and offers the new APK. Unlocked phones fetch new paid questions once a day.

iPhone/iPad: `install/CE-Reviewer-iOS.mobileconfig` adds a Home Screen icon for the site (the build points it at `SITE_URL`). A real `.ipa` would need a paid Apple Developer account.

## Content rules

Only original problems and generated ones. Nothing is copied or paraphrased from commercial reviewers (Chua, MegaReview, Gillesania, Besavilla, Sta. Maria, Schaum's and the like). Problem types seen in past boards are written with new numbers and wording and their answers recomputed (ids `bt*`, `r23-*`, `r25-*`). Reference PDFs are never committed; users can keep their own on the My PDFs tab, stored only on their phone.

## Run it

Open `index.html` in a browser, or serve the folder (`python3 -m http.server 8000`). Run straight from the repo, the app has every question unlocked (`config.js` sets `FULL_BUILD`).

To try the real free/paid split with the unlock server:

```sh
node tools/build.mjs && node tools/serve.mjs   # http://localhost:8788, seller page /admin/ (password: admin)
node tools/test-server.mjs "$PWD"              # unlock server tests
```

## Add questions

Questions live in `data/questions.js` and `data/questions-web.js`; random-number templates in `data/generators.js`. New questions are paid content unless `tools/build.mjs` marks them free. Each entry looks like this:

```js
{
  id: "hge-011", subject: "HGE", topic: "Fluid Statics",
  q: "Question stem…",
  choices: ["A", "B", "C", "D"],
  answer: 0,            // index of the correct choice
  solution: "Worked solution shown after answering",
}
```

`subject` must be one of `MSTE`, `HGE` or `PSAD`. Choices are shuffled each time an item is shown.
