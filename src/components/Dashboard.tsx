import {useState, useEffect} from 'react';
import {Plus, CheckCircle2, Circle, Clock, Flame, X, Check, Sparkles, Filter, ArrowUpDown, Sword, Activity, Zap, ShieldAlert, Timer, Wind} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import {Task, RPGStats, FocusSession, EmergencyState, RealityMirror, LieDetectorReport} from '../types';

interface DashboardProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  onOpenAI: () => void;
  appUsage: any[];
  rpgStats: RPGStats;
  onLogFocusSession: (session: FocusSession) => void;
  emergency: EmergencyState;
  onEndEmergency: () => void;
  realityMirrors: RealityMirror[];
  lieReports: LieDetectorReport[];
}

export default function Dashboard({tasks, onToggleTask, onAddTask, onOpenAI, appUsage, rpgStats, onLogFocusSession, emergency, onEndEmergency, realityMirrors, lieReports}: DashboardProps) {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('medium');
  const [newTaskCategory, setNewTaskCategory] = useState('Work');
  const [newTaskDueDate, setNewTaskDueDate] = useState<string>('');
  const [focusTime, setFocusTime] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<'work' | 'break'>('work');

  useEffect(() => {
    let interval: any;
    if (isTimerRunning && focusTime > 0) {
      interval = setInterval(() => {
        setFocusTime(prev => prev - 1);
      }, 1000);
    } else if (focusTime === 0) {
      setIsTimerRunning(false);
      if (timerMode === 'work') {
        onLogFocusSession({
          id: Math.random().toString(36).substr(2, 9),
          duration: 25,
          startTime: Date.now() - (25 * 60 * 1000),
          wasSuccessful: true,
          category: 'Deep Work'
        });
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, focusTime, timerMode, onLogFocusSession]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [activePriority, setActivePriority] = useState<'All' | Task['priority']>('All');
  const [activeStatus, setActiveStatus] = useState<'All' | 'Active' | 'Completed'>('All');
  const [sortBy, setSortBy] = useState<'createdAt' | 'dueDate' | 'priority'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Work', 'Personal', 'Shopping', 'Study'];

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    onAddTask({
      title: newTaskTitle,
      priority: newTaskPriority,
      category: newTaskCategory,
      dueDate: newTaskDueDate ? new Date(newTaskDueDate).getTime() : undefined
    });
    setNewTaskTitle('');
    setNewTaskDueDate('');
    setIsAddingTask(false);
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const usageStats = {
    total: '4h 12m',
    target: '3h 30m',
  };

  const priorityOrder = { high: 3, medium: 2, low: 1 };

  const filteredAndSortedTasks = tasks
    .filter(task => {
      if (activeCategory !== 'All' && task.category !== activeCategory) return false;
      if (activePriority !== 'All' && task.priority !== activePriority) return false;
      if (activeStatus === 'Active' && task.completed) return false;
      if (activeStatus === 'Completed' && !task.completed) return false;
      return true;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'createdAt') {
        comparison = a.createdAt - b.createdAt;
      } else if (sortBy === 'dueDate') {
        comparison = (a.dueDate || 0) - (b.dueDate || 0);
      } else if (sortBy === 'priority') {
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });

  return (
    <div className="p-6 pb-24" id="dashboard-view">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <motion.p 
            className="mono-label"
            initial={{opacity: 0, x: -10}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.8, ease: "circOut"}}
          >
            Welcome Back, Alex
          </motion.p>
          <motion.h1 
            className="text-3xl font-display font-bold text-white tracking-tight border-b-2 border-emerald-500 pb-2 inline-block"
            initial={{opacity: 0, x: -10}}
            animate={{opacity: 1, x: 0}}
            transition={{delay: 0.1, duration: 0.8, ease: "circOut"}}
          >
            Dashboard
          </motion.h1>
        </div>
        <motion.div 
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-display font-bold text-black text-xs"
          initial={{opacity: 0, scale: 0.8}}
          animate={{opacity: 1, scale: 1}}
          transition={{delay: 0.2, duration: 0.8}}
        >
          AD
        </motion.div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-6 mb-12">
        <motion.div 
          className="col-span-2 bento-card p-8 bg-[#0a0a0a] flex flex-col justify-between"
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: "circOut"}}
        >
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${isTimerRunning ? 'bg-emerald-500 animate-pulse' : 'bg-white/10'}`} />
              <span className="mono-label !text-zinc-600">Focus Mode / {timerMode}</span>
            </div>
            <button 
              onClick={() => {
                setFocusTime(timerMode === 'work' ? 5 * 60 : 25 * 60);
                setTimerMode(timerMode === 'work' ? 'break' : 'work');
              }}
              className="mono-label !text-emerald-500 hover:text-emerald-400 transition-colors"
            >
              Switch Mode
            </button>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-7xl font-display font-semibold text-white tracking-tight mb-8 leading-none">
              {Math.floor(focusTime / 60).toString().padStart(2, '0')}:
              {(focusTime % 60).toString().padStart(2, '0')}
            </span>
            
            <div className="flex gap-4 w-full">
              {!isTimerRunning ? (
                <button 
                  onClick={() => setIsTimerRunning(true)}
                  className="flex-1 py-4 bg-emerald-500 text-black font-display font-bold uppercase text-xs tracking-widest hover:bg-emerald-400 transition-all rounded-xl"
                >
                  Start Focus
                </button>
              ) : (
                <button 
                  onClick={() => setIsTimerRunning(false)}
                  className="flex-1 py-4 bg-white/5 text-white font-display font-bold uppercase text-xs tracking-widest hover:bg-rose-500/20 hover:text-rose-500 transition-all rounded-xl"
                >
                  Stop
                </button>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="col-span-1 bento-card p-8 flex flex-col justify-between h-56"
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.1, duration: 0.8, ease: "circOut"}}
        >
          <div>
            <h2 className="mono-label opacity-40 mb-2">Completion</h2>
            <p className="text-2xl font-display font-bold text-emerald-500">{completionRate}%</p>
          </div>
          <div className="text-5xl font-display font-semibold text-white tracking-tight leading-none">{completedCount}/{totalCount}</div>
        </motion.div>

        <motion.div 
          className="col-span-1 bento-card p-8 flex flex-col justify-between h-56"
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.2, duration: 0.8, ease: "circOut"}}
        >
          <div className="flex justify-between items-start">
            <h2 className="mono-label opacity-40">Streak</h2>
            <Flame className="text-orange-500" size={16} />
          </div>
          <div>
            <p className="text-5xl font-display font-semibold text-white tracking-tight leading-none">{5}</p>
            <p className="mono-label mt-2">Days</p>
          </div>
        </motion.div>

        {/* Reality Mirror Section */}
        {realityMirrors.length > 0 && (
          <motion.div 
            className="col-span-2 bento-card p-8 bg-[#0a0a0a]"
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.4}}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-emerald-500/10 flex items-center justify-center text-emerald-500 rounded-lg">
                <ShieldAlert size={16} />
              </div>
              <h3 className="text-lg font-display font-bold text-white tracking-tight">Weekly Reality Check</h3>
              <div className="ml-auto px-4 py-1 bg-white/5 text-[9px] font-medium text-zinc-400 uppercase tracking-widest rounded-full">Analysis</div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="p-6 bento-card bg-white/[0.02] rounded-xl">
                 <p className="mono-label !text-[9px] mb-2 opacity-40">Wasted time</p>
                 <p className="text-3xl font-display font-bold text-white">{realityMirrors[0].wastedHours}H</p>
              </div>
              <div className="p-6 bento-card bg-white/[0.02] rounded-xl">
                 <p className="mono-label !text-[9px] mb-2 opacity-40">Excuses</p>
                 <p className="text-3xl font-display font-bold text-rose-500">{realityMirrors[0].excusesCount}</p>
              </div>
              <div className="p-6 bento-card bg-white/[0.02] rounded-xl">
                 <p className="mono-label !text-[9px] mb-2 opacity-40">Goals</p>
                 <p className="text-3xl font-display font-bold text-emerald-500">{realityMirrors[0].completedGoals}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-5 bg-emerald-500/5 border-l-2 border-emerald-500 rounded-r-xl">
                <p className="mono-label !text-emerald-500 mb-2">The Verdict</p>
                <p className="text-sm text-zinc-300 font-medium leading-relaxed italic font-sans dark:text-zinc-200">"{realityMirrors[0].brutalVerdict}"</p>
              </div>

              <div>
                <p className="mono-label mb-3 opacity-50">Top Distractions</p>
                <div className="flex flex-wrap gap-2">
                  {realityMirrors[0].distractionSources.map(source => (
                    <span key={source} className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-medium text-zinc-400 tracking-wide rounded-md">#{source}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div 
          className="col-span-2 bento-card p-8 bg-[#0a0a0a] overflow-hidden relative"
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.5}}
        >
          <div className="absolute top-0 right-0 p-8 flex gap-2">
             {[...Array(5)].map((_, i) => (
               <motion.div 
                key={i}
                className="w-1.5 h-10 bg-red-500/20 rounded-full"
                animate={{ scaleY: [1, 2, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
               />
             ))}
          </div>

          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-10 bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 rounded-xl">
              <Activity size={20} />
            </div>
            <h3 className="text-lg font-display font-bold text-white tracking-tight">Stress Detection</h3>
            <span className="ml-auto mono-label !text-zinc-600">Active Scan</span>
          </div>

          {lieReports.length > 0 ? (
            <div className="space-y-6">
              <div className="p-5 bg-white/[0.01] border border-white/5 rounded-xl">
                <p className="mono-label mb-2 opacity-50">Statement</p>
                <p className="text-sm text-white font-medium leading-relaxed italic">"{lieReports[0].statement}"</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-white/[0.01] border border-white/5 text-center rounded-xl">
                  <p className="mono-label mb-2">Self Stress</p>
                  <p className={`text-2xl font-display font-bold ${lieReports[0].stressLevel > 70 ? 'text-red-500' : 'text-emerald-500'}`}>{lieReports[0].stressLevel}%</p>
                </div>
                <div className="p-5 bg-white/[0.01] border border-white/5 text-center rounded-xl">
                  <p className="mono-label mb-2">Deviation Prob.</p>
                  <p className="text-2xl font-display font-bold text-white">{lieReports[0].probabilityOfDeception}%</p>
                </div>
              </div>

              <div className="p-5 bg-rose-500/5 border-l-2 border-rose-500 rounded-r-xl">
                <p className="mono-label !text-rose-500 mb-2">Analysis</p>
                <p className="text-sm text-zinc-300 font-medium leading-relaxed italic">"{lieReports[0].coachVerdict}"</p>
              </div>
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-center border border-dashed border-white/5 rounded-xl">
              <p className="mono-label !normal-case opacity-40 mb-6 italic">Waiting for biometric voice data...</p>
              <button 
                onClick={onOpenAI}
                className="px-8 py-3 bg-white text-black font-display font-bold text-[10px] uppercase tracking-widest hover:bg-zinc-200 transition-all rounded-full"
              >
                Analyze Sincerity
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <motion.div 
        className="bento-card p-8 mb-12"
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.35, duration: 0.8, ease: "circOut"}}
      >
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-lg font-display font-bold text-white tracking-tight">Digital Usage</h2>
            <p className="mono-label mt-1 !text-zinc-600">Limit: {usageStats.target}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-display font-bold text-white tracking-tight">{usageStats.total}</p>
          </div>
        </div>

        <div className="space-y-6">
          {appUsage.map((app, i) => (
            <div key={app.name} className={`space-y-3 ${app.isLocked ? 'opacity-30' : ''}`}>
              <div className="flex justify-between items-center text-[11px] font-medium">
                <span className="text-zinc-400">{app.name}</span>
                <span className="text-white">{app.time}</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                   className={`h-full ${app.color}`}
                   initial={{ width: 0 }}
                   animate={{ width: i === 0 ? '60%' : i === 1 ? '30%' : '15%' }}
                   transition={{ delay: 0.5 + (i * 0.1), duration: 2, ease: "circOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Control Strip */}
      <div className="flex gap-3 items-center mb-10 overflow-x-auto no-scrollbar">
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-white text-black' : 'bg-white/5 text-zinc-500 hover:bg-white/10'}`}
              initial={{opacity: 0, scale: 0.8}}
              animate={{opacity: 1, scale: 1}}
              transition={{delay: 0.4 + (i * 0.05), duration: 0.6}}
            >
              {cat}
            </motion.button>
          ))}
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 ml-auto rounded-full border transition-all ${showFilters ? 'bg-emerald-500 text-black border-emerald-500' : 'bg-white/5 text-zinc-500 border-white/10'}`}
          >
            <Filter size={18} />
          </button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-10 border border-white/10 bg-black p-6"
          >
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="mono-label mb-4 opacity-50">Task Priority</p>
                <div className="flex flex-wrap gap-2">
                  {['All', 'low', 'medium', 'high'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setActivePriority(p as any)}
                      className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all rounded-lg ${activePriority === p ? 'bg-white text-black' : 'bg-white/5 text-zinc-500 hover:bg-white/10'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mono-label mb-4 opacity-50">Status</p>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Active', 'Completed'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setActiveStatus(s as any)}
                      className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all rounded-lg ${activeStatus === s ? 'bg-white text-black' : 'bg-white/5 text-zinc-500 hover:bg-white/10'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-12">
                <div>
                  <p className="mono-label mb-4 opacity-50">Sort By</p>
                  <div className="flex gap-2">
                    {(['createdAt', 'dueDate', 'priority'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSortBy(s)}
                        className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all rounded-lg ${sortBy === s ? 'bg-white text-black' : 'bg-white/5 text-zinc-500 hover:bg-white/10'}`}
                      >
                        {s === 'createdAt' ? 'Date' : s === 'dueDate' ? 'Due' : 'Priority'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mono-label mb-4 opacity-50">Order</p>
                  <button
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className="flex items-center gap-2 px-4 py-1.5 bg-white/5 text-white text-[10px] font-bold uppercase tracking-widest border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ArrowUpDown size={12} />
                    {sortOrder === 'asc' ? 'ASC' : 'DESC'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Registry / Task List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-bold text-white tracking-tight">Task Registry</h2>
          <button onClick={() => setIsAddingTask(true)} className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 hover:text-emerald-400">Add Entry</button>
        </div>
        
        {filteredAndSortedTasks.length > 0 ? filteredAndSortedTasks.map((task, i) => (
          <motion.div
            key={task.id}
            className={`group flex items-center gap-6 p-6 bento-card cursor-pointer transition-all ${task.completed ? 'opacity-40' : 'hover:bg-white/[0.03]'}`}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.1 + (i * 0.05), duration: 0.6, ease: "circOut"}}
            onClick={() => onToggleTask(task.id)}
          >
            <div className={`w-3.5 h-3.5 rounded-full border-2 transition-colors ${task.completed ? 'bg-white border-white' : 'border-white/20 group-hover:border-emerald-500'}`} />
            
            <div className="flex-1">
              <p className={`text-sm font-semibold tracking-tight ${task.completed ? 'text-zinc-600 line-through' : 'text-white'}`}>{task.title}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="mono-label !text-[8px] opacity-40">
                  {task.category}
                </span>
                {task.dueDate && (
                  <span className="mono-label !text-[8px] !text-emerald-500/40">
                    {new Date(task.dueDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'}).toUpperCase()}
                  </span>
                )}
              </div>
            </div>
            
            <div className={`w-1.5 h-1.5 rounded-full ${task.priority === 'high' ? 'bg-rose-500' : task.priority === 'medium' ? 'bg-blue-500' : 'bg-zinc-800'}`} />
          </motion.div>
        )) : (
          <div className="py-24 text-center bento-card border-dashed opacity-40">
            <p className="mono-label">No tasks found</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isAddingTask && (
          <motion.div 
            className="fixed inset-0 z-[60] bg-black p-8 flex flex-col"
            initial={{opacity: 0, y: 50}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 50}}
          >
            <div className="flex items-center justify-between mb-16">
               <button onClick={() => setIsAddingTask(false)} className="p-3 border border-white/10 text-white hover:bg-white/5 rounded-full">
                 <X size={20} />
               </button>
               <h2 className="label-simple !text-white">Create New Task</h2>
               <button onClick={handleAddTask} className="px-6 py-3 bg-emerald-500 text-black font-display font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-emerald-400 transition-colors">
                 Save Task
               </button>
             </div>

             <input 
              type="text"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="bg-transparent text-3xl font-display font-bold text-white mb-16 focus:outline-none placeholder:text-zinc-900"
              autoFocus
             />

             <div className="space-y-12 overflow-y-auto no-scrollbar pb-12">
               <div>
                 <p className="label-simple mb-6">Priority Level</p>
                 <div className="flex gap-3">
                   {(['low', 'medium', 'high'] as const).map(p => (
                     <button
                      key={p}
                      onClick={() => setNewTaskPriority(p)}
                      className={`px-8 py-3 text-[11px] font-bold uppercase tracking-widest border transition-all rounded-xl ${newTaskPriority === p ? 'bg-white text-black border-white' : 'border-white/10 text-zinc-500 hover:bg-white/5'}`}
                     >
                       {p}
                     </button>
                   ))}
                 </div>
               </div>

               <div>
                 <p className="label-simple mb-6">Category</p>
                 <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                   {categories.filter(c => c !== 'All').map(c => (
                     <button
                      key={c}
                      onClick={() => setNewTaskCategory(c)}
                      className={`px-8 py-3 text-[11px] font-bold uppercase tracking-widest border whitespace-nowrap transition-all rounded-xl ${newTaskCategory === c ? 'bg-white text-black border-white' : 'border-white/10 text-zinc-500 hover:bg-white/5'}`}
                     >
                       {c}
                     </button>
                   ))}
                 </div>
               </div>

               <div>
                <p className="label-simple mb-6">Due Date</p>
                <input 
                  type="date"
                  value={newTaskDueDate}
                  onChange={(e) => setNewTaskDueDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl text-sm font-medium text-white focus:outline-none focus:border-emerald-500/50 transition-all [color-scheme:dark]"
                />
              </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Action Cable */}
      <motion.button 
        onClick={() => setIsAddingTask(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-500 text-black shadow-2xl shadow-emerald-500/20 flex items-center justify-center active:scale-90 transition-transform z-40 border border-emerald-400/50"
        whileHover={{scale: 1.05}}
        whileTap={{scale: 0.95}}
        id="add-task-fab"
      >
        <Plus size={28} strokeWidth={3} />
      </motion.button>

      {/* Emergency Recovery UI */}
      <AnimatePresence>
        {emergency.isActive && (
          <motion.div 
            className="fixed inset-0 z-[110] bg-[#000] flex flex-col items-center justify-center p-8"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.1)_0%,transparent_70%)] opacity-50" />
            
            <motion.div 
              className="relative z-10 flex flex-col items-center text-center max-w-sm"
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: 0.2}}
            >
              <div className="w-20 h-20 bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 mb-10 animate-pulse">
                <ShieldAlert size={40} />
              </div>
              
              <h1 className="text-3xl font-display font-bold text-white tracking-tight mb-4">REST TIME</h1>
              <p className="label-simple mt-2 !text-rose-500/60 mb-12">Focus session completed. Take a breath.</p>
              
              <div className="relative mb-20">
                 <svg className="w-64 h-64 -rotate-90">
                    <circle 
                      cx="128" cy="128" r="110" 
                      fill="none" 
                      stroke="rgba(255,255,255,0.02)" 
                      strokeWidth="4" 
                    />
                    <motion.circle 
                      cx="128" cy="128" r="110" 
                      fill="none" 
                      stroke="#f43f5e" 
                      strokeWidth="4" 
                      strokeDasharray="691"
                      animate={{ strokeDashoffset: 691 - (691 * (emergency.timeLeft / 300)) }}
                      transition={{ duration: 1, ease: "linear" }}
                      strokeLinecap="round"
                    />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-7xl font-display font-bold text-white tracking-tight">
                      {Math.floor(emergency.timeLeft / 60)}:{Math.floor(emergency.timeLeft % 60).toString().padStart(2, '0')}
                    </span>
                    <span className="label-simple !text-zinc-600 mt-2">Remaining</span>
                 </div>
              </div>

              <div className="space-y-6 w-full text-center">
                <p className="text-sm text-zinc-400 font-medium leading-relaxed italic">"A clear mind is the most effective tool."</p>
                <p className="text-sm text-zinc-500 font-medium leading-relaxed italic">"Rest is not a lack of productivity, it's a recalibration."</p>
              </div>

              <div className="mt-20 flex flex-col gap-4 w-full">
                <button 
                  onClick={onEndEmergency}
                  className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-zinc-400 font-bold text-[11px] uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all"
                >
                  End Session
                </button>
                <button 
                  className="w-full py-5 bg-rose-500 text-black font-display font-bold text-[11px] uppercase tracking-widest shadow-xl shadow-rose-500/10 active:scale-95 transition-all rounded-xl"
                >
                  Confirm Status
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
