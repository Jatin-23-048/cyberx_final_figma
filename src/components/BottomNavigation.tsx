import { Home, AlertTriangle, BookOpen, Users, Flag, User } from "lucide-react";
import { cn } from "./ui/utils";

type TabType = 'dashboard' | 'alerts' | 'education' | 'community' | 'report' | 'profile';

interface BottomNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'dashboard' as TabType, icon: Home, label: 'Home' },
    { id: 'alerts' as TabType, icon: AlertTriangle, label: 'Alerts' },
    { id: 'education' as TabType, icon: BookOpen, label: 'Learn' },
    { id: 'community' as TabType, icon: Users, label: 'Community' },
    { id: 'report' as TabType, icon: Flag, label: 'Report' },
    { id: 'profile' as TabType, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2">
      <div className="flex justify-around">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={cn(
              "flex flex-col items-center p-2 rounded-lg transition-colors",
              activeTab === id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
          >
            <Icon className="h-5 w-5 mb-1" />
            <span className="text-xs">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}