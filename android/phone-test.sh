#!/usr/bin/env bash
# Installs the released build on an emulator (signed with a throw-away key), opens it, presses back, updates it, and saves pictures.
set -u; O=$1; API=$2; P=com.ordergy.app; mkdir -p shots; B=$(ls -d "$ANDROID_HOME"/build-tools/*/ | tail -1); R=$(find "$O" -name '*release*.apk' | head -1); bad=0
ok(){ if [ "$1" = 0 ]; then echo "PASS $2"; else echo "FAIL $2"; bad=1; fi | tee -a shots/result.txt; [ "$1" = 0 ] || bad=1; }
keytool -genkeypair -keystore t.jks -storepass android1 -keypass android1 -alias t -dname CN=test -keyalg RSA -validity 30 2>/dev/null
"${B}zipalign" -f 4 "$R" a.apk && "${B}apksigner" sign --ks t.jks --ks-pass pass:android1 --out s.apk a.apk; ok $? "sign the released build"
"${B}aapt2" dump badging s.apk > shots/badging.txt; grep -q "application-debuggable" shots/badging.txt; [ $? != 0 ]; ok $? "not debuggable"
adb install s.apk; ok $? "install on Android API $API"
adb logcat -c; adb shell am start -W -n $P/.MainActivity | tee shots/start.txt; sleep 25; adb exec-out screencap -p > shots/open.png; adb shell pidof $P; ok $? "opens and stays open"
adb shell input keyevent 4; sleep 2; adb shell pidof $P; ok $? "back button does not crash it"
adb shell svc wifi disable; adb shell svc data disable; sleep 3; adb shell am force-stop $P; adb shell am start -n $P/.MainActivity; sleep 8; adb exec-out screencap -p > shots/offline.png; adb shell pidof $P; ok $? "opens without internet"
adb shell svc wifi enable; adb shell svc data enable; sleep 8
adb install -r s.apk; ok $? "update over the installed app"
adb shell am start -n $P/.MainActivity --es ogOrder TEST --es ogOpen track; sleep 10; adb exec-out screencap -p > shots/after-update.png; adb shell pidof $P; ok $? "opens after the update, from a notification"
adb logcat -d -b crash > shots/crash.txt; grep -q "$P" shots/crash.txt; [ $? != 0 ]; ok $? "no crash in the log"
exit $bad
