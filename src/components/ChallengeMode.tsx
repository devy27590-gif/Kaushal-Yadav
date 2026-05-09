import { motion, AnimatePresence } from 'motion/react';
import { Sword, Shield, Zap, Target, Trophy, Clock, Flame, ChevronRight, Activity } from 'lucide-react';
import { RPGStats, DailyQuest } from '../types';

interface ChallengeModeProps {
  stats: RPGStats;
  onCompleteQuest: (id: string) => void;
}

export default function ChallengeMode({ stats, onCompleteQuest }: ChallengeModeProps) {
  const hpPercentage = (stats.hp / stats.maxHp) * 100;
  const xpPercentage = (stats.xp / stats.maxXp) * 100;

  const rankColors = {
    E: 'text-slate-400 border-slate-500/20 bg-slate-500/5',
    D: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    C: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    B: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
    A: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
    S: 'text-rose-500 border-rose-500/20 bg-rose-500/5 shadow-[0_0_20px_rgba(244,63,94,0.2)]',
  };

  return (
    <div className="p-6 pb-24 overflow-x-hidden" id="challenge-view">
      <header className="mb-10 border-b border-white/5 pb-10">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="label-simple mb-1 !text-emerald-500">Character Statistics</p>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">{stats.playerName}</h1>
          </div>
          <div className={`w-16 h-16 border rounded-2xl flex items-center justify-center font-display ${rankColors[stats.rank]}`}>
            <span className="text-3xl font-bold">{stats.rank}</span>
          </div>
        </div>

        {/* Vital Stats */}
        <div className="grid grid-cols-1 gap-4">
          {/* Level & XP */}
          <div className="bento-card p-6 border-l-2 border-l-blue-500 rounded-2xl">
            <div className="flex justify-between items-end mb-6">
              <div className="flex items-baseline gap-3">
                <span className="label-simple">Level</span>
                <span className="text-4xl font-display font-bold text-white">{stats.level}</span>
              </div>
              <span className="text-[10px] font-bold text-blue-500/60 uppercase tracking-widest">{stats.xp} / {stats.maxXp} XP</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${xpPercentage}%` }}
                transition={{ duration: 1.5, ease: "circOut" }}
              />
            </div>
          </div>

          {/* HP */}
          <div className="bento-card p-6 border-l-2 border-l-rose-500 rounded-2xl">
            <div className="flex justify-between items-end mb-6">
              <div className="flex items-center gap-3">
                <span className="label-simple">Health</span>
              </div>
              <span className="text-[10px] font-bold text-rose-500/60 uppercase tracking-widest">{stats.hp} / {stats.maxHp} HP</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-rose-500"
                initial={{ width: 0 }}
                animate={{ width: `${hpPercentage}%` }}
                transition={{ duration: 1.5, ease: "circOut" }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Daily Quests Section */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-display font-bold text-white tracking-tight">Daily Challenges</h2>
          <div className="h-px flex-1 bg-white/5 ml-4" />
        </div>

        <div className="space-y-3">
          {stats.dailyQuests.map((quest, i) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "circOut" }}
              onClick={() => !quest.completed && onCompleteQuest(quest.id)}
              className={`group p-6 bento-card transition-all cursor-pointer rounded-2xl ${
                quest.completed 
                  ? 'opacity-30' 
                  : 'hover:bg-white/[0.03] active:scale-[0.99]'
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-6">
                  <div className={`w-5 h-5 rounded-full border ${
                    quest.completed ? 'bg-white border-white' : 'border-zinc-700'
                  }`} />
                  <div>
                    <h3 className={`font-display text-sm font-bold ${quest.completed ? 'text-zinc-700 line-through' : 'text-white'}`}>
                      {quest.title}
                    </h3>
                    <div className="flex gap-4 mt-1.5">
                      <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest">+{quest.xpReward} XP</span>
                      <span className="text-[9px] font-bold text-rose-500 uppercase tracking-widest">+{quest.hpReward} HP</span>
                    </div>
                  </div>
                </div>
                {!quest.completed && <ChevronRight size={14} className="text-zinc-800 group-hover:text-white transition-colors" />}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Message */}
      <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Coach Note</span>
          <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
        </div>
        
        <p className="text-sm font-medium text-zinc-400 leading-relaxed mb-6">
          "Consistency is the only thing that matters. Don't let your streak end."
        </p>
        
        <button className="w-full py-3.5 border border-white/10 rounded-xl font-bold text-[10px] text-zinc-400 uppercase tracking-widest hover:text-white hover:bg-white/5 transition-all">
          View Detailed Stats
        </button>
      </div>

      {/* Decorative Accents */}
      <div className="fixed top-1/4 -right-12 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl -z-10" />
      <div className="fixed bottom-1/4 -left-12 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl -z-10" />
    </div>
  );
}
