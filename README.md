# Brickhaven

**Brickhaven** is an original, offline-first 3D open-world action game for desktop browsers and Android. Explore a hand-built procedural city and the surrounding Briar County, drive, swim, fight, run the six-mission **Vega Ledger** story, outrun the police, save your progress, and play co-op with friends over a local WiFi hotspot.

Every model, texture, sound, mission, and location is generated or authored for this project. There are no GTA assets, no external downloads, no accounts, and no internet requirement at runtime.

## Quick start (desktop)

Requirements: **Node.js 18+** and npm.

```bash
npm install
npm run build
npm run lan
```

Open **http://localhost:3100**. The `lan` script starts `server.mjs`, which serves the built game from `dist/` and runs the WebSocket room relay on the same port.

- Change the port with `PORT=8080 npm run lan` (PowerShell: `$env:PORT=8080; npm run lan`).
- For development with hot reload: `npm run dev` (defaults to port `3100`, or `PORT=8080 npm run dev`).
- `npm run preview` serves the production build on port `3100`.
- `dist/` uses relative asset paths, so it can also be copied to any static web server with no special rewrite rules.

## Controls

### Keyboard & mouse (desktop)

| Action | Input |
| --- | --- |
| Move | `W` `A` `S` `D` |
| Sprint / jump | `Shift` / `Space` |
| Look / zoom | Mouse drag or arrow keys / mouse wheel |
| Attack or shoot | Left click, `J`, or `K` (right click also fires) |
| Switch weapon / reload | `Q` or `1`–`4` / `R` |
| Enter or exit vehicle | `F` |
| Interact (shops, safehouse) | `E` |
| Vehicle throttle / brake / steer | `W` / `S` / `A` `D` |
| Handbrake | `Space` or `Shift` |
| Horn | `H` |
| Map / pause | `M` or `Tab` / `Esc` or `P` |

### Touch (Android and mobile browsers)

Touch controls appear automatically on touch devices and can be forced on or off in **Settings**. The left joystick moves and steers; right-side buttons provide **RUN**, **CAR**, **SWAP**, **RLD**, **JUMP**, and **HIT** on foot, switching to **EXIT**, **DRIFT**, **BRAKE**, and **GAS** in a vehicle. Drag on the world to look around, and use the on-screen **MAP** and **II** pause buttons. In portrait orientation the game asks you to rotate to landscape.

## LAN multiplayer (WiFi or hotspot)

Brickhaven uses a tiny relay built into `server.mjs`, so no internet or third-party service is needed.

1. On one device connected to the WiFi network (or hosting a phone hotspot), run:

   ```bash
   npm run lan
   ```

   The terminal prints both a local URL and a **Network** URL such as `http://192.168.1.24:3100`.
2. Everyone on the same network opens that Network URL in a browser. If you allow incoming TCP connections on port `3100`, phones can reach the computer's LAN address.
3. One player chooses **LAN MULTIPLAYER → HOST ROOM** and gets a 4-character room code.
4. Other players (up to 6 total) choose **JOIN ROOM**, enter the code, and leave the relay address blank when they opened the game from the same server. If the game is installed as the Android app, enter the host's relay address (for example `192.168.1.24:3100`) or tap **SCAN LAN FOR GAMES**.
5. Everyone toggles **READY** if desired; the host presses **START CO-OP**.

Players sync their position, character animation, and driven vehicles. The host keeps playing if a guest leaves; closing the room ends the session for everyone. Player names, rooms, and discovery are local to the relay, and saves/settings are stored only on each device.

> If a phone cannot find the relay, confirm both devices are on the same subnet, the computer firewall allows TCP port `3100`, and the router/hotspot has client isolation disabled. The relay can also be started on a phone with Termux or any machine that runs Node.js.

## Android app

The Capacitor Android project lives in `android/` (app ID `com.brickhaven.game`). It bundles the same relative Vite build into the WebView, so the app runs fully offline. Its manifest allows cleartext LAN connections so it can join a local relay over `ws://` and `http://`.

### Build prerequisites

- **JDK 21** (required by Capacitor 7 / Android Gradle Plugin 8.7)
- **Android SDK Platform 35** and **Android Build-Tools 35.0.0**
- An Android SDK path exposed through `ANDROID_HOME`/`ANDROID_SDK_ROOT` or `android/local.properties`:

  ```properties
  sdk.dir=/path/to/Android/Sdk
  ```

### Sync and build

After changing anything in `src/`, rebuild the web bundle and copy it into the native project:

```bash
npm run cap:sync
```

Then build a debug APK:

```bash
cd android
./gradlew assembleDebug
```

On Windows use `gradlew.bat assembleDebug`. The APK is written to:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Install it on a device with USB debugging enabled:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

A ready-to-sideload debug build is also kept at **`builds/Brickhaven-debug.apk`**. It is debug-signed and intended for testing and direct installation; create your own release keystore and run `./gradlew assembleRelease` (or use Android Studio) for store distribution.

The app icon and splash screen are original Brickhaven artwork generated for this project in `android/app/src/main/res/`. `npm run cap:sync` regenerates `android/app/src/main/assets/public/` from `dist/`; do not edit the copied files inside `android/` by hand.

## What is in the game

- **World:** a compact 8×8 city grid (Downtown, Market, Northside, Midtown, Eastside, Maple Heights, Harbor District), Sunset Beach and pier, Riverside Bridge, and Briar County farmland around a central farm.
- **On foot:** walking, sprinting, jumping, swimming, fists, baseball bat, pistol, SMG, reload/ammo management, pickups, and enterable shops (diner/health, AmmoNation, Auto Fix).
- **Vehicles:** parked and traffic cars, police cruisers, a mission cargo van, arcade handling, handbrake drifts, damage/fire/explosion, vehicle HUD, and horn.
- **Crime & survival:** wanted stars, police spawning and pursuit, busted and wasted flows with penalties and respawn, health/armor pickups, cash.
- **Story:** **The Vega Ledger**, six chained missions with contacts, goto/collect/vehicle/kill/escape objectives, timers, rewards, and automatic checkpoints at contacts.
- **Meta:** free roam, on-device save/load, pause menu, full map with districts/services/objectives, minimap, objectives, toasts, settings for audio, sensitivity, quality, touch mode, inverted camera, and FPS counter.
- **LAN co-op:** room hosting/joining, lobby/ready state, LAN scanning, synced remote players and driven vehicles, graceful leave handling.
- **Performance:** deterministic procedural generation, low-poly batched geometry, procedural canvas textures and synthesized audio keep the bundle small (about 200 KB gzipped JS) and suitable for modest Android hardware; quality presets reduce pixel ratio, fog distance, and actor counts.

### Saving and settings

Progress and settings are persisted in browser/WebView `localStorage` under `brickhaven_save_v1` and `brickhaven_settings_v1`. Save from the pause menu or by interacting with the Vega safehouse. Saving is disabled during LAN co-op.

## Project layout

```text
index.html, src/            Game UI, styles, Three.js world, gameplay systems
server.mjs                  Static dist/ server + WebSocket LAN relay + /api/info
vite.config.js              Relative build for web, LAN, and Capacitor
capacitor.config.json       Android app config (http scheme + cleartext LAN)
android/                    Capacitor Android Studio / Gradle project
builds/Brickhaven-debug.apk Prebuilt debug APK
dist/                       Production web bundle
```

## Verification notes

The release bundle was tested in Chromium against `server.mjs`: main menu and story start; walking/sprinting/jumping; melee and gun combat with reload and weapon switching; vehicle entry, driving, HUD, theft heat, and exit; swimming and returning to shore; wanted levels, police spawning, busted and wasted flows; pickups; all shops; map/pause/settings persistence; save/continue; the complete six-mission story chain; touch controls, joystick, mobile vehicle controls, pause, and rotate hint; and two-browser LAN hosting, joining, ready state, position sync, vehicle sync, leave handling, and bad-room errors. The Android debug APK builds successfully against SDK 35 (`minSdk 23`), is v1/v2 signature-verified with `apksigner`, and is inspected with `aapt2` for package ID, permissions, bundled web assets, icons, and cleartext LAN support; it has not been run on a physical Android device in this environment, and GPU performance will vary with hardware.

## Third-party notices

Brickhaven uses Three.js (MIT), ws (MIT), Capacitor (MIT), and the SIL OFL-licensed Bebas Neue and Inter fonts bundled through Fontsource. See `third-party-licenses/` for details.

---

# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/sanaullahjamali132-creator/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?style=for-the-badge&logo=github)](https://github.com/sanaullahjamali132-creator/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/sanaullahjamali132-creator/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/sanaullahjamali132-creator/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/sanaullahjamali132-creator/PlayGround).
- 🛠️ [Check build runs](https://github.com/sanaullahjamali132-creator/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/sanaullahjamali132-creator/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/sanaullahjamali132-creator).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->
