#!/usr/bin/env bash
# Installs the released build on an emulator (signed with a throw-away key), opens it, presses back, updates it, and saves pictures.
set -u; O=$1; API=$2; P=com.ordergy.app; mkdir -p shots; B=$(ls -d "$ANDROID_HOME"/build-tools/*/ | tail -1); R=$(find "$O" -name '*release*.apk' | head -1); bad=0
ok(){ if [ "$1" = 0 ]; then echo "PASS $2"; else echo "FAIL $2"; bad=1; fi | tee -a shots/result.txt; [ "$1" = 0 ] || bad=1; }
keytool -genkeypair -keystore t.jks -storepass android1 -keypass android1 -alias t -dname CN=test -keyalg RSA -validity 30 2>/dev/null
"${B}zipalign" -f 4 "$R" a.apk && "${B}apksigner" sign --ks t.jks --ks-pass pass:android1 --out s.apk a.apk; ok $? "sign the released build"
"${B}aapt2" dump badging s.apk > shots/badging.txt; grep -q "application-debuggable" shots/badging.txt; [ $? != 0 ]; ok $? "not debuggable"
timeout 120 adb install s.apk; ok $? "install on Android API $API"
adb logcat -c; timeout 45 adb shell am start -W -n $P/.MainActivity | tee shots/start.txt; sleep 25; timeout 30 adb exec-out screencap -p > shots/open.png; timeout 20 adb shell pidof $P; ok $? "opens and stays open"
adb shell input keyevent 4; sleep 2; timeout 20 adb shell pidof $P; ok $? "back button does not crash it"
timeout 20 adb shell svc wifi disable; timeout 20 adb shell svc data disable; sleep 3; adb shell am force-stop $P; sleep 3
# started twice from a full stop, so one slow start of the emulator is told apart from an app that cannot open
adb logcat -c; r1=1; r2=1; for i in 1 2 3; do timeout 45 adb shell am start -W -n $P/.MainActivity; sleep 10; timeout 20 adb shell pidof $P; r=$?; timeout 30 adb exec-out screencap -p > shots/offline-$i.png; [ $r = 0 ] || { echo "offline start $i: no process"; adb logcat -d | grep -i "$P\|ActivityManager\|lowmemory" | tail -40; }; [ $r = 0 ] && { [ $r1 = 0 ] && r2=0; r1=0; }; [ $i = 3 ] || { adb shell am force-stop $P; sleep 3; }; done
# Play services on a fresh emulator updates itself once and Android then closes every app tied to it, so one of the three starts may be lost to that
[ "$r1" = 0 ] && [ "$r2" = 0 ]; ok $? "opens without internet (two of three cold starts)"
# the floating circle: no internet here, so the page cannot change what the test writes for it
adb root >/dev/null 2>&1; sleep 4; adb wait-for-device; D=/data/data/$P/shared_prefs/ordergy.xml; U=$(adb shell stat -c %u /data/data/$P | tr -d '\r')
bub(){ adb shell am force-stop $P; adb shell mkdir -p /data/data/$P/shared_prefs; printf '<?xml version="1.0" encoding="utf-8" standalone="yes" ?>\n<map><string name="bubble">{&quot;on&quot;:%s,&quot;n&quot;:2,&quot;open&quot;:&quot;avail&quot;}</string></map>' "$1" > b.xml; adb push b.xml $D >/dev/null; adb shell "chown -R $U:$U /data/data/$P/shared_prefs; chmod 771 /data/data/$P/shared_prefs; chmod 660 $D; restorecon -R /data/data/$P/shared_prefs"; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 6; adb shell input keyevent 3; sleep 4; }
up(){ adb shell dumpsys activity services $P | grep -q "BubbleService"; }
adb shell appops set $P SYSTEM_ALERT_WINDOW deny; bub true; ! up; ok $? "no circle without the permission"
adb shell appops set $P SYSTEM_ALERT_WINDOW allow; bub true; up; ok $? "the circle shows after leaving the app"; timeout 30 adb exec-out screencap -p > shots/bubble.png
W=$(adb shell wm density | grep -o '[0-9]*' | tail -1); adb shell input tap $((34*W/160)) $((280*W/160)); sleep 5; adb shell dumpsys activity activities | grep -i 'ResumedActivity' | grep -q "$P"; ok $? "a tap on the circle opens the app"; ! up; ok $? "the circle goes away inside the app"
bub false; ! up; ok $? "no circle when there is no work"
timeout 20 adb shell svc wifi enable; timeout 20 adb shell svc data enable; sleep 8
timeout 120 adb install -r s.apk; ok $? "update over the installed app"
adb shell am start -n $P/.MainActivity --es ogOrder TEST --es ogOpen track; sleep 10; timeout 30 adb exec-out screencap -p > shots/after-update.png; timeout 20 adb shell pidof $P; ok $? "opens after the update, from a notification"
adb logcat -d -b crash > shots/crash.txt; grep "$P\|Caused by\|Exception" shots/crash.txt | head -12; grep -q "$P" shots/crash.txt; [ $? != 0 ]; ok $? "no crash in the log"
# what the phone was showing, readable without the pictures
adb shell dumpsys activity activities | grep -m3 -i 'ResumedActivity\|mFocused'; adb shell dumpsys webviewupdate 2>/dev/null | grep -m2 -i 'current webview'; timeout 40 adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1 && adb shell cat /sdcard/u.xml > shots/u.xml; grep -q 'Google Apps Script user' shots/u.xml && echo 'NOTE the Google bar is showing'; cat shots/u.xml | grep -o 'text="[^"]\{2,60\}"[^>]*bounds="[^"]*"' | sed 's/ resource-id.*bounds/ bounds/' | head -14
exit $bad
