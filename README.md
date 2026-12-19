# Orbit

A dark, glassy planner for Android: month calendar, weekly goals and notes, and a day to-do list with tasks, events, deadlines and reminders.

The app lives in this repository and is built into an installable APK by GitHub Actions. Download the latest APK from the [Releases](../../releases) page.

## Install on your phone

1. Open the latest release on the [Releases](../../releases) page on your phone.
2. Download `Orbit-1.0.N.apk` and open it. If Android asks, allow your browser to install unknown apps.
3. Newer APKs install over the old one and keep your data, since every build is signed with the same key.

Your planner data stays on the device. Nothing is sent anywhere.

## How it's built

- `src/` is the planner, ported from the v19 schematic: `view.js` is the layout, `planner.js` the logic, `storage.js` saves data on the device.
- It is a Vite + Preact web app wrapped for Android with [Capacitor](https://capacitorjs.com). The native project is in `android/`.
- `.github/workflows/android.yml` builds the APK on every push and pull request. Pushes to `main` also publish a GitHub Release with the APK attached.

## Develop

```sh
npm install
npm run dev            # open in a browser at 412 x 915 to match the S24 Ultra
npm run android:sync   # build and copy into the Android project
```

To change the app icon, replace the images in `assets/` and run `npm run icons`.

### Signing

Builds are signed with `android/keystore/orbit-debug.jks` (password `android`) so updates install over each other. To use your own key, add the repository secrets `ORBIT_KEYSTORE_B64`, `ORBIT_KEYSTORE_PASSWORD`, `ORBIT_KEY_ALIAS` and `ORBIT_KEY_PASSWORD`. Changing the key means uninstalling the old app once.
