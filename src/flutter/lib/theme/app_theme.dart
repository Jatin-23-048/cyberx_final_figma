import 'package:flutter/material.dart';

class AppColors {
  // Primary backgrounds
  static const Color primaryBackground = Color(0xFF121212);
  static const Color secondaryBackground = Color(0xFF1E1E1E);
  static const Color cardBackground = Color(0xFF1E1E1E);
  static const Color mutedBackground = Color(0xFF2C2C2C);
  
  // Text colors
  static const Color primaryText = Color(0xFFFFFFFF);
  static const Color secondaryText = Color(0xFFB0B0B0);
  
  // Primary colors
  static const Color primary = Color(0xFF1565C0);
  static const Color accent = Color(0xFF2196F3);
  
  // Threat level colors
  static const Color threatSafe = Color(0xFF4CAF50);
  static const Color threatLow = Color(0xFFFFD700);
  static const Color threatMedium = Color(0xFFFFA500);
  static const Color threatHigh = Color(0xFFFF0000);
  static const Color threatInfo = Color(0xFF2196F3);
  
  // Accent colors
  static const Color accentPurple = Color(0xFF9C27B0);
  static const Color accentTeal = Color(0xFF00BCD4);
  static const Color dangerText = Color(0xFFFF5252);
  
  // Border and input
  static const Color border = Color(0xFF2C2C2C);
  static const Color inputBackground = Color(0xFF2C2C2C);
}

class AppTheme {
  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      scaffoldBackgroundColor: AppColors.primaryBackground,
      
      colorScheme: const ColorScheme.dark(
        primary: AppColors.primary,
        secondary: AppColors.accent,
        surface: AppColors.secondaryBackground,
        background: AppColors.primaryBackground,
        error: AppColors.threatHigh,
        onPrimary: AppColors.primaryText,
        onSecondary: AppColors.primaryText,
        onSurface: AppColors.primaryText,
        onBackground: AppColors.primaryText,
        onError: AppColors.primaryText,
      ),
      
      cardTheme: CardTheme(
        color: AppColors.cardBackground,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(10),
          side: const BorderSide(color: AppColors.border, width: 1),
        ),
      ),
      
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.secondaryBackground,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: TextStyle(
          color: AppColors.primaryText,
          fontSize: 20,
          fontWeight: FontWeight.w500,
        ),
        iconTheme: IconThemeData(color: AppColors.primaryText),
      ),
      
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: AppColors.secondaryBackground,
        selectedItemColor: AppColors.primary,
        unselectedItemColor: AppColors.secondaryText,
        type: BottomNavigationBarType.fixed,
        elevation: 8,
      ),
      
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.inputBackground,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.primary, width: 2),
        ),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      ),
      
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.primary,
          foregroundColor: AppColors.primaryText,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(10),
          ),
        ),
      ),
      
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: AppColors.primary,
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        ),
      ),
      
      chipTheme: ChipThemeData(
        backgroundColor: AppColors.mutedBackground,
        labelStyle: const TextStyle(color: AppColors.primaryText),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
        ),
      ),
      
      dividerTheme: const DividerThemeData(
        color: AppColors.border,
        thickness: 1,
      ),
      
      textTheme: const TextTheme(
        displayLarge: TextStyle(fontSize: 32, fontWeight: FontWeight.w500, color: AppColors.primaryText),
        displayMedium: TextStyle(fontSize: 28, fontWeight: FontWeight.w500, color: AppColors.primaryText),
        displaySmall: TextStyle(fontSize: 24, fontWeight: FontWeight.w500, color: AppColors.primaryText),
        headlineMedium: TextStyle(fontSize: 20, fontWeight: FontWeight.w500, color: AppColors.primaryText),
        headlineSmall: TextStyle(fontSize: 18, fontWeight: FontWeight.w500, color: AppColors.primaryText),
        titleLarge: TextStyle(fontSize: 16, fontWeight: FontWeight.w500, color: AppColors.primaryText),
        bodyLarge: TextStyle(fontSize: 16, fontWeight: FontWeight.w400, color: AppColors.primaryText),
        bodyMedium: TextStyle(fontSize: 14, fontWeight: FontWeight.w400, color: AppColors.primaryText),
        bodySmall: TextStyle(fontSize: 12, fontWeight: FontWeight.w400, color: AppColors.secondaryText),
        labelLarge: TextStyle(fontSize: 16, fontWeight: FontWeight.w500, color: AppColors.primaryText),
      ),
    );
  }
}
