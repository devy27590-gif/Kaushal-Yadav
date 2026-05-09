import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Clock, Heart, Share2, MoreHorizontal, Search, Volume2 } from 'lucide-react';

interface Episode {
  id: string;
  title: string;
  host: string;
  duration: string;
  date: string;
  imageUrl: string;
  description: string;
}

const episodes: Episode[] = [
  {
    id: '1',
    title: 'The Future of Neural Interfaces',
    host: 'Dr. Sarah Chen',
    duration: '45:12',
    date: 'Oct 24, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=200&h=200',
    description: 'Exploring how brain-computer interfaces will redefine human productivity and creativity in the next decade.'
  },
  {
    id: '2',
    title: 'Minimalism as a Productivity Hack',
    host: 'James Clear',
    duration: '32:05',
    date: 'Oct 22, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=200&h=200',
    description: 'Why doing less can actually lead to achieving more. A deep dive into the psychology of essentialism.'
  },
  {
    id: '3',
    title: 'Deep Work in a Distracted World',
    host: 'Cal Newport',
    duration: '58:40',
    date: 'Oct 19, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=200&h=200',
    description: 'Mastering the elite skill of concentrating without distraction on a cognitively demanding task.'
  },
  {
    id: '4',
    title: 'The Science of Circadian Rhythms',
    host: 'Huberman Lab',
    duration: '1:15:30',
    date: 'Oct 15, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200&h=200',
    description: 'How light exposure and timing of activities affect your biological clock and energy levels.'
  }
];

export default function Podcast() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentEpisode, setCurrentEpisode] = useState<Episode>(episodes[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEpisodes = episodes.filter(e => 
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    e.host.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 pb-32" id="podcast-view">
      <header className="mb-10 flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Audio Library</h1>
          <p className="label-simple mt-1">Curated focus and learning content</p>
        </div>
        <button className="p-2.5 bg-white/5 rounded-full text-zinc-500 hover:text-white transition-colors border border-white/5">
          <Volume2 size={18} strokeWidth={2} />
        </button>
      </header>

      {/* Featured / Currently Playing Card */}
      <motion.div 
        className="bento-card p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border-emerald-500/10 mb-10 overflow-hidden relative group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
      >
        <div className="flex gap-6 relative z-10">
          <div className="relative shrink-0">
            <img 
              src={currentEpisode.imageUrl} 
              alt={currentEpisode.title}
              className="w-24 h-24 rounded-2xl object-cover shadow-2xl transition-transform group-hover:scale-105 duration-700"
            />
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {isPlaying ? <Pause className="text-white fill-white" size={24} /> : <Play className="text-white fill-white" size={24} />}
            </button>
          </div>
          <div className="flex-1 min-w-0">
             <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-500 text-[8px] font-bold uppercase tracking-widest">Currently Playing</span>
                <span className="text-[10px] text-zinc-500 font-medium">Auto-play active</span>
             </div>
             <h2 className="text-lg font-display font-bold text-white truncate mb-1">{currentEpisode.title}</h2>
             <p className="text-sm text-zinc-400 font-medium">{currentEpisode.host}</p>
          </div>
        </div>

        {/* Player Controls */}
        <div className="mt-8 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <button className="text-zinc-500 hover:text-white transition-colors">
                <SkipBack size={18} fill="currentColor" />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform shadow-xl"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-1" fill="currentColor" />}
              </button>
              <button className="text-zinc-500 hover:text-white transition-colors">
                <SkipForward size={18} fill="currentColor" />
              </button>
           </div>
           
           <div className="flex-1 mx-6 group/progress pt-1">
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden relative cursor-pointer">
                 <motion.div 
                    className="absolute inset-0 bg-emerald-500"
                    initial={{ width: '30%' }}
                    animate={{ width: isPlaying ? '100%' : '30%' }}
                    transition={{ duration: 1800, ease: "linear" }}
                 />
              </div>
              <div className="flex justify-between mt-2">
                 <span className="text-[9px] font-bold text-zinc-500 font-mono tracking-tighter">12:45</span>
                 <span className="text-[9px] font-bold text-zinc-500 font-mono tracking-tighter">-{currentEpisode.duration}</span>
              </div>
           </div>

           <div className="flex items-center gap-2">
              <button className="p-2 text-zinc-500 hover:text-rose-500 transition-colors">
                 <Heart size={16} />
              </button>
              <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                 <Share2 size={16} />
              </button>
           </div>
        </div>

        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -z-0" />
      </motion.div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
        <input 
          type="text" 
          placeholder="Search episodes and hosts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3.5 bg-white/[0.02] border border-white/5 rounded-2xl text-sm font-medium text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-700"
        />
      </div>

      {/* Episode List */}
      <div className="space-y-4">
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-zinc-600 mb-4 px-1">More Episodes</h3>
        {filteredEpisodes.map((episode, i) => (
          <motion.div
            key={episode.id}
            className={`bento-card p-4 flex gap-4 cursor-pointer relative group rounded-2xl transition-all ${currentEpisode.id === episode.id ? 'bg-white/[0.05] border-white/10' : 'hover:bg-white/[0.02]'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: "circOut" }}
            onClick={() => setCurrentEpisode(episode)}
          >
            <div className="relative shrink-0 w-16 h-16 rounded-xl overflow-hidden">
              <img 
                src={episode.imageUrl} 
                alt={episode.title}
                className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
              />
              {currentEpisode.id === episode.id && isPlaying && (
                 <div className="absolute inset-0 bg-emerald-500/40 flex items-center justify-center">
                    <div className="flex gap-0.5 items-end h-4">
                       <motion.div animate={{ height: [4, 12, 6, 10] }} transition={{ repeat: Infinity, duration: 0.4 }} className="w-0.5 bg-white rounded-full" />
                       <motion.div animate={{ height: [8, 4, 12, 8] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-white rounded-full" />
                       <motion.div animate={{ height: [12, 6, 10, 4] }} transition={{ repeat: Infinity, duration: 0.4 }} className="w-0.5 bg-white rounded-full" />
                    </div>
                 </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h4 className="text-sm font-display font-bold text-white mb-0.5 truncate group-hover:text-emerald-500 transition-colors">
                {episode.title}
              </h4>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                   <Clock size={10} /> {episode.duration}
                </span>
                <span className="text-[10px] text-zinc-600 font-medium">{episode.host}</span>
              </div>
            </div>

            <button className="p-2 text-zinc-800 hover:text-white transition-colors self-center">
              <MoreHorizontal size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
