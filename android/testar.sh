#!/bin/bash
# instala a versão de testes num Android virtual e confirma: abre sem rede pela cópia, com rede, guarda o save, Voltar e reabre sem rede
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules >/dev/null; sudo udevadm control --reload-rules; sudo udevadm trigger --name-match=kvm
S=$ANDROID_HOME/cmdline-tools/latest/bin; A=$ANDROID_HOME/platform-tools/adb; I="system-images;android-35;google_apis;x86_64"
yes | $S/sdkmanager --install "$I" emulator platform-tools >/dev/null 2>&1
echo no | $S/avdmanager create avd -n t -k "$I" -d pixel_6 --force >/dev/null
nohup $ANDROID_HOME/emulator/emulator -avd t -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -memory 4096 >/tmp/emu.log 2>&1 &
timeout 400 $A wait-for-device shell 'while [ -z "$(getprop sys.boot_completed)" ]; do sleep 2; done'; sleep 15
$A install -r android/app/build/outputs/apk/debug/app-debug.apk
node android/testar.js
$A logcat -d | grep -iE "cinzas|AndroidRuntime" | tail -60 > saida/registo.txt
