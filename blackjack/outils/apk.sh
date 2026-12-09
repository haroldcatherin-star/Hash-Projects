#!/bin/bash
# Fabrique Blackjack-Olympe.apk : l'appli Android qui contient tout le jeu (hors ligne).
# Outils Ubuntu : apt-get install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23
# La clé de signature (android/cle.jks) n'est pas dans git : garde-la, sinon les mises à jour
# devront désinstaller l'appli (et la partie sauvegardée sur le téléphone serait perdue).
set -e
cd "$(dirname "$0")/.."
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
B=$(mktemp -d)
node outils/fichier.cjs
mkdir -p "$B/assets" "$B/classes"
cp Blackjack-Olympe.html "$B/assets/index.html"
javac -nowarn --release 8 -classpath "$JAR" -d "$B/classes" android/src/fr/olympe/blackjack/*.java 2>&1 | grep -v "^warning\|^1 warning" || true
dalvik-exchange --dex --output="$B/classes.dex" "$B/classes"
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$B/assets" -I "$JAR" -F "$B/brut.apk"
(cd "$B" && aapt add brut.apk classes.dex >/dev/null)
zipalign -f 4 "$B/brut.apk" "$B/aligne.apk"
if [ ! -f android/cle.jks ]; then
  keytool -genkeypair -keystore android/cle.jks -alias olympe -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass olympe -keypass olympe -dname "CN=Blackjack Olympe" 2>/dev/null
fi
apksigner sign --ks android/cle.jks --ks-key-alias olympe --ks-pass pass:olympe --key-pass pass:olympe --out Blackjack-Olympe.apk "$B/aligne.apk"
apksigner verify Blackjack-Olympe.apk && echo "Blackjack-Olympe.apk : $(du -h Blackjack-Olympe.apk | cut -f1)"
rm -rf "$B" Blackjack-Olympe.apk.idsig
