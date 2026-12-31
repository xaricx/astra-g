#!/bin/sh
# Makes the key that signs the Android app. Run it once, then keep the folder it creates somewhere safe and private.
# Without the same key, nobody can update the app they installed from you.
# Needs Java's keytool. With the GitHub command line tool signed in, it can also save the key for automatic builds.
set -e
DIR="${1:-$HOME/astra-g-signing-key}"; FILE="$DIR/release.jks"
[ -e "$FILE" ] && { echo "There's already a key at $FILE, so nothing was changed."; exit 1; }
case "$(cd "$(dirname "$0")/.." && pwd)" in "$DIR"|"$DIR"/*) echo "Choose a folder outside this one."; exit 1;; esac
mkdir -p "$DIR"; chmod 700 "$DIR"
printf 'Choose a password for the key (at least 6 characters): '; stty -echo; read -r PASS; stty echo; echo
KEY_PASS="$PASS" keytool -genkeypair -keystore "$FILE" -storetype PKCS12 -alias release -keyalg RSA -keysize 4096 -validity 10000 -dname "CN=Astra-G" -storepass:env KEY_PASS -keypass:env KEY_PASS
echo "Saved $FILE. Back it up, and keep the password with it in a password manager."
if command -v gh >/dev/null && gh auth status >/dev/null 2>&1; then
  printf 'Save the key as secrets in xaricx/astra-g, so releases are signed automatically? [y/N] '; read -r YES
  if [ "$YES" = y ]; then
    base64 < "$FILE" | tr -d '\n' | gh secret set ANDROID_KEYSTORE_BASE64 --repo xaricx/astra-g
    printf '%s' "$PASS" | gh secret set ANDROID_KEYSTORE_PASSWORD --repo xaricx/astra-g
  fi
else echo "To sign releases automatically, add the two secrets described in docs/RELEASING.md."; fi
