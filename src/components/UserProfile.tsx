import { useState, useEffect } from "react";
import { User, Settings, Shield, Award, Bell, Moon, Sun, Globe, Lock, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import StorageService from "../services/StorageService";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

export function UserProfile() {
  const { user, updateUser } = useAuth();
  const [darkMode, setDarkMode] = useState(user?.settings.darkMode || false);
  const [notifications, setNotifications] = useState(user?.notifications || {
    threats: true,
    education: true,
    community: false,
    reports: true
  });
  const [profileVisibility, setProfileVisibility] = useState(user?.settings.profileVisibility || true);
  const [activityTracking, setActivityTracking] = useState(user?.settings.activityTracking || true);
  const [activities, setActivities] = useState<any[]>([]);

  // Form fields
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");

  useEffect(() => {
    // Load activities
    const loadedActivities = StorageService.getActivities();
    setActivities(loadedActivities);
  }, []);

  const handleSaveProfile = () => {
    updateUser({
      firstName,
      lastName,
      email,
      phone
    });
    toast.success("Profile updated successfully!");
  };

  const handleSaveNotifications = () => {
    updateUser({ notifications });
    toast.success("Notification preferences updated!");
  };

  const handleToggleDarkMode = (checked: boolean) => {
    setDarkMode(checked);
    updateUser({ settings: { ...user!.settings, darkMode: checked } });
    toast.success(checked ? "Dark mode enabled" : "Dark mode disabled");
  };

  const handleToggleProfileVisibility = (checked: boolean) => {
    setProfileVisibility(checked);
    updateUser({ settings: { ...user!.settings, profileVisibility: checked } });
    toast.success(checked ? "Profile is now public" : "Profile is now private");
  };

  const handleToggleActivityTracking = (checked: boolean) => {
    setActivityTracking(checked);
    updateUser({ settings: { ...user!.settings, activityTracking: checked } });
    toast.success(checked ? "Activity tracking enabled" : "Activity tracking disabled");
  };

  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Created your CyberX account",
      icon: User,
      earned: true,
      date: user?.memberSince
    },
    {
      id: 2,
      title: "Learning Enthusiast",
      description: "Complete 3 educational courses",
      icon: Award,
      earned: (user?.coursesCompleted || 0) >= 3,
      progress: Math.min(100, ((user?.coursesCompleted || 0) / 3) * 100)
    },
    {
      id: 3,
      title: "Community Helper",
      description: "Earn 100 community points",
      icon: User,
      earned: (user?.communityPoints || 0) >= 100,
      progress: Math.min(100, ((user?.communityPoints || 0) / 100) * 100)
    },
    {
      id: 4,
      title: "Security Guardian",
      description: "Achieve 80% security score",
      icon: Shield,
      earned: (user?.securityScore || 0) >= 80,
      progress: Math.min(100, ((user?.securityScore || 0) / 80) * 100)
    },
    {
      id: 5,
      title: "Vigilant Reporter",
      description: "Submit 5 security reports",
      icon: Shield,
      earned: (user?.reportsSubmitted || 0) >= 5,
      progress: Math.min(100, ((user?.reportsSubmitted || 0) / 5) * 100)
    }
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={user?.avatar} alt={user?.firstName} />
          <AvatarFallback>{user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-2xl font-bold">{user?.firstName} {user?.lastName}</h2>
          <p className="text-muted-foreground">Security Enthusiast</p>
          <p className="text-sm text-muted-foreground">Member since {user?.memberSince}</p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Awards</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Security Score */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" />
                Security Score
              </CardTitle>
              <CardDescription>Your overall cybersecurity awareness level</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1">
                  <Progress value={user?.securityScore || 0} className="h-3" />
                </div>
                <span className="text-3xl font-bold text-green-600">{user?.securityScore || 0}%</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {(user?.securityScore || 0) < 50 ? 'Start learning to improve your score!' :
                 (user?.securityScore || 0) < 80 ? 'Great progress! Keep learning to reach expert level.' :
                 'Excellent! You\'re a cybersecurity expert!'}
              </p>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <p className="text-2xl font-bold">{user?.coursesCompleted || 0}</p>
                <p className="text-sm text-muted-foreground">Courses Completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <User className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <p className="text-2xl font-bold">{user?.communityPoints || 0}</p>
                <p className="text-sm text-muted-foreground">Community Points</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <p className="text-2xl font-bold">{user?.reportsSubmitted || 0}</p>
                <p className="text-sm text-muted-foreground">Reports Submitted</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Globe className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <p className="text-2xl font-bold">{user?.articlesRead || 0}</p>
                <p className="text-sm text-muted-foreground">Articles Read</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest actions on CyberX</CardDescription>
            </CardHeader>
            <CardContent>
              {activities.length > 0 ? (
                <div className="space-y-4">
                  {activities.slice(0, 10).map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg border">
                      <div className={`p-2 rounded-full ${
                        activity.type === 'course' ? 'bg-blue-100' :
                        activity.type === 'report' ? 'bg-red-100' :
                        activity.type === 'community' ? 'bg-purple-100' :
                        'bg-green-100'
                      }`}>
                        {activity.type === 'course' ? <Award className="h-4 w-4 text-blue-600" /> :
                         activity.type === 'report' ? <Shield className="h-4 w-4 text-red-600" /> :
                         activity.type === 'community' ? <User className="h-4 w-4 text-purple-600" /> :
                         <Globe className="h-4 w-4 text-green-600" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{activity.description}</p>
                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-muted-foreground py-8">
                  No recent activity. Start engaging with CyberX!
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Your Achievements</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Complete challenges and earn badges for your cybersecurity journey
            </p>
          </div>

          <div className="grid gap-4">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={achievement.earned ? "border-green-200 bg-green-50/30" : ""}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-full ${achievement.earned ? 'bg-green-100' : 'bg-gray-100'}`}>
                      <achievement.icon className={`h-6 w-6 ${achievement.earned ? 'text-green-600' : 'text-gray-400'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{achievement.title}</h4>
                        {achievement.earned && (
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            Earned
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                      
                      {achievement.earned && achievement.date ? (
                        <p className="text-xs text-green-600">Earned on {achievement.date}</p>
                      ) : (
                        achievement.progress !== undefined && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{Math.round(achievement.progress)}%</span>
                            </div>
                            <Progress value={achievement.progress} className="h-2" />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input 
                    id="firstName" 
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="+1 (555) 123-4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <Button onClick={handleSaveProfile}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Choose what notifications you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Threat Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified about new security threats</p>
                </div>
                <Switch 
                  checked={notifications.threats}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, threats: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Educational Content</p>
                  <p className="text-sm text-muted-foreground">New courses and articles</p>
                </div>
                <Switch 
                  checked={notifications.education}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, education: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Community Activity</p>
                  <p className="text-sm text-muted-foreground">Replies to your posts and mentions</p>
                </div>
                <Switch 
                  checked={notifications.community}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, community: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Report Updates</p>
                  <p className="text-sm text-muted-foreground">Status updates on your submitted reports</p>
                </div>
                <Switch 
                  checked={notifications.reports}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, reports: checked }))}
                />
              </div>
              <Button onClick={handleSaveNotifications} variant="outline" className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>

          {/* App Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>App Preferences</CardTitle>
              <CardDescription>Customize your app experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Toggle dark theme</p>
                  </div>
                </div>
                <Switch checked={darkMode} onCheckedChange={handleToggleDarkMode} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          {/* Account Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Account Security
              </CardTitle>
              <CardDescription>Manage your account security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Password</Label>
                <div className="flex gap-2">
                  <Input type="password" value="••••••••••••" disabled className="flex-1" />
                  <Button variant="outline" onClick={() => toast.info("Password change feature coming soon!")}>
                    Change
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Two-Factor Authentication</Label>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">2FA Status</p>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    Disabled
                  </Badge>
                </div>
                <Button variant="outline" className="w-full" onClick={() => toast.info("2FA setup coming soon!")}>
                  Enable Two-Factor Authentication
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Active Sessions</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Current Session</p>
                      <p className="text-sm text-muted-foreground">Web Browser • Current location</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      Active
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>Control your data and privacy preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Profile Visibility</p>
                  <p className="text-sm text-muted-foreground">Make your profile visible to other users</p>
                </div>
                <Switch checked={profileVisibility} onCheckedChange={handleToggleProfileVisibility} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Activity Tracking</p>
                  <p className="text-sm text-muted-foreground">Allow anonymous usage analytics</p>
                </div>
                <Switch checked={activityTracking} onCheckedChange={handleToggleActivityTracking} />
              </div>
              <Separator />
              <div className="space-y-2">
                <Button variant="outline" className="w-full" onClick={() => toast.info("Data export feature coming soon!")}>
                  Download My Data
                </Button>
                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={() => toast.error("Please contact support to delete your account")}
                >
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
