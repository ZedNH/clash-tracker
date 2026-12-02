# Clash Tracker (TH1 – TH19)

Clean, visual Clash of Clans companion app for **Android (APK)** and **Web**.

- **Live Web App:** https://zednh.github.io/clash-tracker/
- **Direct Android APK Download:** https://github.com/ZedNH/clash-tracker/releases/latest/download/ClashTracker.apk

## Features
- **Town Hall 1 – 19 Max Levels:** Real in-game sprites for every building, defense, trap, hero (including Dragon Duke), pet, troop, spell, siege, and equipment.
- **Interactive Item Detail Popup:** Tap any item to inspect its large artwork, preview visual appearance across every level, view TH1–TH19 caps, and edit your village level.
- **Village Upgrade Planner:** Paste your Clash of Clans JSON export (`Settings → More Settings → Data Export`) or edit manually to see Gold, Elixir, Dark Elixir, Builder time, and step-by-step upgrade priority.
- **Clan War Attack Helper:** Visual army & Hero Equipment recommendations tailored to enemy Town Hall, base shape, and Inferno mode.
- **Equipment Ore Calculator & Visual Army Builder.**

## Pushing In-App Updates to the APK
Every `git push` to `main` triggers GitHub Actions (`.github/workflows/deploy-and-release.yml`):
1. Automatically increments `buildNumber` and writes your commit message into `version.json`.
2. Packages `ota-bundle.zip` and deploys it to GitHub Pages.
3. Rebuilds a signed `ClashTracker.apk` on GitHub Releases.
4. Players who already have the APK installed automatically see **"Update Ready"** inside the app and can tap **Update Inside App Now** to apply the update immediately without reinstalling!
