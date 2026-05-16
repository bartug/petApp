# petApp 🐾

Tamagotchi tarzı sanal evcil hayvan bakım oyunu. Beslenme, oyun, uyku gibi ihtiyaçları zamanla azalan bir peti büyütüyorsun. React Native + TypeScript ile yazıldı; iOS & Android destekli.

## Tech Stack

| Katman | Teknoloji |
|--------|-----------|
| Framework | React Native 0.85, React 19 |
| Dil | TypeScript 5.8 |
| Navigation | @react-navigation v7 (bottom-tabs + native-stack) |
| State | Zustand 5 + react-native-mmkv (persisted) |
| Animasyon | Lottie, react-native-svg, react-native-gesture-handler |
| Servisler | Firebase, Push notifications, IAP, Ads |
| Build | Metro, Babel, Jest |

## Klasör Yapısı

```
src/
├── app/              # App entry, providers, lifecycle, intervention host
├── navigation/       # Root + Tab navigator
├── screens/          # Sayfalar
├── components/       # Reusable UI
├── game/             # Oyun mantığı: actions, decay, economy, constants
├── store/            # Zustand stores: petStore, userStore, persist
├── services/         # firebase, notifications, ads, iap, sync
├── theme/            # colors, typography, spacing
├── types/            # pet, user, iap
└── assets/           # Lottie & görseller
```

## Gereksinimler

| Araç | Versiyon |
|------|----------|
| Node.js | ≥ 22.11 |
| npm | 10+ |
| Xcode | 16+ (iOS) |
| CocoaPods | 1.15+ |
| Android Studio | Hedgehog+ |
| JDK | 17+ |

## Hızlı Başlangıç

### 1. Bağımlılıkları yükle
```bash
npm install
```

### 2. iOS için pod yükle
```bash
cd ios && pod install && cd ..
```

### 3. Metro bundler'ı başlat
```bash
npm start
```

### 4. Yeni bir terminalde uygulamayı çalıştır

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## Test

```bash
npm test
```

Jest ile birim testleri — `__tests__/actions.test.ts`, `__tests__/decay.test.ts`.

## Lint

```bash
npm run lint
```

## Oyun Mekaniği — Kısa

- **Decay**: Açlık, mutluluk, enerji metrikleri zamanla azalır (`src/game/decay.ts`).
- **Actions**: Besleme, oyun, uyutma gibi etkileşimler değerleri yükseltir (`src/game/actions.ts`).
- **Economy**: Para birimi, oyun içi satın alma ve ödüller (`src/game/economy.ts`).
- **Persistence**: MMKV ile yerel kalıcı depolama; uygulama kapansa bile pet devam eder.
- **Push notifications**: Pet'in ihtiyacı arttığında hatırlatma bildirimi.

## Lisans

MIT
