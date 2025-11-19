import { useState, useEffect } from "react";
import { AlertTriangle, Shield, TrendingUp, Users, BookOpen, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import StorageService from "../services/StorageService";
import { useAuth } from "../contexts/AuthContext";

interface DashboardProps {
  onTabChange: (tab: 'dashboard' | 'alerts' | 'education' | 'community' | 'report' | 'profile') => void;
}

export function Dashboard({ onTabChange }: DashboardProps) {
  const { user } = useAuth();
  const [threatLevel, setThreatLevel] = useState("Medium");
  const [recentAlerts, setRecentAlerts] = useState<any[]>([]);
  const [educationContent, setEducationContent] = useState<any[]>([]);

  useEffect(() => {
    // Load data from storage
    const alerts = StorageService.getThreatAlerts().slice(0, 3);
    setRecentAlerts(alerts);

    const education = StorageService.getEducationalContent();
    const enrolled = education.filter(c => c.enrolled);
    setEducationContent(enrolled.length > 0 ? enrolled.slice(0, 3) : education.slice(0, 3));

    // Determine threat level based on alerts
    const criticalCount = alerts.filter(a => a.severity === 'critical').length;
    if (criticalCount > 0) {
      setThreatLevel("Critical");
    } else if (alerts.some(a => a.severity === 'high')) {
      setThreatLevel("High");
    } else {
      setThreatLevel("Medium");
    }
  }, []);

  const getThreatLevelColor = () => {
    switch (threatLevel) {
      case 'Critical': return { bg: 'bg-red-50', border: 'border-red-500', text: 'text-red-700', badge: 'bg-red-100 text-red-800 border-red-200' };
      case 'High': return { bg: 'bg-orange-50', border: 'border-orange-500', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-800 border-orange-200' };
      default: return { bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
    }
  };

  const colors = getThreatLevelColor();
  const securityScore = user?.securityScore || 0;

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Welcome back, {user?.firstName}!</h2>
        <p className="text-muted-foreground">Here's your cybersecurity overview</p>
      </div>

      {/* Current Threat Level */}
      <Card className={`border-l-4 ${colors.border}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className={`h-5 w-5 ${colors.text}`} />
              Current Threat Level
            </CardTitle>
            <Badge variant="outline" className={colors.badge}>
              {threatLevel}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">
            {threatLevel === 'Critical' ? 'Critical threats detected. Immediate action recommended.' :
             threatLevel === 'High' ? 'Increased threat activity. Stay vigilant when checking emails.' :
             'Normal threat activity. Continue following security best practices.'}
          </p>
          <Button size="sm" className="w-full" onClick={() => onTabChange('alerts')}>
            View All Alerts
          </Button>
        </CardContent>
      </Card>

      {/* Security Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-green-600" />
            Your Security Score
          </CardTitle>
          <CardDescription>
            Based on your security practices and learning progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Progress value={securityScore} className="h-3" />
            </div>
            <span className="text-2xl font-bold text-green-600">{securityScore}%</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {securityScore < 50 ? 'Start learning to improve your score!' :
             securityScore < 80 ? 'Good progress! Keep learning to reach expert level.' :
             'Excellent! You\'re a cybersecurity expert!'}
          </p>
          <Button size="sm" variant="outline" className="w-full mt-3" onClick={() => onTabChange('education')}>
            Continue Learning
          </Button>
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>Stay informed about the latest threats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentAlerts.length > 0 ? (
            <>
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent cursor-pointer transition-colors">
                  <div className={`p-1 rounded-full ${
                    alert.severity === 'critical' ? 'bg-red-100' :
                    alert.severity === 'high' ? 'bg-orange-100' :
                    'bg-yellow-100'
                  }`}>
                    <AlertTriangle className={`h-4 w-4 ${
                      alert.severity === 'critical' ? 'text-red-600' :
                      alert.severity === 'high' ? 'text-orange-600' :
                      'text-yellow-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium">{alert.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{alert.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-3" onClick={() => onTabChange('alerts')}>
                View All Alerts
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">No recent alerts</p>
          )}
        </CardContent>
      </Card>

      {/* Learning Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Your Learning Journey
          </CardTitle>
          <CardDescription>Continue your cybersecurity education</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {educationContent.length > 0 ? (
            <>
              {educationContent.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.title}</span>
                    <span className="text-muted-foreground">{item.progress}%</span>
                  </div>
                  <Progress value={item.progress} className="h-2" />
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4" onClick={() => onTabChange('education')}>
                Continue Learning
              </Button>
            </>
          ) : (
            <div className="text-center py-4">
              <BookOpen className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-3">Start your learning journey today!</p>
              <Button size="sm" onClick={() => onTabChange('education')}>
                Browse Courses
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:bg-accent transition-colors" onClick={() => onTabChange('education')}>
          <CardContent className="p-4 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <p className="text-2xl font-bold">{user?.coursesCompleted || 0}</p>
            <p className="text-sm text-muted-foreground">Courses Completed</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:bg-accent transition-colors" onClick={() => onTabChange('report')}>
          <CardContent className="p-4 text-center">
            <FileText className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <p className="text-2xl font-bold">{user?.reportsSubmitted || 0}</p>
            <p className="text-sm text-muted-foreground">Reports Submitted</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:bg-accent transition-colors" onClick={() => onTabChange('education')}>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="text-2xl font-bold">{user?.articlesRead || 0}</p>
            <p className="text-sm text-muted-foreground">Articles Read</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:bg-accent transition-colors" onClick={() => onTabChange('community')}>
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <p className="text-2xl font-bold">{user?.communityPoints || 0}</p>
            <p className="text-sm text-muted-foreground">Community Points</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
