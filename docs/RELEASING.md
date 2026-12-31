# Making a release

## Once, before the first release

**Android signing key.** Android only installs signed apps, and only accepts updates signed with the same key.

```sh
sh scripts/make-android-key.sh
```

It asks for a password and saves the key outside this folder. If the [GitHub command line tool](https://cli.github.com) is signed in, it offers to store the key for automatic builds. Otherwise add two secrets under **Settings > Secrets and variables > Actions**: `ANDROID_KEYSTORE_BASE64` (from `base64 -w0 release.jks`) and `ANDROID_KEYSTORE_PASSWORD`. Never commit the key.

**App ID.** It's `io.github.xaricx.astrag`. It can't change once people have installed the app, so if you'd rather use a domain you own, change it now in `android/app/build.gradle`, `desktop/package.json` and `fdroid/`.

**Repository settings worth turning on**

- **Settings > General > Social preview:** upload `docs/media/social-preview.jpg`
- **Settings > Advanced Security:** private vulnerability reporting, Dependabot alerts, secret scanning and push protection
- **Settings > Rules:** protect `main`, and require the checks to pass

## Every release

1. `node scripts/set-version.mjs 0.2.0`
2. Fill in `CHANGELOG.md` and the new file in `fastlane/metadata/android/en-US/changelogs/`
3. Commit, then `git tag v0.2.0 && git push && git push --tags`. For 0.1.0, skip step 1.
4. When the Release workflow finishes, open the draft on the releases page, try the downloads, and publish it

The README's download links always point to the newest published release.

The container image is separate: every change to `web/` on `main` publishes a new `ghcr.io/xaricx/astra-g:latest`.

## Building by hand

| | |
| --- | --- |
| Android | `cd android && ./gradlew assembleRelease`, with Java 17 and the Android SDK. Put the key's details in `android/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`). |
| Windows | `cd desktop && npm ci && npm run win`, on Windows or Linux |
| Mac | `cd desktop && npm ci && npm run mac`, on a Mac |
| Linux | `cd desktop && npm ci && npm run linux`, on Linux. Makes a `.deb` for Ubuntu and a portable AppImage. |

## F-Droid

Read the [inclusion policy](https://f-droid.org/docs/Inclusion_Policy/) before you submit, because it changes. When the app qualifies:

1. Fork https://gitlab.com/fdroid/fdroiddata
2. Copy the file in `fdroid/` to `metadata/`, and set `commit:` to the full commit hash of your release
3. Open a merge request, and say plainly that the game was made with the help of AI

F-Droid builds the app from source and signs it with its own key. Someone who installed your APK has to uninstall it, and lose their saves, before switching to F-Droid's.
