# Belong Music App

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

## 🚀 Setup Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/quantumforge360/MusicRewards.git
   cd MusicRewards
   ```

2. Install dependencies:

   ```bash
   # Install npm packages
   npm install

   # Install iOS dependencies
   cd ios && pod install && cd ..
   ```

3. Start the development server:

   ```bash
   npx expo start
   ```

4. Run on simulator or device:

   - For iOS:
     - Press `i` to open in iOS simulator
     - Or scan the QR code with your iPhone camera

5. Development Notes:
   - Ensure you have Xcode installed for iOS development
   - The Expo Go app is required for running on physical devices

## 📱 Development

### Code Style

The project uses TypeScript and follows a component-based architecture:

```
components/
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

## 🧩 Architecture Overview

- State Management: Zustand stores for music, queue, and user state.
- Audio: react-native-track-player via a custom useMusicPlayer hook.
- Navigation: Expo Router for tabs and modals.
- Component Structure: Atomic design principles (atoms, molecules, organisms).
- Animations: react-native-reanimated for smooth UI transitions.

## 📹 Demo Video

🎥 Watch the demo here: [Demo Video on Google Drive]
