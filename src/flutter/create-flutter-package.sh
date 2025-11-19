#!/bin/bash

# Digital Defense Flutter Package Creation Script
# This script creates a complete Flutter project package

echo "Creating Digital Defense Flutter Package..."

# Create package directory
PACKAGE_DIR="digital-defense-flutter"
mkdir -p "$PACKAGE_DIR"

# Copy all Flutter project files
echo "Copying Flutter project files..."

# Copy lib directory
cp -r lib "$PACKAGE_DIR/"

# Copy platform-specific files
mkdir -p "$PACKAGE_DIR/android/app/src/main"
cp -r android/app/src/main/AndroidManifest.xml "$PACKAGE_DIR/android/app/src/main/" 2>/dev/null || echo "Android files not found (will be created by Flutter)"

mkdir -p "$PACKAGE_DIR/ios/Runner"
cp -r ios/Runner/Info.plist "$PACKAGE_DIR/ios/Runner/" 2>/dev/null || echo "iOS files not found (will be created by Flutter)"

# Copy configuration files
cp pubspec.yaml "$PACKAGE_DIR/"
cp analysis_options.yaml "$PACKAGE_DIR/"
cp .gitignore "$PACKAGE_DIR/" 2>/dev/null || echo "No .gitignore found"

# Copy documentation
cp README.md "$PACKAGE_DIR/"
cp SETUP.md "$PACKAGE_DIR/"

# Create assets directory structure
mkdir -p "$PACKAGE_DIR/assets/images"
mkdir -p "$PACKAGE_DIR/assets/icons"

# Create additional necessary directories
mkdir -p "$PACKAGE_DIR/test"

# Create a getting started file
cat > "$PACKAGE_DIR/GETTING_STARTED.txt" << 'EOF'
DIGITAL DEFENSE - FLUTTER PROJECT
==================================

Quick Start:
1. Ensure Flutter SDK is installed (flutter.dev)
2. Run: flutter doctor
3. Run: flutter pub get
4. Run: flutter run

For detailed setup instructions, see SETUP.md

Project Structure:
- lib/           - Main application code
- android/       - Android platform files
- ios/           - iOS platform files
- assets/        - Images, icons, and other assets
- test/          - Unit and widget tests

Commands:
- flutter pub get        - Install dependencies
- flutter run            - Run on connected device
- flutter build apk      - Build Android APK
- flutter build ios      - Build iOS app (macOS only)
- flutter test           - Run tests
- flutter analyze        - Analyze code

Need help? Check SETUP.md for detailed instructions.
EOF

# Create zip archive
echo "Creating zip archive..."
zip -r "digital-defense-flutter.zip" "$PACKAGE_DIR"

echo ""
echo "Package created successfully!"
echo "Location: digital-defense-flutter.zip"
echo ""
echo "To use:"
echo "1. Extract the zip file"
echo "2. Navigate to the extracted directory"
echo "3. Run: flutter pub get"
echo "4. Run: flutter run"

# Clean up
rm -rf "$PACKAGE_DIR"

echo ""
echo "Done!"
