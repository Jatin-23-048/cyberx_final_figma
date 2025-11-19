// Local Storage Service for managing all data persistence
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  securityScore: number;
  coursesCompleted: number;
  articlesRead: number;
  reportsSubmitted: number;
  communityPoints: number;
  memberSince: string;
  achievements: Achievement[];
  notifications: NotificationSettings;
  settings: UserSettings;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  earned: boolean;
  date?: string;
  progress?: number;
}

export interface NotificationSettings {
  threats: boolean;
  education: boolean;
  community: boolean;
  reports: boolean;
}

export interface UserSettings {
  darkMode: boolean;
  profileVisibility: boolean;
  activityTracking: boolean;
}

export interface ThreatAlert {
  id: number;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  location: string;
  time: string;
  source: string;
  affected: string;
  status: 'active' | 'monitoring' | 'mitigated' | 'resolved';
  bookmarked?: boolean;
}

export interface EducationalContent {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  enrolled: boolean;
  progress: number;
  rating: number;
  students: number;
  image?: string;
}

export interface CommunityPost {
  id: number;
  author: string;
  avatar: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: number;
  time: string;
  tags: string[];
  liked?: boolean;
  replies_data?: Reply[];
}

export interface Reply {
  id: number;
  author: string;
  avatar: string;
  content: string;
  time: string;
  likes: number;
}

export interface SecurityReport {
  id: number;
  type: string;
  title: string;
  description: string;
  severity: string;
  status: 'submitted' | 'under-review' | 'resolved' | 'closed';
  submittedAt: string;
  lastUpdate: string;
}

class StorageService {
  private static instance: StorageService;

  private constructor() {}

  static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  // User Management
  saveUser(user: User): void {
    localStorage.setItem('cyberx_user', JSON.stringify(user));
  }

  getUser(): User | null {
    const user = localStorage.getItem('cyberx_user');
    return user ? JSON.parse(user) : null;
  }

  updateUser(updates: Partial<User>): User | null {
    const user = this.getUser();
    if (user) {
      const updatedUser = { ...user, ...updates };
      this.saveUser(updatedUser);
      return updatedUser;
    }
    return null;
  }

  clearUser(): void {
    localStorage.removeItem('cyberx_user');
  }

  // Authentication
  login(email: string, password: string): User | null {
    // Check if user exists in storage
    const users = this.getAllUsers();
    const user = users.find(u => u.email === email);
    
    if (user) {
      // In a real app, verify password hash
      // For demo, we'll just check if password exists
      const storedPassword = localStorage.getItem(`cyberx_password_${email}`);
      if (storedPassword === password) {
        this.saveUser(user);
        localStorage.setItem('cyberx_logged_in', 'true');
        return user;
      }
    }
    return null;
  }

  register(email: string, password: string, firstName: string, lastName: string): User {
    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      firstName,
      lastName,
      securityScore: 0,
      coursesCompleted: 0,
      articlesRead: 0,
      reportsSubmitted: 0,
      communityPoints: 0,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      achievements: [],
      notifications: {
        threats: true,
        education: true,
        community: false,
        reports: true,
      },
      settings: {
        darkMode: true,
        profileVisibility: true,
        activityTracking: true,
      },
    };

    // Save user to all users list
    const users = this.getAllUsers();
    users.push(newUser);
    localStorage.setItem('cyberx_all_users', JSON.stringify(users));

    // Save password separately (in real app, hash it)
    localStorage.setItem(`cyberx_password_${email}`, password);

    // Set as current user
    this.saveUser(newUser);
    localStorage.setItem('cyberx_logged_in', 'true');

    return newUser;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('cyberx_logged_in') === 'true';
  }

  logout(): void {
    localStorage.removeItem('cyberx_logged_in');
    this.clearUser();
  }

  private getAllUsers(): User[] {
    const users = localStorage.getItem('cyberx_all_users');
    return users ? JSON.parse(users) : [];
  }

  // Threat Alerts
  getThreatAlerts(): ThreatAlert[] {
    const alerts = localStorage.getItem('cyberx_threat_alerts');
    return alerts ? JSON.parse(alerts) : this.getDefaultAlerts();
  }

  saveThreatAlerts(alerts: ThreatAlert[]): void {
    localStorage.setItem('cyberx_threat_alerts', JSON.stringify(alerts));
  }

  toggleBookmark(alertId: number): void {
    const alerts = this.getThreatAlerts();
    const alert = alerts.find(a => a.id === alertId);
    if (alert) {
      alert.bookmarked = !alert.bookmarked;
      this.saveThreatAlerts(alerts);
    }
  }

  // Educational Content
  getEducationalContent(): EducationalContent[] {
    const content = localStorage.getItem('cyberx_educational_content');
    return content ? JSON.parse(content) : this.getDefaultEducation();
  }

  saveEducationalContent(content: EducationalContent[]): void {
    localStorage.setItem('cyberx_educational_content', JSON.stringify(content));
  }

  enrollInCourse(courseId: number): void {
    const content = this.getEducationalContent();
    const course = content.find(c => c.id === courseId);
    if (course) {
      course.enrolled = true;
      course.progress = 0;
      this.saveEducationalContent(content);
      
      // Update user stats
      this.updateUser({ 
        coursesCompleted: (this.getUser()?.coursesCompleted || 0) + 1 
      });
    }
  }

  updateCourseProgress(courseId: number, progress: number): void {
    const content = this.getEducationalContent();
    const course = content.find(c => c.id === courseId);
    if (course) {
      course.progress = progress;
      this.saveEducationalContent(content);
    }
  }

  // Community Posts
  getCommunityPosts(): CommunityPost[] {
    const posts = localStorage.getItem('cyberx_community_posts');
    return posts ? JSON.parse(posts) : this.getDefaultPosts();
  }

  saveCommunityPosts(posts: CommunityPost[]): void {
    localStorage.setItem('cyberx_community_posts', JSON.stringify(posts));
  }

  createPost(title: string, content: string, category: string, tags: string[]): void {
    const posts = this.getCommunityPosts();
    const user = this.getUser();
    
    const newPost: CommunityPost = {
      id: Date.now(),
      author: user ? `${user.firstName} ${user.lastName}` : 'Anonymous',
      avatar: user?.avatar || '',
      title,
      content,
      category,
      likes: 0,
      replies: 0,
      time: 'Just now',
      tags,
      liked: false,
      replies_data: [],
    };

    posts.unshift(newPost);
    this.saveCommunityPosts(posts);
  }

  toggleLike(postId: number): void {
    const posts = this.getCommunityPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      if (post.liked) {
        post.likes -= 1;
        post.liked = false;
      } else {
        post.likes += 1;
        post.liked = true;
      }
      this.saveCommunityPosts(posts);
    }
  }

  addReply(postId: number, content: string): void {
    const posts = this.getCommunityPosts();
    const post = posts.find(p => p.id === postId);
    const user = this.getUser();
    
    if (post && user) {
      if (!post.replies_data) {
        post.replies_data = [];
      }
      
      const newReply: Reply = {
        id: Date.now(),
        author: `${user.firstName} ${user.lastName}`,
        avatar: user.avatar || '',
        content,
        time: 'Just now',
        likes: 0,
      };

      post.replies_data.push(newReply);
      post.replies += 1;
      this.saveCommunityPosts(posts);
    }
  }

  // Security Reports
  getSecurityReports(): SecurityReport[] {
    const reports = localStorage.getItem('cyberx_security_reports');
    return reports ? JSON.parse(reports) : [];
  }

  saveSecurityReports(reports: SecurityReport[]): void {
    localStorage.setItem('cyberx_security_reports', JSON.stringify(reports));
  }

  submitReport(type: string, title: string, description: string, severity: string): void {
    const reports = this.getSecurityReports();
    
    const newReport: SecurityReport = {
      id: Date.now(),
      type,
      title,
      description,
      severity,
      status: 'submitted',
      submittedAt: new Date().toLocaleString(),
      lastUpdate: new Date().toLocaleString(),
    };

    reports.unshift(newReport);
    this.saveSecurityReports(reports);
    
    // Update user stats
    this.updateUser({ 
      reportsSubmitted: (this.getUser()?.reportsSubmitted || 0) + 1 
    });
  }

  // Default Data Generators
  private getDefaultAlerts(): ThreatAlert[] {
    return [
      {
        id: 1,
        title: "Banking Trojan Campaign",
        description: "New variant of banking malware targeting mobile banking apps across North America",
        severity: "critical",
        category: "malware",
        location: "North America",
        time: "1 hour ago",
        source: "FBI Cyber Division",
        affected: "Mobile Banking Apps",
        status: "active",
        bookmarked: false
      },
      {
        id: 2,
        title: "Microsoft Exchange Vulnerability",
        description: "Critical vulnerability (CVE-2024-XXXX) in Microsoft Exchange Server allows remote code execution",
        severity: "high",
        category: "vulnerability",
        location: "Global",
        time: "3 hours ago",
        source: "Microsoft Security",
        affected: "Exchange Server 2019/2022",
        status: "active",
        bookmarked: false
      },
      {
        id: 3,
        title: "Cryptocurrency Phishing Surge",
        description: "Significant increase in phishing attacks targeting cryptocurrency wallet users via fake support emails",
        severity: "medium",
        category: "phishing",
        location: "Europe, Asia",
        time: "6 hours ago",
        source: "Cybersecurity Agency",
        affected: "Crypto Wallet Users",
        status: "monitoring",
        bookmarked: false
      }
    ];
  }

  private getDefaultEducation(): EducationalContent[] {
    return [
      {
        id: 1,
        title: "Introduction to Cybersecurity",
        description: "Learn the fundamentals of cybersecurity and protect yourself online",
        category: "Fundamentals",
        duration: "2 hours",
        difficulty: "Beginner",
        enrolled: false,
        progress: 0,
        rating: 4.8,
        students: 15234
      },
      {
        id: 2,
        title: "Phishing Detection Mastery",
        description: "Advanced techniques to identify and avoid phishing attacks",
        category: "Security",
        duration: "1.5 hours",
        difficulty: "Intermediate",
        enrolled: false,
        progress: 0,
        rating: 4.9,
        students: 8956
      },
      {
        id: 3,
        title: "Secure Password Management",
        description: "Best practices for creating and managing secure passwords",
        category: "Best Practices",
        duration: "1 hour",
        difficulty: "Beginner",
        enrolled: false,
        progress: 0,
        rating: 4.7,
        students: 12453
      }
    ];
  }

  private getDefaultPosts(): CommunityPost[] {
    return [
      {
        id: 1,
        author: "Sarah Johnson",
        avatar: "",
        title: "Best practices for password management?",
        content: "I'm looking for recommendations on password managers. What do you all use?",
        category: "Best Practices",
        likes: 24,
        replies: 12,
        time: "2 hours ago",
        tags: ["passwords", "security", "tools"],
        liked: false,
        replies_data: []
      },
      {
        id: 2,
        author: "Mike Chen",
        avatar: "",
        title: "Spotted a new phishing campaign",
        content: "Be careful of emails claiming to be from your bank asking you to verify your account.",
        category: "Threat Alert",
        likes: 45,
        replies: 8,
        time: "5 hours ago",
        tags: ["phishing", "alert", "banking"],
        liked: false,
        replies_data: []
      }
    ];
  }

  // Activity Tracking
  addActivity(type: string, description: string): void {
    const activities = this.getActivities();
    activities.unshift({
      id: Date.now(),
      type,
      description,
      date: 'Just now'
    });
    
    // Keep only last 50 activities
    if (activities.length > 50) {
      activities.pop();
    }
    
    localStorage.setItem('cyberx_activities', JSON.stringify(activities));
  }

  getActivities(): any[] {
    const activities = localStorage.getItem('cyberx_activities');
    return activities ? JSON.parse(activities) : [];
  }
}

export default StorageService.getInstance();
