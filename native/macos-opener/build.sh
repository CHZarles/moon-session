#!/bin/sh
# Build MoonSessionOpener.app and (optionally) set it as default browser.
set -e
cd "$(dirname "$0")"
APP="$HOME/Applications/MoonSessionOpener.app"
mkdir -p "$APP/Contents/MacOS"
cp Info.plist "$APP/Contents/Info.plist"
swiftc -O main.swift -o "$APP/Contents/MacOS/MoonSessionOpener"
echo "built $APP"
echo "设为默认浏览器：系统设置 → 桌面与程序坞 → 默认网页浏览器 → MoonSessionOpener"
echo "前提：bridge 在跑（node bridge/server.mjs），Chrome 里装了 moon-session 扩展。"
