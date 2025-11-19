# CyberX - Cybersecurity Awareness Platform

![CyberX](https://img.shields.io/badge/CyberX-Cybersecurity%20Platform-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-orange)

A comprehensive, fully functional cybersecurity awareness platform that combines real-time threat alerts, educational content, secure reporting tools, and community features. Built with React, TypeScript, and Tailwind CSS with complete local storage integration.

## 🚀 Features

### ✅ Fully Functional Authentication System
- **User Registration & Login** - Create an account and securely log in
- **Local Storage** - All user data stored locally on device
- **Persistent Sessions** - Stay logged in across browser sessions
- **Profile Management** - Update profile information and preferences

### 🛡️ Real-Time Threat Alerts
- **Live Threat Feed** - Monitor active cybersecurity threats
- **Severity Classification** - Critical, High, Medium, Low alerts
- **Bookmark System** - Save important alerts for quick access
- **Detailed Views** - Full threat information with recommendations
- **Search & Filter** - Find specific threats by category or keywords
- **Status Tracking** - Active, Monitoring, Resolved, Mitigated states

### 📚 Educational Content
- **Interactive Courses** - Comprehensive cybersecurity training
- **Progress Tracking** - Monitor your learning journey
- **Enrollment System** - Enroll in courses and track completion
- **Articles Library** - Expert-written security articles
- **Quiz System** - Test your knowledge (UI ready)
- **Security Score** - Improve your score by learning

### 👥 Community Features
- **Create Posts** - Share thoughts, questions, and discoveries
- **Like & Reply System** - Engage with community members
- **Categories & Tags** - Organize discussions effectively
- **Search Functionality** - Find relevant discussions
- **Community Points** - Earn points for contributions
- **Post Details View** - Full discussion threads with replies

### 🚨 Reporting Tools
- **Submit Security Reports** - Report threats and incidents
- **Report Categories** - Phishing, Malware, Data Breach, etc.
- **Severity Levels** - Classify threat severity
- **Status Tracking** - Monitor report progress
- **My Reports Dashboard** - View all submitted reports
- **Automatic Scoring** - Earn security points for reporting

### 👤 User Profile & Settings
- **Personal Dashboard** - View stats and achievements
- **Security Score Tracking** - Monitor your cybersecurity awareness
- **Achievement System** - Earn badges and rewards
- **Activity History** - Track all your actions
- **Notification Preferences** - Customize alerts
- **Privacy Settings** - Control visibility and tracking
- **Theme Toggle** - Dark mode support (UI ready)

### 📊 Dashboard & Analytics
- **Personalized Dashboard** - Overview of security status
- **Quick Stats** - Courses, reports, community points
- **Recent Activity** - Latest threats and updates
- **Learning Progress** - Course completion tracking
- **Dynamic Threat Level** - Real-time security assessment

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS 4.0
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Context API
- **Storage**: Browser LocalStorage
- **Build Tool**: Vite
- **Notifications**: Sonner

## 📦 Installation & Setup

1. **Clone or download the project**
   ```bash
   # If you have the files locally, navigate to the directory
   cd cyberx-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎯 Getting Started

### First Time Users

1. **Registration**
   - Click on "Register" tab
   - Fill in your details (First Name, Last Name, Email, Password)
   - Click "Create Account"
   - You'll be automatically logged in

2. **Exploration**
   - **Dashboard**: Get an overview of your security status
   - **Threat Alerts**: Browse current cybersecurity threats
   - **Education**: Enroll in courses and improve your security score
   - **Community**: Join discussions and earn community points
   - **Report**: Submit security incidents you've encountered
   - **Profile**: Track your achievements and customize settings

### Key Actions You Can Take

#### 📖 Learning
- Browse courses in the Education tab
- Click "Enroll Now" to join a course
- Click "Continue Learning" to advance through course (adds 25% progress each click)
- Read articles to increase your security score (+2 points per article)
- Your security score increases as you complete courses (+10 points per course)

#### 🛡️ Threat Monitoring
- View all active threats in the Alerts tab
- Bookmark important alerts for quick access
- Use search to find specific threats
- Filter by category (Malware, Phishing, Vulnerabilities, etc.)
- Click "View Details" for comprehensive threat information

#### 💬 Community Engagement
- Create new posts by clicking "New Post"
- Like posts to show support
- Reply to discussions
- Earn community points (+10 for posts, +5 for replies)
- Search and filter discussions by category

#### 🚨 Security Reporting
- Report suspicious activities in the Report tab
- Choose from 7 report categories
- Track all your submitted reports
- Reports earn you +5 security score points

#### 🏆 Achievements
- View progress toward achievement badges in Profile > Awards
- Unlock achievements by:
  - Completing courses
  - Earning community points
  - Submitting reports
  - Improving security score

## 💾 Local Storage Structure

All data is stored locally in your browser using localStorage:

- **User Profile** - Personal information and statistics
- **Authentication** - Login credentials (hashed)
- **Threat Alerts** - Cached threat data and bookmarks
- **Educational Progress** - Course enrollment and completion
- **Community Posts** - User-created content and interactions
- **Security Reports** - Submitted incident reports
- **Activity Log** - Recent actions and history
- **Settings** - User preferences and configuration

## 🔐 Security Features

- **Local Storage Only** - No external server required
- **Session Management** - Secure login/logout
- **Password Protection** - User authentication
- **Data Persistence** - All progress saved locally
- **Privacy Controls** - Manage data visibility
- **Activity Tracking** - Optional usage analytics

## 📱 Mobile-First Design

- Responsive layout works on all devices
- Touch-friendly interface
- Bottom navigation for easy mobile access
- Optimized for mobile, tablet, and desktop

## 🎨 Customization

### Theme
The app uses a dark theme by default with:
- Primary: `#121212` (Dark background)
- Secondary: `#1E1E1E` (Cards and components)
- Accent colors for different threat levels
- Blue primary buttons
- Status-specific color coding

### Adding New Features

1. **New Threat Categories**
   - Edit `StorageService.ts` > `getDefaultAlerts()`
   - Add new categories to the alerts array

2. **New Course Content**
   - Edit `StorageService.ts` > `getDefaultEducation()`
   - Add new courses with title, description, etc.

3. **Custom Achievements**
   - Edit `UserProfile.tsx` > `achievements` array
   - Define criteria and icons

## 🔄 Data Management

### Export Data
```typescript
// Get all user data
const user = StorageService.getUser();
const alerts = StorageService.getThreatAlerts();
const posts = StorageService.getCommunityPosts();
const reports = StorageService.getSecurityReports();
```

### Clear Data
```typescript
// Clear all application data
localStorage.clear();
// Then refresh the page
```

### Import/Restore
The app automatically loads data from localStorage on startup. To restore:
1. Export your data (save the JSON)
2. Clear localStorage
3. Use browser dev tools to restore the data
4. Refresh the page

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy Options
- **Static Hosting**: Vercel, Netlify, GitHub Pages
- **Self-Hosted**: Any web server (Apache, Nginx)
- **Local Deployment**: Run from file system

## 🐛 Troubleshooting

### Data Not Persisting
- Check browser localStorage is enabled
- Ensure you're not in incognito/private mode
- Check browser dev tools > Application > Local Storage

### Login Issues
- Try registering a new account
- Clear localStorage and restart
- Check browser console for errors

### Performance Issues
- Clear old data from localStorage
- Disable activity tracking in settings
- Use latest version of Chrome/Firefox/Safari

## 📝 Future Enhancements

Potential features to add:
- [ ] Backend API integration
- [ ] Real-time threat feed from external sources
- [ ] Email notifications
- [ ] Social sharing
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Dark/Light theme toggle functionality
- [ ] Export reports to PDF
- [ ] Quiz functionality implementation
- [ ] 2FA implementation

## 🤝 Contributing

This is a standalone application. To contribute:
1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

**CyberX Team**

## 🙏 Acknowledgments

- Built with React and TypeScript
- UI components from shadcn/ui
- Icons from Lucide React
- Inspired by modern cybersecurity platforms

## 📞 Support

For issues or questions:
- Check the troubleshooting section
- Review browser console for errors
- Ensure all dependencies are installed correctly

---

**CyberX - Stay Secure, Stay Informed** 🛡️
