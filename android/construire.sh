#!/bin/sh
# Usage : CLE=chemin/cle.jks MDP=... android/construire.sh sortie.apk   (aapt, zipalign, apksigner, android.jar API 23)
set -e
D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d); mkdir "$T/assets"; cp "$D/../app.html" "$T/assets/index.html"; cp "$D/classes.dex" "$T/"
aapt package -f -M "$D/AndroidManifest.xml" -S "$D/res" -A "$T/assets" -I "${JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}" -0 arsc -F "$T/u.apk"
(cd "$T" && zip -q u.apk classes.dex); zipalign -f 4 "$T/u.apk" "$T/a.apk"
apksigner sign --ks "$CLE" --ks-pass env:MDP --min-sdk-version 24 --out "$1" "$T/a.apk"; apksigner verify --min-sdk-version 24 "$1"; echo "OK $1"
