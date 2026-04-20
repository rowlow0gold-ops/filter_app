# Bug Vision

See the world through an insect's eyes.

Bug Vision is a camera app that simulates how different creatures perceive the world — through the compound eyes of a fly, the ultraviolet-tuned retinas of a bee, the thermal-sensing antennae of a mosquito, and more. Each mode comes with a short educational card explaining the real biology.

## Modes

| | Mode | Effect |
|---|---|---|
| 🐝 | Bee | UV-shifted color (blue/violet boosted, red removed) |
| 🪰 | Fly | Hexagonal compound-eye mosaic |
| 🦟 | Mosquito | Thermal / heat-map |
| 🪳 | Cockroach | High-gain phosphor-green night vision |
| 🌙 | Moth | Dim blue/purple low-light |
| 🦋 | Butterfly | Hyper-saturated super-color |
| 🐜 | Ant | Near-sighted blur |
| 🪲 | Beetle | UV-ish shimmer |
| 🌿 | Aphid | Green-sensitive, almost blind |
| 🐱 | Cat | Low-light boost, dichromatic |
| 🐶 | Dog | Dichromatic yellow-blue |

Supports **English, Korean, and Japanese**.

## Stack (all free, on-device)

- **Expo SDK 52** + dev client
- **react-native-vision-camera** v4
- **@shopify/react-native-skia** for real-time GPU shaders (SkSL runtime effects)
- **expo-media-library** to save photos to the device gallery
- **expo-sharing** for share sheet
- No backend. No cloud ML. No per-use cost.

## Prerequisites

1. **Node.js 20+** and **npm**.
2. **Android Studio** with SDK API 34+ (only needed for local builds).
3. An **Expo account** — free at https://expo.dev.
4. **EAS CLI**:
   ```bash
   npm install -g eas-cli
   eas login
   ```

## First-time setup

```bash
cd /Users/jangminho/development/filter_app
npm install
npx expo install --check
```

## Running on your Android phone

Because the app uses native modules, **Expo Go won't work**. Build a custom dev client once, then iterate with fast refresh.

### Cloud build (no Android Studio required)
```bash
eas build --profile development --platform android
```
EAS returns an APK link in ~10-15 min. Install it on your phone, then:
```bash
npm start
```

### Local build (requires Android Studio)
```bash
npx expo prebuild --platform android
npx expo run:android
```

## Adding a new mode

Each mode is defined in `src/modes.ts`. Modes come in four flavors:

- **`colorMatrix`** — a 4×5 color matrix applied via `Skia.ColorFilter.MakeMatrix`. Fastest path. Use for any mode whose effect is "shift colors around."
- **`blur`** — a Gaussian blur via `Skia.ImageFilter.MakeBlur`.
- **`hexMosaic`** — a Skia runtime effect (SkSL shader) — see `src/shaders.ts`.
- **`thermal` / `nightVision`** — other runtime effects in `src/shaders.ts`.

To add a mode:

1. Write its color matrix or SkSL shader.
2. Append a new `ModeDef` to the `MODES` array in `src/modes.ts`.
3. Add translation keys in `src/i18n.ts` (`mode.<id>` and `info.<id>` for EN/KO/JA).

## Shipping to Google Play

### 1. Build production AAB
```bash
eas build --profile production --platform android
```

### 2. Play Console setup
- One-time $25 developer registration fee.
- Create app → package name must match `com.jangminho.bugvision` in `app.json`.
- Category: **Education** or **Entertainment**.
- Privacy policy URL required (camera + photo storage).

### 3. Listing assets
- App icon 512×512 PNG.
- Feature graphic 1024×500 PNG.
- 2-8 phone screenshots per language (EN/KO/JA).
- Short + long description, 3 locales.

### 4. Submit
```bash
eas submit --platform android --profile production
```

## Cost to ship

| Item | Cost |
|---|---|
| Skia + Vision Camera + ML Kit | Free |
| Expo / EAS free tier | 30 builds/month free |
| Google Play developer account | **$25 one-time** |
| **Total** | **$25** |

## Roadmap ideas (v1.1+)

- True motion-only mode (frame differencing) for **praying mantis**
- Dragonfly ultra-high-temporal-resolution look
- Firefly bioluminescence highlight mode
- Video recording
- Mode mixing / intensity slider
- "Flower mode": find pre-baked UV flower photos to swap in when pointing at plants (for a wow-factor bee demo)
- Locale picker inside the app (override device locale)
