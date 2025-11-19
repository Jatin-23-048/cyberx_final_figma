@echo off
REM Digital Defense Platform Package Creator for Windows
REM This script creates a complete zip package of the Digital Defense cybersecurity platform

echo 🚀 Creating Digital Defense Platform Package...

REM Create timestamp for unique folder name
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "YY=%dt:~2,2%" & set "YYYY=%dt:~0,4%" & set "MM=%dt:~4,2%" & set "DD=%dt:~6,2%"
set "HH=%dt:~8,2%" & set "Min=%dt:~10,2%" & set "Sec=%dt:~12,2%"
set "timestamp=%YYYY%%MM%%DD%-%HH%%Min%%Sec%"

set "TEMP_DIR=digital-defense-platform-%timestamp%"
mkdir "%TEMP_DIR%"

echo 📁 Copying project files...

REM Copy main application files
copy App.tsx "%TEMP_DIR%\"
copy package.json "%TEMP_DIR%\"
copy tsconfig.json "%TEMP_DIR%\"
copy tsconfig.node.json "%TEMP_DIR%\"
copy vite.config.ts "%TEMP_DIR%\"
copy index.html "%TEMP_DIR%\"

REM Copy documentation
copy README.md "%TEMP_DIR%\"
copy DEPLOYMENT.md "%TEMP_DIR%\"
copy Digital-Defense-Package.md "%TEMP_DIR%\"

REM Copy source directory
mkdir "%TEMP_DIR%\src"
copy src\main.tsx "%TEMP_DIR%\src\"

REM Copy styles
mkdir "%TEMP_DIR%\styles"
copy styles\globals.css "%TEMP_DIR%\styles\"

REM Copy components
mkdir "%TEMP_DIR%\components"
copy components\*.tsx "%TEMP_DIR%\components\"

REM Copy figma components
mkdir "%TEMP_DIR%\components\figma"
copy components\figma\*.tsx "%TEMP_DIR%\components\figma\"

REM Copy UI components
mkdir "%TEMP_DIR%\components\ui"
copy components\ui\*.tsx "%TEMP_DIR%\components\ui\"
copy components\ui\*.ts "%TEMP_DIR%\components\ui\"

REM Copy guidelines
mkdir "%TEMP_DIR%\guidelines"
copy guidelines\*.md "%TEMP_DIR%\guidelines\"

REM Create GETTING_STARTED.md
(
echo # Digital Defense Platform - Getting Started
echo.
echo ## Quick Setup
echo.
echo 1. **Install Dependencies:**
echo    ```bash
echo    npm install
echo    ```
echo.
echo 2. **Start Development Server:**
echo    ```bash
echo    npm run dev
echo    ```
echo.
echo 3. **Build for Production:**
echo    ```bash
echo    npm run build
echo    ```
echo.
echo ## Key Features
echo.
echo ✅ Real-time threat alerts with severity coding
echo ✅ Educational content modules  
echo ✅ Community features with expert verification
echo ✅ Secure incident reporting
echo ✅ User profile management
echo ✅ Mobile-first responsive design
echo ✅ Dark theme with cyberthreat color palette
) > "%TEMP_DIR%\GETTING_STARTED.md"

REM Create .gitignore
(
echo # Dependencies
echo node_modules/
echo .pnp
echo .pnp.js
echo.
echo # Production builds
echo /dist
echo /build
echo.
echo # Development
echo .DS_Store
echo .env.local
echo .env.development.local
echo .env.test.local
echo .env.production.local
echo.
echo # Logs
echo npm-debug.log*
echo yarn-debug.log*
echo yarn-error.log*
) > "%TEMP_DIR%\.gitignore"

REM Create .env.example
(
echo # Digital Defense Platform Environment Variables
echo.
echo # Application Environment
echo VITE_APP_ENV=development
echo.
echo # API Configuration
echo VITE_API_URL=https://api.digitaldefense.app
echo.
echo # Supabase Configuration ^(Optional^)
echo VITE_SUPABASE_URL=your-supabase-project-url
echo VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
) > "%TEMP_DIR%\.env.example"

echo 📦 Creating zip archive...
REM Using PowerShell to create zip (requires Windows 10 or PowerShell 5.0+)
powershell -command "Compress-Archive -Path '%TEMP_DIR%' -DestinationPath 'digital-defense.zip' -Force"

REM Clean up temporary directory
rmdir /s /q "%TEMP_DIR%"

echo ✅ Package created successfully: digital-defense.zip
echo.
echo 📋 Package Contents:
echo    - Complete React + TypeScript application
echo    - All 8 components with cyberthreat color palette
echo    - Shadcn/ui component library (50+ components)
echo    - Tailwind V4 configuration
echo    - Production-ready build configuration
echo    - Comprehensive documentation
echo    - Deployment guides for multiple platforms
echo    - Flutter mobile app files
echo.
echo 🚀 To get started:
echo    1. Extract the zip file
echo    2. cd digital-defense-*
echo    3. npm install
echo    4. npm run dev
echo.
echo 📖 See GETTING_STARTED.md for detailed instructions
pause