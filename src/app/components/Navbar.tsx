import { Bot, Activity } from 'lucide-react';
import { LLMModel } from '@/app/data/models';

interface NavbarProps {
  models: LLMModel[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: 'models', label: 'Models' },
  { id: 'sessions', label: 'Agentic Sessions' },
  { id: 'tasks', label: 'Tasks' },
];

export function Navbar({ models, activeTab, onTabChange }: NavbarProps) {
  const onlineCount = models.filter((m) => m.status === 'online').length;

  return (
    <header className="border-b bg-background sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg tracking-tight">LLM Admin Panel</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="w-4 h-4" />
            <span>
              <span className="font-semibold text-foreground">{onlineCount}</span> / {models.length} models online
            </span>
            <span className={`w-2 h-2 rounded-full ml-1 ${onlineCount > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
        </div>
        <nav className="flex gap-1 -mb-px">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
