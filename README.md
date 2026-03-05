# CIS 228 — Hello Expo

An interactive mobile app built with **React Native** and **Expo**. The app features a personalized greeting experience where users can enter their name, see a live preview of their greeting, and trigger a hello alert — all wrapped in a modern, polished UI with parallax scrolling, web images, and custom styling.

## Features

- Personalized greeting with live preview as you type
- Text input for the user's name
- Button that triggers an alert greeting the user by name
- Web-sourced images displayed via `expo-image`
- Parallax scroll view header
- Cross-platform support (iOS, Android, Web)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node.js)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (installed automatically via `npx`)

### Install Dependencies

```bash
npm install
```

### Run the App

```bash
npx expo start
```

In the output, you'll find options to open the app in a:

- [Development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go) — a limited sandbox for trying out app development with Expo

## Project Structure

```
app/             → App screens and layouts (file-based routing)
  (tabs)/        → Tab navigation screens
    index.tsx    → Home screen (main interactive UI)
    explore.tsx  → Explore screen
components/      → Reusable UI components
constants/       → Theme colors and fonts
hooks/           → Custom React hooks
assets/images/   → Static image assets
```

## Technologies Used

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image/)
- TypeScript

## Learn More

- [Expo documentation](https://docs.expo.dev/)
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/)

## Reset Project

When you're ready for a fresh start:

```bash
npm run reset-project
```

This moves the current **app** directory to **app-example** and creates a blank **app** directory.
