# Digital Defense - Flutter Setup Guide

## Overview

This guide will help you set up and run the Digital Defense Flutter application on your development machine.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Flutter SDK** (version 3.0.0 or higher)
   - Download from: https://flutter.dev/docs/get-started/install
   - Follow the installation guide for your operating system

2. **Dart SDK** (comes with Flutter)

3. **Development Environment**
   - **For Android**: Android Studio with Android SDK
   - **For iOS**: Xcode (macOS only)
   - **Alternative**: VS Code with Flutter extensions

4. **Git** (for version control)

## Installation Steps

### 1. Verify Flutter Installation

Open a terminal and run:

```bash
flutter doctor
```

This command checks your environment and displays a report of the status of your Flutter installation. Fix any issues reported before continuing.

### 2. Navigate to Project Directory

```bash
cd flutter
```

### 3. Install Dependencies

```bash
flutter pub get
```

This command downloads all the required packages specified in `pubspec.yaml`.

### 4. Run the Application

#### On Emulator/Simulator

Start your Android emulator or iOS simulator, then run:

```bash
flutter run
```

#### On Physical Device

1. Connect your device via USB
2. Enable USB debugging (Android) or trust the computer (iOS)
3. Run:

```bash
flutter run
```

#### Select Specific Device

If you have multiple devices:

```bash
flutter devices  # List available devices
flutter run -d <device_id>  # Run on specific device
```

## Project Structure

```
flutter/
├── lib/
│   ├── main.dart                    # Entry point
│   ├── theme/                       # App theming
│   ├── providers/                   # State management
│   ├── screens/                     # App screens
│   ├── widgets/                     # Reusable widgets
│   └── models/                      # Data models
├── android/                         # Android-specific files
├── ios/                             # iOS-specific files
├── assets/                          # Images, fonts, etc.
├── pubspec.yaml                     # Project dependencies
└── README.md                        # Project documentation
```

## Development Workflow

### Hot Reload

While the app is running, make changes to your code and press:
- `r` in the terminal for hot reload
- `R` for hot restart

### Running Tests

```bash
flutter test
```

### Code Analysis

```bash
flutter analyze
```

### Format Code

```bash
flutter format .
```

## Building for Production

### Android APK

```bash
flutter build apk --release
```

The APK will be located at: `build/app/outputs/flutter-apk/app-release.apk`

### Android App Bundle (for Play Store)

```bash
flutter build appbundle --release
```

### iOS App (macOS only)

```bash
flutter build ios --release
```

## Configuration

### App Name and Package

The app is named "Digital Defense" with package name `digital_defense`.

To change these:

1. **Android**: Edit `android/app/src/main/AndroidManifest.xml`
2. **iOS**: Edit `ios/Runner/Info.plist`
3. **Flutter**: Update `pubspec.yaml` name field

### App Icon

To update the app icon:

1. Replace icons in `android/app/src/main/res/mipmap-*/`
2. Replace icons in `ios/Runner/Assets.xcassets/AppIcon.appiconset/`

Or use the `flutter_launcher_icons` package for automated icon generation.

## Color Theme

The app uses a custom cybersecurity dark theme defined in `lib/theme/app_theme.dart`:

- Primary Background: #121212
- Secondary Background: #1E1E1E
- Primary Color: #1565C0
- Threat level colors (green, yellow, orange, red, blue)

## Common Issues

### Issue: "Gradle build failed"

**Solution**: Update Android SDK and build tools in Android Studio

### Issue: "CocoaPods not installed"

**Solution** (macOS):
```bash
sudo gem install cocoapods
```

### Issue: "Unable to locate Android SDK"

**Solution**: Set ANDROID_HOME environment variable:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Issue: "iOS build fails"

**Solution**: Run in `ios/` directory:
```bash
pod install
```

## Next Steps

1. **Backend Integration**: Connect to Supabase for real-time data
2. **Push Notifications**: Implement Firebase Cloud Messaging
3. **API Integration**: Connect to threat intelligence APIs
4. **Testing**: Write unit and widget tests
5. **CI/CD**: Set up automated builds and deployments

## Resources

- [Flutter Documentation](https://flutter.dev/docs)
- [Dart Documentation](https://dart.dev/guides)
- [Flutter Cookbook](https://flutter.dev/docs/cookbook)
- [Material Design Guidelines](https://material.io/design)

## Support

For issues or questions, please refer to the main README or contact the development team.
