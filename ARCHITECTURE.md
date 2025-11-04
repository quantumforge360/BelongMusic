# Music Rewards App Architecture

## Overview

The Music Rewards app is built using React Native and follows a component-based architecture with hooks-based state management. The application is designed to provide a seamless music listening experience while incorporating gamification elements through challenges and rewards.

## Core Architecture Decisions

### 1. State Management

#### Zustand for Global State

We chose Zustand over Redux or Context API for several reasons:

- Lightweight and minimalistic API
- Built-in TypeScript support
- No requirement for providers/consumers
- Easy integration with React hooks
- Excellent performance characteristics

The app uses three main stores:

- `musicStore`: Manages current track, playback state, and challenge list
- `musicQueueStore`: Handles queue management and track ordering
- `userStore`: Tracks user progress, points, and completed challenges

### 2. Audio Playback

#### Track Player Integration

The app uses `react-native-track-player` wrapped in a custom `useMusicPlayer` hook for several reasons:

- Native audio playback capabilities
- Background playback support
- Media controls integration
- Queue management
- Precise playback control

The integration is abstracted through:

- `audioService.ts`: Core audio functionality
- `playbackService.ts`: Background playback handling
- `useMusicPlayer` hook: React integration layer

### 3. Navigation

#### Expo Router

We use Expo Router for navigation because it provides:

- File-system based routing
- Type-safe navigation
- Deep linking support
- Modal and tab navigation patterns
- Excellent TypeScript integration

Navigation structure:

```
app/
├── (modals)/
│   └── player/        # Full-screen player modal
└── (tabs)/           # Main app tabs
```

### 4. Component Architecture

#### Component Structure

Components are organized by feature and complexity:

1. Core Components:

   - `ChallengeCard`: Displays individual music challenges
   - `ChallengesList`: Manages challenge display and selection
   - `FloatingPlayer`: Mini player with basic controls
   - `Header`: Screen header with title/subtitle

2. Player Components:

   - `PlayerControls`: Play, pause, next, previous controls
   - `TrackProgress`: Progress bar and timing
   - `AnimatedText`: Scrolling track titles

3. Container Components:
   - `ScreenContainer`: Common layout and styling wrapper
   - `Separator`: List item separator
   - `EmptyCard`: Empty state display

### 5. Animation Strategy

The app uses `react-native-reanimated` for smooth animations:

- Native driver when possible
- Worklet functions for complex animations
- Shared values for cross-component coordination

Key animated features:

- Scrolling track titles
- Progress indicators
- Modal transitions
- Player controls

### 6. Data Flow

```mermaid
graph TD
    A[User Action] --> B[Component]
    B --> C[Hook/Store]
    C --> D[Track Player]
    D --> E[Native Audio]
    C --> F[UI Update]
    D --> G[Background Service]
```

### 7. Code Organization

```
src/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab-based screens
│   │   ├── index.tsx      # Home screen with challenge list
│   │   └── _layout.tsx    # Tab navigation setup
│   ├── (modals)/          # Modal screens
│   │   ├── player.tsx     # Full-screen player
│   │   └── _layout.tsx    # Modal navigation setup
│   └── _layout.tsx        # Root layout
├── components/            # Reusable UI components
│   ├── AnimatedText/      # Animated text display
│   ├── ChallengeCard/     # Challenge item display
│   ├── FloatingPlayer/    # Mini player
│   ├── Header/           # Screen headers
│   └── PlayerControls/   # Playback controls
├── hooks/                # Custom React hooks
│   ├── useMusicPlayer.ts
│   └── useLastActiveTrack.ts
├── i18n/                # Localization
│   ├── en.json
│   └── i18n.ts
├── services/           # Core services
│   ├── audioService.ts
│   └── playbackService.ts
├── stores/            # State management
│   ├── musicStore.ts
│   ├── musicQueueStore.ts
│   └── userStore.ts
├── styles/           # Global styles
└── types/           # TypeScript definitions
```

## Design Patterns

### 1. Container Pattern

- Separation of logic and presentation
- `ScreenContainer` handles common layout logic
- Child components focus on specific functionality

### 2. Custom Hooks Pattern

- Encapsulation of complex logic
- Reusable across components
- Example: `useMusicPlayer`, `useLastActiveTrack`

### 3. Observer Pattern

- Track player events subscription
- Store subscriptions via Zustand
- Playback state monitoring

## Performance Considerations

1. **Memory Management**

   - Proper cleanup in useEffect
   - Image caching and optimization
   - Audio buffer management

2. **Render Optimization**

   - Memo for heavy components
   - Virtualized lists for long scrolls
   - useCallback for memoized function references (playback controls, challenge handlers)
   - Event handlers with proper cleanup

3. **Animation Performance**
   - Native driver usage
   - Shared values for animations
   - Worklet functions

## Key Implementation Features

1. **Music Player Integration**

   - Playback support via react-native-track-player
   - Queue management with continuous playback
   - Media controls integration
   - Progress tracking and state management

2. **Challenge System**

   - Points-based rewards
   - Progress tracking per challenge
   - Completion state management
   - Persistent user progress

3. **User Experience**
   - Smooth animations with react-native-reanimated
   - Internationalization support
   - Responsive layouts
