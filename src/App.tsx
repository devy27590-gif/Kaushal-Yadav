/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {View, Task, Note, CalendarEvent, FocusSession, RPGStats, EmergencyState, RealityMirror, LieDetectorReport} from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Notes from './components/Notes';
import Settings from './components/Settings';
import Calendar from './components/Calendar';
import ChallengeMode from './components/ChallengeMode';
import Podcast from './components/Podcast';
import AIChatModal from './components/AIChatModal';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [focusSessions, setFocusSessions] = useState<FocusSession[]>([]);
  const [lieReports, setLieReports] = useState<LieDetectorReport[]>([]);
  const [realityMirrors, setRealityMirrors] = useState<RealityMirror[]>([
    {
      id: '1',
      weekEnding: Date.now() - (7 * 24 * 60 * 60 * 1000),
      wastedHours: 24,
      completedGoals: 12,
      excusesCount: 8,
      distractionSources: ['Social Media', 'Overthinking', 'Passive Entertainment'],
      brutalVerdict: "Your level of excuse-making is surpassing your actual output. You are grinding for nothing."
    }
  ]);
  const [emergency, setEmergency] = useState<EmergencyState>({ isActive: false, timeLeft: 0 });

  useEffect(() => {
    let timer: any;
    if (emergency.isActive && emergency.timeLeft > 0) {
      timer = setInterval(() => {
        setEmergency(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
      }, 1000);
    } else if (emergency.timeLeft === 0 && emergency.isActive) {
      setEmergency({ isActive: false, timeLeft: 0 });
    }
    return () => clearInterval(timer);
  }, [emergency]);

  const triggerEmergency = () => {
    setEmergency({ isActive: true, timeLeft: 300 }); // 5 minutes
    setActiveView('dashboard');
  };

  const [rpgStats, setRpgStats] = useState<RPGStats>({
    level: 1,
    xp: 0,
    maxXp: 100,
    hp: 80,
    maxHp: 100,
    rank: 'E',
    playerName: 'Kaushal',
    dailyQuests: [
      { id: '1', title: 'Complete 3 High Priority Tasks', completed: false, xpReward: 40, hpReward: 10 },
      { id: '2', title: 'Maintain Focus for 2 Hours', completed: false, xpReward: 30, hpReward: 5 },
      { id: '3', title: 'Schedule Your Next Deep Work', completed: false, xpReward: 20, hpReward: 5 },
    ]
  });
  
  const [tasks, setTasks] = useState<Task[]>([
    {id: '1', title: 'Complete high-fidelity wireframes', completed: false, priority: 'high', category: 'Work', createdAt: Date.now()},
    {id: '2', title: 'Pick up groceries', completed: true, priority: 'medium', category: 'Personal', createdAt: Date.now()},
    {id: '3', title: 'Read Chapter 4 of Design Systems', completed: false, priority: 'low', category: 'Study', createdAt: Date.now()},
  ]);

  const [notes, setNotes] = useState<Note[]>([
    {id: '1', title: 'Ideas for next project', content: 'Focus on minimal aesthetics and gesture-based navigation...', color: 'bg-yellow-400/5 border-yellow-400/20 text-yellow-400', updatedAt: Date.now()},
    {id: '2', title: 'Weekly Groceries', content: '- Milk\n- Eggs\n- Sourdough\n- Avocado', color: 'bg-blue-500/5 border-blue-500/20 text-blue-400', updatedAt: Date.now()},
    {id: '3', title: 'Meeting Notes', content: 'Discuss the new branding guidelines with the marketing team.', color: 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400', updatedAt: Date.now()},
    {id: '4', title: 'Gift Ideas', content: 'Camera lens for Sarah, Kindle for Dad.', color: 'bg-purple-500/5 border-purple-500/20 text-purple-400', updatedAt: Date.now()},
  ]);

  const [events, setEvents] = useState<CalendarEvent[]>([
    {id: '1', title: 'Product Review Meeting', startTime: '09:00 AM', duration: '1h 30m', category: 'Work', color: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400'},
    {id: '2', title: 'Lunch with Design Team', startTime: '12:30 PM', duration: '1h', category: 'Social', color: 'border-blue-500/30 bg-blue-500/5 text-blue-400'},
    {id: '3', title: 'Deep Work Session', startTime: '02:00 PM', duration: '3h', category: 'Focus', color: 'border-purple-500/30 bg-purple-500/5 text-purple-400'},
    {id: '4', title: 'Gym Session', startTime: '06:00 PM', duration: '1h', category: 'Fitness', color: 'border-rose-500/30 bg-rose-500/5 text-rose-400'},
  ]);

  const [usage, setUsage] = useState([
    { name: 'Instagram', time: '1h 20m', color: 'bg-rose-500', isLocked: false },
    { name: 'TaskFlow', time: '45m', color: 'bg-emerald-500', isLocked: false },
    { name: 'Safari', time: '30m', color: 'bg-blue-500', isLocked: false }
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? {...t, completed: !t.completed} : t));
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      completed: false,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const addNote = (note: Omit<Note, 'id' | 'updatedAt'>) => {
    const newNote: Note = {
      ...note,
      id: Math.random().toString(36).substr(2, 9),
      updatedAt: Date.now()
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? {...n, ...updates, updatedAt: Date.now()} : n));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const addEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
       ...event,
       id: Math.random().toString(36).substr(2, 9),
    };
    setEvents(prev => [...prev, newEvent]);
  };

  const lockApp = (name: string) => {
    setUsage(prev => prev.map(a => a.name.toLowerCase() === name.toLowerCase() ? {...a, isLocked: true} : a));
  };

  const completeQuest = (id: string) => {
    setRpgStats(prev => {
      const quest = prev.dailyQuests.find(q => q.id === id);
      if (!quest || quest.completed) return prev;

      let newXp = prev.xp + quest.xpReward;
      let newLevel = prev.level;
      let newMaxXp = prev.maxXp;
      let newRank = prev.rank;

      // Level up logic
      while (newXp >= newMaxXp) {
        newXp -= newMaxXp;
        newLevel += 1;
        newMaxXp = Math.floor(newMaxXp * 1.2);
        
        // Rank up logic
        if (newLevel >= 50) newRank = 'S';
        else if (newLevel >= 40) newRank = 'A';
        else if (newLevel >= 30) newRank = 'B';
        else if (newLevel >= 20) newRank = 'C';
        else if (newLevel >= 10) newRank = 'D';
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        maxXp: newMaxXp,
        rank: newRank,
        hp: Math.min(prev.maxHp, prev.hp + quest.hpReward),
        dailyQuests: prev.dailyQuests.map(q => q.id === id ? { ...q, completed: true } : q)
      };
    });
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto bg-[#0a0a0a] relative overflow-x-hidden border-x border-[#262626]">
      <AnimatePresence mode="wait">
        <motion.main
          key={activeView}
          initial={{opacity: 0, scale: 0.98, filter: 'blur(10px)'}}
          animate={{opacity: 1, scale: 1, filter: 'blur(0px)'}}
          exit={{opacity: 0, scale: 1.02, filter: 'blur(10px)'}}
          transition={{duration: 0.4, ease: [0.32, 0.72, 0, 1]}}
          className="min-h-screen"
        >
          {activeView === 'dashboard' && (
            <Dashboard 
              tasks={tasks} 
              onToggleTask={toggleTask} 
              onAddTask={addTask} 
              onOpenAI={() => setIsAIModalOpen(true)}
              appUsage={usage}
              rpgStats={rpgStats}
              onLogFocusSession={(session) => setFocusSessions(prev => [...prev, session])}
              emergency={emergency}
              onEndEmergency={() => setEmergency({ isActive: false, timeLeft: 0 })}
              realityMirrors={realityMirrors}
              lieReports={lieReports}
            />
          )}
          {activeView === 'notes' && (
            <Notes 
              notes={notes} 
              onAddNote={addNote} 
              onUpdateNote={updateNote} 
              onDeleteNote={deleteNote} 
            />
          )}
          {activeView === 'calendar' && (
            <Calendar 
              events={events}
            />
          )}
          {activeView === 'challenge' && (
            <ChallengeMode 
              stats={rpgStats} 
              onCompleteQuest={completeQuest} 
            />
          )}
          {activeView === 'podcast' && <Podcast />}
          {activeView === 'settings' && <Settings />}
        </motion.main>
      </AnimatePresence>

      <AIChatModal 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)}
        data={{
          tasks,
          notes,
          events,
          activeView,
          rpgStats,
          focusSessions,
          realityMirrors,
          lieReports
        }}
        actions={{
          createTask: addTask,
          createNote: addNote,
          createEvent: addEvent,
          lockApp: lockApp,
          deleteTask: (id) => setTasks(prev => prev.filter(t => t.id !== id)),
          deleteNote: deleteNote,
          switchView: setActiveView,
          toggleTask: toggleTask,
          completeQuest: completeQuest,
          triggerEmergency: triggerEmergency,
          createLieReport: (report) => setLieReports(prev => [report, ...prev])
        }}
      />

      {/* Floating AI Button */}
      <motion.button
        onClick={() => setIsAIModalOpen(true)}
        className="fixed top-8 right-8 z-[90] w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-black shadow-2xl shadow-emerald-500/40 border border-white/20 active:scale-90 transition-transform"
        whileHover={{ scale: 1.1 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
      >
        <Sparkles size={20} strokeWidth={3} />
        <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center border-2 border-emerald-500">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </motion.button>

      <Navigation 
        activeView={activeView} 
        onViewChange={setActiveView} 
      />

      {/* Modern Background Accents */}
      <div className="fixed -top-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="fixed bottom-0 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
    </div>
  );
}
