#!/bin/bash
# instala a versão de testes num Android virtual e confirma: abre sem rede pela cópia, com rede, guarda o save, Voltar e reabre sem rede
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules >/dev/null; sudo udevadm control --reload-rules; sudo udevadm trigger --name-match=kvm
S=$ANDROID_HOME/cmdline-tools/latest/bin; A=$ANDROID_HOME/platform-tools/adb; export ANDROID_AVD_HOME=$HOME/avd; mkdir -p $ANDROID_AVD_HOME; I="system-images;android-35;google_apis;x86_64"
yes 2>/dev/null | $S/sdkmanager --install "$I" emulator platform-tools 2>&1 | tr '\r' '\n' | tail -1
ls -l /dev/kvm; df -h / | tail -1
echo no | $S/avdmanager create avd -n t -k "$I" -d pixel_6 --force 2>&1 | tail -3; ls $ANDROID_AVD_HOME
nohup $ANDROID_HOME/emulator/emulator -avd t -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -memory 4096 >saida/emulador.txt 2>&1 &
$A start-server >/dev/null 2>&1 </dev/null
ok=; for i in $(seq 1 150); do [ "$($A shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && ok=1 && break; sleep 3; done
[ -n "$ok" ] || { echo 'O ANDROID VIRTUAL NAO ARRANCOU'; tail -20 saida/emulador.txt; exit 1; }
sleep 15
$A shell settings put secure immersive_mode_confirmations confirmed
$A install -r android/app/build/outputs/apk/debug/app-debug.apk
$A shell wm size 540x1200; $A shell wm density 210; $A logcat -c
($A logcat -b main,system,crash > /tmp/log.txt 2>/dev/null &)
timeout 840 node android/testar.js
grep -iE 'cinzas|AndroidRuntime|chromium|lowmemory|lmkd|ANR|Fatal signal|DEBUG  ' /tmp/log.txt | tail -250 > saida/registo.txt
$A emu kill; $A kill-server; exit 0
