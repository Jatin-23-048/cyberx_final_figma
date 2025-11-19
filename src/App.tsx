import { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { ThreatAlerts } from "./components/ThreatAlerts";
import { EducationalContent } from "./components/EducationalContent";
import { Community } from "./components/Community";
import { ReportingTools } from "./components/ReportingTools";
import { UserProfile } from "./components/UserProfile";
import { BottomNavigation } from "./components/BottomNavigation";
import { Header } from "./components/Header";
import { Auth } from "./components/Auth";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Toaster } from "./components/ui/sonner";

type TabType = 'dashboard' | 'alerts' | 'education' | 'community' | 'report' | 'profile';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const { isAuthenticated } = useAuth();

  // Show auth screen if not authenticated
  if (!isAuthenticated) {
    return <Auth />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onTabChange={setActiveTab} />;
      case 'alerts':
        return <ThreatAlerts />;
      case 'education':
        return <EducationalContent />;
      case 'community':
        return <Community />;
      case 'report':
        return <ReportingTools />;
      case 'profile':
        return <UserProfile />;
      default:
        return <Dashboard onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col dark">
      <Header />
      
      <main className="flex-1 overflow-auto pb-20">
        {renderContent()}
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  );
}