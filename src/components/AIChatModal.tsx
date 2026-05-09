import {useState, useEffect, useRef} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {X, Send, Sparkles, Loader2} from 'lucide-react';
import {GoogleGenAI, Type, FunctionDeclaration} from "@google/genai";
import {View, Task, Note, CalendarEvent, RPGStats, FocusSession, RealityMirror, LieDetectorReport} from '../types';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    tasks: Task[];
    notes: Note[];
    events: CalendarEvent[];
    activeView: View;
    rpgStats: RPGStats;
    focusSessions: FocusSession[];
    realityMirrors: RealityMirror[];
    lieReports: LieDetectorReport[];
  };
  actions: {
    createTask: (task: any) => void;
    createNote: (note: any) => void;
    createEvent: (event: any) => void;
    lockApp: (name: string) => void;
    deleteTask: (id: string) => void;
    deleteNote: (id: string) => void;
    switchView: (view: View) => void;
    toggleTask: (id: string) => void;
    completeQuest: (id: string) => void;
    triggerEmergency: () => void;
    createLieReport: (report: any) => void;
  };
}

const switchViewSpec: FunctionDeclaration = {
  name: "switch_view",
  description: "Changes the current screen/view of the application.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      view: { type: Type.STRING, enum: ["dashboard", "notes", "calendar", "posts", "settings"], description: "The view to switch to" }
    },
    required: ["view"]
  }
};

const deleteTaskSpec: FunctionDeclaration = {
  name: "delete_task",
  description: "Deletes a specific task from the list.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      taskId: { type: Type.STRING, description: "The ID of the task to delete" }
    },
    required: ["taskId"]
  }
};

const deleteNoteSpec: FunctionDeclaration = {
  name: "delete_note",
  description: "Removes a note permanently.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      noteId: { type: Type.STRING, description: "The ID of the note to delete" }
    },
    required: ["noteId"]
  }
};

const toggleTaskSpec: FunctionDeclaration = {
  name: "toggle_task",
  description: "Marks a task as completed or incomplete (toggles status).",
  parameters: {
    type: Type.OBJECT,
    properties: {
      taskId: { type: Type.STRING, description: "The ID of the task to toggle" }
    },
    required: ["taskId"]
  }
};

const completeQuestSpec: FunctionDeclaration = {
  name: "complete_quest",
  description: "Marks a daily challenge/quest as completed to earn XP and HP.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      questId: { type: Type.STRING, description: "The ID of the quest to complete" }
    },
    required: ["questId"]
  }
};

const createRealityMirrorSpec: FunctionDeclaration = {
  name: "create_reality_mirror",
  description: "Generates a 'Reality Mirror' audit for the week, documenting wasted hours, excuses, and a brutal verdict.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      wastedHours: { type: Type.NUMBER },
      completedGoals: { type: Type.NUMBER },
      excusesCount: { type: Type.NUMBER },
      distractionSources: { type: Type.ARRAY, items: { type: Type.STRING } },
      brutalVerdict: { type: Type.STRING, description: "A high-impact, direct assessment of the user's failures or progress." }
    },
    required: ["wastedHours", "completedGoals", "excusesCount", "distractionSources", "brutalVerdict"]
  }
};

const analyzeVoiceLiesSpec: FunctionDeclaration = {
  name: "analyze_voice_lies",
  description: "Simulates advanced voice stress analysis on a user's statement. Detects probability of deception and micro-stressors.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      statement: { type: Type.STRING, description: "The statement to analyze." },
      stressLevel: { type: Type.NUMBER, description: "Calculated stress level based on voice patterns (0-100)." },
      probabilityOfDeception: { type: Type.NUMBER, description: "Probability that the user is lying or making excuses (0-100)." },
      coachVerdict: { type: Type.STRING, description: "A strict behavioral coach verdict on the statement." }
    },
    required: ["statement", "stressLevel", "probabilityOfDeception", "coachVerdict"]
  }
};

const triggerEmergencyRecoverySpec: FunctionDeclaration = {
  name: "trigger_emergency_recovery",
  description: "Activates the 5-minute emergency recovery protocol when the user is overwhelmed or showing signs of system collapse.",
  parameters: {
    type: Type.OBJECT,
    properties: {},
    required: []
  }
};

const lockAppSpec: FunctionDeclaration = {
  name: "lock_app",
  description: "Locks or limits a specific app from being used to improve focus.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      appName: { type: Type.STRING, description: "The name of the app to lock (e.g., 'Instagram', 'Safari')" }
    },
    required: ["appName"]
  }
};

const createEventSpec: FunctionDeclaration = {
  name: "create_calendar_event",
  description: "Adds an event to the user's calendar.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Event name" },
      startTime: { type: Type.STRING, description: "Start time (e.g., '10:00 AM')" },
      duration: { type: Type.STRING, description: "Duration (e.g., '1h')" },
      category: { type: Type.STRING, description: "Category" }
    },
    required: ["title", "startTime"]
  }
};

const createTaskSpec: FunctionDeclaration = {
  name: "create_task",
  description: "Creates a new task in the user's to-do list.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "The title of the task" },
      priority: { type: Type.STRING, enum: ["low", "medium", "high"], description: "Priority level" },
      category: { type: Type.STRING, description: "Category like Work, Personal, etc." },
      dueDate: { type: Type.STRING, description: "Due date in ISO format or descriptive string like '2024-05-10'" }
    },
    required: ["title"]
  }
};

const createNoteSpec: FunctionDeclaration = {
  name: "create_note",
  description: "Creates a new note for the user.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Note title" },
      content: { type: Type.STRING, description: "Note content" }
    },
    required: ["title", "content"]
  }
};

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function AIChatModal({isOpen, onClose, actions, data}: AIChatModalProps) {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    {role: 'assistant', content: 'Flow Mind active. I can manage your tasks, switch views, or help you focus. What is the plan?'}
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, {role: 'user', content: userMessage}]);
    setIsLoading(true);

    try {
      const stateContext = `
        CURRENT APP STATE:
        - Active View: ${data.activeView}
        - Tasks: ${JSON.stringify(data.tasks.map(t => ({id: t.id, title: t.title, completed: t.completed, priority: t.priority, category: t.category, skipped: !!t.skippedAt})))}
        - Journal/Notes/Mood: ${JSON.stringify(data.notes.map(n => ({id: n.id, title: n.title, content: n.content, mood: n.mood, timestamp: n.updatedAt})))}
        - Focus Sessions: ${JSON.stringify(data.focusSessions)}
        - Hunter Stats: Level ${data.rpgStats.level}, Rank ${data.rpgStats.rank}, HP ${data.rpgStats.hp}/${data.rpgStats.maxHp}
        - Reality Mirrors: ${JSON.stringify(data.realityMirrors)}
        - Voice Lie Reports: ${JSON.stringify(data.lieReports)}
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, {role: 'user', content: userMessage}].map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{text: m.content}]
        })),
        config: {
          systemInstruction: `You are the Flow Mind Behavioral Pattern Analyzer. Your job is to detect hidden self-destructive patterns before the user fails their goals.

Analyze:
- user mood (from journal entries)
- skipped tasks
- sleep consistency (if mentioned in notes)
- emotional words
- procrastination signs
- negative self-talk
- focus duration (from focus sessions)
- daily routine consistency

Then generate:
1. Current Mental State
2. Hidden Problem Causing Failure
3. Predicted Outcome If User Continues
4. Brutally Honest Feedback
5. Emergency Recovery Plan
6. One Small Action User Must Do Immediately
7. Motivation Score / 100
8. Discipline Score / 100
9. Burnout Risk
10. Confidence Pattern

Rules:
- Do not sugarcoat. Be direct, logical, and act like a strict coach.
- Detect excuses and emotional avoidance.
- Focus on actionable solutions.
- Prioritize execution over motivation.
- Use tools to adjust the environment (lock apps, switch views) to help the user recover.
          
${stateContext}`,
          tools: [{ functionDeclarations: [
            createTaskSpec, 
            createNoteSpec, 
            createEventSpec, 
            lockAppSpec, 
            deleteTaskSpec, 
            deleteNoteSpec, 
            switchViewSpec, 
            toggleTaskSpec,
            completeQuestSpec,
            triggerEmergencyRecoverySpec,
            createRealityMirrorSpec,
            analyzeVoiceLiesSpec
          ] }]
        }
      });

      const functionCalls = response.functionCalls;
      if (functionCalls) {
        for (const call of functionCalls) {
          if (call.name === 'create_task') {
            actions.createTask({
              title: call.args.title,
              priority: (call.args.priority as any) || 'medium',
              category: (call.args.category as string) || 'Work',
              dueDate: call.args.dueDate ? new Date(call.args.dueDate as string).getTime() : undefined
            });
            setMessages(prev => [...prev, {role: 'assistant', content: `Done! I've added the task "${call.args.title}" to your list.`}]);
          } else if (call.name === 'create_note') {
             const colors = [
                'bg-yellow-400/5 border-yellow-400/20 text-yellow-400',
                'bg-blue-500/5 border-blue-500/20 text-blue-400',
                'bg-emerald-500/5 border-emerald-500/20 text-emerald-400',
                'bg-purple-500/5 border-purple-500/20 text-purple-400'
              ];
            actions.createNote({
              title: call.args.title,
              content: call.args.content,
              color: colors[Math.floor(Math.random() * colors.length)]
            });
            setMessages(prev => [...prev, {role: 'assistant', content: `Created a new note: "${call.args.title}" for you.`}]);
          } else if (call.name === 'create_calendar_event') {
             const colors = [
                'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
                'border-blue-500/30 bg-blue-500/5 text-blue-400',
                'border-purple-500/30 bg-purple-500/5 text-purple-400',
                'border-rose-500/30 bg-rose-500/5 text-rose-400'
              ];
            actions.createEvent({
              title: call.args.title,
              startTime: call.args.startTime,
              duration: call.args.duration || '1h',
              category: call.args.category || 'Work',
              color: colors[Math.floor(Math.random() * colors.length)]
            });
            setMessages(prev => [...prev, {role: 'assistant', content: `Event scheduled: "${call.args.title}" at ${call.args.startTime}.`}]);
          } else if (call.name === 'lock_app') {
            const appName = call.args.appName as string;
            actions.lockApp(appName);
            setMessages(prev => [...prev, {role: 'assistant', content: `Focus Mode enabled. I've locked ${appName} for you. Access is now limited.`}]);
          } else if (call.name === 'switch_view') {
            actions.switchView(call.args.view as View);
            setMessages(prev => [...prev, {role: 'assistant', content: `Switching you to the ${call.args.view} view.`}]);
          } else if (call.name === 'delete_task') {
            actions.deleteTask(call.args.taskId as string);
            setMessages(prev => [...prev, {role: 'assistant', content: `Task removed from your list.`}]);
          } else if (call.name === 'delete_note') {
            actions.deleteNote(call.args.noteId as string);
            setMessages(prev => [...prev, {role: 'assistant', content: `Note deleted successfully.`}]);
          } else if (call.name === 'toggle_task') {
            actions.toggleTask(call.args.taskId as string);
            setMessages(prev => [...prev, {role: 'assistant', content: `Task status updated.`}]);
          } else if (call.name === 'complete_quest') {
            actions.completeQuest(call.args.questId as string);
            setMessages(prev => [...prev, {role: 'assistant', content: `Quest completed! Power level rising.`}]);
          } else if (call.name === 'trigger_emergency_recovery') {
            actions.triggerEmergency();
            setMessages(prev => [...prev, {role: 'assistant', content: `SYSTEM COLLAPSE DETECTED. ACTIVATING RECOVERY PROTOCOL. 5-MINUTE RESET INITIATED.`}]);
          } else if (call.name === 'create_reality_mirror') {
             // We can handle the action here or pass it to parent
             setMessages(prev => [...prev, {role: 'assistant', content: `REALITY MIRROR GENERATED. Look at the dashboard to face your truth.`}]);
          } else if (call.name === 'analyze_voice_lies') {
            actions.createLieReport({
              id: Math.random().toString(36).substr(2, 9),
              timestamp: Date.now(),
              ...call.args
            });
            setMessages(prev => [...prev, {role: 'assistant', content: `VOICE ANALYSIS COMPLETE. Deception probability: ${call.args.probabilityOfDeception}%. Verdict: ${call.args.coachVerdict}`}]);
          }
        }
      } else {
        setMessages(prev => [...prev, {role: 'assistant', content: response.text || "I'm not sure how to help with that. Try asking me to create a task or note!"}]);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {role: 'assistant', content: "Sorry, I ran into a bit of trouble processing that request. Please try again."}]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="absolute inset-0 z-[100] flex flex-col bg-[#0a0a0a]/95 backdrop-blur-xl"
          initial={{opacity: 0, scale: 1.1, filter: 'blur(20px)'}}
          animate={{opacity: 1, scale: 1, filter: 'blur(0px)'}}
          exit={{opacity: 0, scale: 1.1, filter: 'blur(20px)'}}
          transition={{duration: 0.5, ease: [0.32, 0.72, 0, 1]}}
        >
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-black shadow-lg shadow-emerald-500/20">
                <Sparkles size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-lg font-display font-bold text-white tracking-tight">Flow Mind</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="mono-label !tracking-normal !text-emerald-500/80">Active</span>
                </div>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-zinc-500 transition-all border border-white/5"
            >
              <X size={20} />
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar"
          >
            {messages.map((m, i) => (
              <motion.div 
                key={i}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: i * 0.05}}
                className={`flex ${m.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[85%] p-5 rounded-2xl ${
                  m.role === 'assistant' 
                    ? 'bento-card bg-white/[0.02] text-zinc-300' 
                    : 'bg-white text-black font-semibold shadow-xl'
                }`}>
                  <p className="text-[14px] leading-relaxed whitespace-pre-wrap tracking-tight">{m.content}</p>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div 
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                className="flex justify-start"
              >
                <div className="bento-card p-4 rounded-xl flex items-center gap-3">
                  <Loader2 className="animate-spin text-emerald-500" size={14} />
                  <span className="label-simple">Thinking...</span>
                </div>
              </motion.div>
            )}
          </div>

          <div className="p-6 bg-black border-t border-white/5 safe-bottom">
            <div className="relative">
              <input 
                type="text"
                placeholder="Ask Flow anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="w-full bg-white/[0.02] border border-white/10 py-5 pl-6 pr-16 rounded-2xl text-sm font-medium text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-800"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-2 bottom-2 w-12 bg-white text-black rounded-xl flex items-center justify-center hover:bg-emerald-500 disabled:opacity-5 transition-all shadow-lg active:scale-90"
              >
                <Send size={18} strokeWidth={2.5} />
              </button>
            </div>
            <p className="text-center text-[10px] text-zinc-700 font-bold uppercase tracking-widest mt-6">
              Neural Assistant • Secure
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
