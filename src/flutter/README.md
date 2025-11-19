# Digital Defense

A comprehensive cybersecurity awareness platform providing real-time threat alerts, verified educational content, secure reporting tools, and moderated community features.

## Features

- **Dashboard**: Overview of security status, recent alerts, and quick actions
- **Threat Alerts**: Real-time cybersecurity threat notifications with severity levels
- **Educational Content**: Curated learning materials on cybersecurity topics
- **Community**: Moderated discussion forum for sharing security insights
- **Reporting Tools**: Submit and track security threat reports
- **User Profile**: Manage settings, view security score, and track progress

## Getting Started

### Prerequisites

- Flutter SDK (3.0.0 or higher)
- Dart SDK (3.0.0 or higher)
- Android Studio / Xcode for mobile development

### Installation

1. Clone the repository
2. Navigate to the `flutter` directory
3. Install dependencies:
   ```bash
   flutter pub get
   ```

4. Run the app:
   ```bash
   flutter run
   ```

## Project Structure

```
lib/
├── main.dart                 # App entry point
├── theme/
│   └── app_theme.dart       # App theming and colors
├── providers/
│   └── app_state.dart       # State management
├── screens/
│   ├── main_screen.dart              # Main navigation screen
│   ├── dashboard_screen.dart         # Dashboard
│   ├── threat_alerts_screen.dart     # Threat alerts
│   ├── educational_content_screen.dart # Learning content
│   ├── community_screen.dart         # Community forum
│   ├── reporting_tools_screen.dart   # Threat reporting
│   └── user_profile_screen.dart      # User profile
├── widgets/
│   ├── app_header.dart              # App bar component
│   ├── stat_card.dart               # Statistic card widget
│   ├── security_score_widget.dart   # Security score display
│   ├── recent_alerts_widget.dart    # Recent alerts list
│   ├── threat_alert_card.dart       # Alert card component
│   ├── content_card.dart            # Educational content card
│   └── community_post_card.dart     # Community post card
└── models/
    ├── threat_alert.dart            # Threat alert model
    ├── educational_content.dart     # Content model
    └── community_post.dart          # Post model
```

## Color Palette

The app uses a cybersecurity-themed dark color palette:

- **Primary Background**: #121212
- **Secondary Background**: #1E1E1E
- **Primary Color**: #1565C0 (Deep Blue)
- **Accent Color**: #2196F3 (Light Blue)

### Threat Level Colors
- **Safe**: #4CAF50 (Green)
- **Low Risk**: #FFD700 (Yellow)
- **Medium Risk**: #FFA500 (Orange)
- **Critical**: #FF0000 (Red)
- **Info**: #2196F3 (Blue)

## Dependencies

- `provider`: State management
- `cached_network_image`: Image caching
- `fl_chart`: Charts and graphs
- `intl`: Internationalization
- `shared_preferences`: Local storage
- `flutter_form_builder`: Form handling

## Building for Production

### Android
```bash
flutter build apk --release
```

### iOS
```bash
flutter build ios --release
```

## Future Enhancements

- Integration with Supabase for backend services
- Real-time threat data from security APIs
- Push notifications for critical alerts
- Offline mode with local caching
- Gamification features for learning
- Advanced analytics and reporting

## License

Copyright © 2025 Digital Defense. All rights reserved.

## Support

For support and questions, please contact the development team.
