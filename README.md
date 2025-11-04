# MusicRewards App

A React Native mobile application that gamifies music listening by offering rewards and points for completing music challenges.

## ✨ Features

- Music playback with track player integration
- Challenge-based reward system
- Animated track information display
- Queue management with continuous playback
- Points system for challenges completed in one go
- Modal player with full playback controls
- Localization support (i18n)
- TypeScript for type safety

## 🎵 Music Challenges

The app includes music challenges with:

- Points-based reward system
- Progress tracking
- Challenge completion states
- Queue management for continuous playback

## 🛠 Tech Stack

- React Native with Expo
- react-native-track-player for audio
- Zustand for state management
- react-native-reanimated for animations
- i18next for internationalization
- TypeScript

## 📁 Project Structure

```
src/
├── app/                   # Expo Router screens
│   ├── (modals)/         # Modal screens (player)
│   └── (tabs)/           # Main tab screens
├── components/           # Reusable UI components
├── constants/           # App-wide constants, themes
├── hooks/              # Custom React hooks
├── i18n/               # Localization
├── services/          # Audio and playback services
├── stores/            # State management (Zustand)
├── styles/            # Global styles
└── types/             # TypeScript definitions
```

## 🚀 Getting Started

1. Install dependencies:

```bash
# Install npm packages
npm install

# Install iOS pods
cd ios && pod install && cd ..
```

2. Start the development server:

```bash
npm start
```

3. Run on your preferred platform:

```bash
# iOS
npm run ios

# Android
npm run android
```

## 📱 Development

### Code Style

The project uses TypeScript and follows a component-based architecture:

```
ComponentName/
├── index.tsx      # Component implementation
├── styles.ts     # Component styles
└── types.ts     # TypeScript types
```

### State Management

- Global state via Zustand stores
- Music player state through `useMusicPlayer` hook
- Challenge progress in `userStore`

### Internationalization

- All user-facing strings are managed in `src/i18n/`
- Supports easy addition of new languages
- Uses i18next for string management
- Includes fallback language support

### Testing

```bash
# Run tests
npm test
```

## 🧩 Architecture Overview

- State Management: Zustand stores for music, queue, and user state.
- Audio: react-native-track-player via a custom useMusicPlayer hook.
- Navigation: Expo Router for tabs and modals.
- Component Structure: Atomic design principles (atoms, molecules, organisms).
- Animations: react-native-reanimated for smooth UI transitions.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
