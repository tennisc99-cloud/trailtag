# Trailtag

UTM Builder by [People Go Places](https://peoplegoplaces.digital). Creates campaign links, checks them against the GA4 channel rules and keeps them in a shared team library.

`app/` holds the finished web app. Netlify and Vercel publish exactly this folder, without a build step. Every push to `main` goes live by itself.

Settings are in `app/config.js`. The key in that file is the public database key and may be visible. Never add a secret key, a password or personal data to this repository.
