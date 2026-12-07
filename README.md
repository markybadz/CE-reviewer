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

## Install on a phone (free)

Install page with both files: **https://markybadz.github.io/CE-reviewer/install/**

- Android: `CE-Reviewer.apk` (from GitHub Releases)
- iPhone/iPad: `install/CE-Reviewer-iOS.mobileconfig`, a Home Screen profile that adds the app icon (open in Safari → Settings → Profile Downloaded → Install). A real `.ipa` would need a paid Apple Developer account and the App Store.


The app is a Progressive Web App, so it installs from the browser on any Android brand or iPhone, with no app store and no cost. Once installed it opens full screen and works offline.

- **Android (Samsung, Xiaomi, Oppo, Vivo, realme, etc.)**: open the app link in Chrome, then tap **Install** on the banner (or ⋮ menu → **Install app / Add to Home screen**).
- **iPhone / iPad**: open the link in Safari, tap **Share**, then **Add to Home Screen**.

Installing needs the app served over HTTPS (for example GitHub Pages or Netlify). Opening `index.html` directly from disk works for studying but can't be installed.

## Releasing an update

1. Change the number in `version.js` (for example `1.1.0` → `1.2.0`).
2. Push to `main`.

That's it. The website shows open copies an **"A new version is ready – Refresh"** bar, the offline cache switches to the new version, and GitHub builds a new APK published as release `v1.2.0`. The Android app checks the latest release when it opens and offers **Download** when a newer version exists. Pushing without a version bump still updates the website content and rebuilds the APK under the same release.

## Android APK

Every push to `main` builds an Android app with Capacitor (`.github/workflows/android-apk.yml`) and publishes it as a release tagged with the version from `version.js`:

https://github.com/markybadz/CE-reviewer/releases/latest/download/CE-Reviewer.apk

Open that link on an Android phone, download, and allow installing from your browser when asked. The app bundles all questions and works fully offline.

Signing: without a saved key each build is signed with a fresh key, so installing a newer APK over an older one requires uninstalling first (progress is lost). To let phones update in place, add repo secrets `ANDROID_KEYSTORE_B64` (base64 of a .jks with alias `cereviewer`) and `ANDROID_KEYSTORE_PASSWORD`.

## Reference PDFs

The References tab lists the past board exams and books the questions are drawn from (`data/references.js`). The PDFs are not committed. For local use, copy them into `references/` and set `REFERENCE_FILES_INCLUDED = true` in `data/references.js`; the tab then links to each file.

## Run it

No install or build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Add questions

All questions live in `data/questions.js`. Each entry looks like this:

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
