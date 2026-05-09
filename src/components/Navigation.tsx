import {LayoutDashboard, ClipboardList, Settings as SettingsIcon, Calendar as CalendarIcon, Sword, Mic} from 'lucide-react';
import {motion} from 'motion/react';
import {View} from '../types';

interface NavigationProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

export default function Navigation({activeView, onViewChange}: NavigationProps) {
  const tabs = [
    {id: 'dashboard', label: 'Dash', icon: LayoutDashboard},
    {id: 'challenge', label: 'Quest', icon: Sword},
    {id: 'podcast', label: 'Listen', icon: Mic},
    {id: 'notes', label: 'Notes', icon: ClipboardList},
    {id: 'calendar', label: 'Plan', icon: CalendarIcon},
    {id: 'settings', label: 'Settings', icon: SettingsIcon},
  ] as const;

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50 bg-black backdrop-blur-xl border-t border-white/5 safe-bottom"
      id="main-nav"
    >
      <div className="flex justify-around items-center h-20 max-w-lg mx-auto px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeView === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onViewChange(tab.id as View)}
              className="relative flex flex-col items-center justify-center w-full h-full transition-all group"
              id={`nav-tab-${tab.id}`}
            >
              <div className={`relative p-2.5 rounded-full transition-all ${isActive ? 'text-white' : 'text-zinc-600 hover:text-white'}`}>
                <Icon size={20} strokeWidth={2} />
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    transition={{type: 'spring', bounce: 0.2, duration: 0.6}}
                  />
                )}
              </div>
              <span className={`text-[9px] font-bold tracking-widest uppercase mt-1 transition-colors ${isActive ? 'text-white' : 'text-zinc-700'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
