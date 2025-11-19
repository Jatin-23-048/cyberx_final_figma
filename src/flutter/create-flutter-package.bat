@echo off
REM Digital Defense Flutter Package Creation Script (Windows)

echo Creating Digital Defense Flutter Package...

SET PACKAGE_DIR=digital-defense-flutter

REM Create package directory
if exist %PACKAGE_DIR% rmdir /s /q %PACKAGE_DIR%
mkdir %PACKAGE_DIR%

REM Copy lib directory
echo Copying Flutter project files...
xcopy /E /I lib %PACKAGE_DIR%\lib

REM Copy platform-specific files
mkdir %PACKAGE_DIR%\android\app\src\main
xcopy /Y android\app\src\main\AndroidManifest.xml %PACKAGE_DIR%\android\app\src\main\ 2>nul

mkdir %PACKAGE_DIR%\ios\Runner
xcopy /Y ios\Runner\Info.plist %PACKAGE_DIR%\ios\Runner\ 2>nul

REM Copy configuration files
copy pubspec.yaml %PACKAGE_DIR%\
copy analysis_options.yaml %PACKAGE_DIR%\
copy .gitignore %PACKAGE_DIR%\ 2>nul

REM Copy documentation
copy README.md %PACKAGE_DIR%\
copy SETUP.md %PACKAGE_DIR%\

REM Create assets directory structure
mkdir %PACKAGE_DIR%\assets\images
mkdir %PACKAGE_DIR%\assets\icons

REM Create test directory
mkdir %PACKAGE_DIR%\test

REM Create getting started file
(
echo DIGITAL DEFENSE - FLUTTER PROJECT
echo ==================================
echo.
echo Quick Start:
echo 1. Ensure Flutter SDK is installed ^(flutter.dev^)
echo 2. Run: flutter doctor
echo 3. Run: flutter pub get
echo 4. Run: flutter run
echo.
echo For detailed setup instructions, see SETUP.md
echo.
echo Project Structure:
echo - lib/           - Main application code
echo - android/       - Android platform files
echo - ios/           - iOS platform files
echo - assets/        - Images, icons, and other assets
echo - test/          - Unit and widget tests
echo.
echo Commands:
echo - flutter pub get        - Install dependencies
echo - flutter run            - Run on connected device
echo - flutter build apk      - Build Android APK
echo - flutter build ios      - Build iOS app ^(macOS only^)
echo - flutter test           - Run tests
echo - flutter analyze        - Analyze code
echo.
echo Need help? Check SETUP.md for detailed instructions.
) > %PACKAGE_DIR%\GETTING_STARTED.txt

echo.
echo Package created successfully in: %PACKAGE_DIR%
echo.
echo To create a ZIP file:
echo 1. Right-click the '%PACKAGE_DIR%' folder
echo 2. Select "Send to" ^> "Compressed (zipped) folder"
echo.
echo Or use 7-Zip/WinRAR to create an archive
echo.
echo To use the package:
echo 1. Extract the ZIP file
echo 2. Navigate to the extracted directory
echo 3. Run: flutter pub get
echo 4. Run: flutter run
echo.
echo Done!

pause
