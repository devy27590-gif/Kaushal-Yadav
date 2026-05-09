import {useState} from 'react';
import {ChevronLeft, ChevronRight, MoreVertical, Plus, Calendar as CalendarIcon} from 'lucide-react';
import {motion} from 'motion/react';
import {CalendarEvent} from '../types';

interface CalendarProps {
  events: CalendarEvent[];
}

export default function Calendar({events}: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());

  const days = [
    {day: 'Mon', date: 18},
    {day: 'Tue', date: 19},
    {day: 'Wed', date: 20},
    {day: 'Thu', date: 21},
    {day: 'Fri', date: 22},
    {day: 'Sat', date: 23},
    {day: 'Sun', date: 24},
  ];

  return (
    <div className="p-6 pb-24" id="calendar-view">
      <header className="mb-10 flex justify-between items-end border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Schedule</h1>
          <p className="label-simple mt-1">October 2023</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 rounded-full bg-white/5 text-zinc-500 hover:text-white transition-all border border-white/5">
            <ChevronLeft size={18} strokeWidth={2} />
          </button>
          <button className="p-2.5 rounded-full bg-white/5 text-zinc-500 hover:text-white transition-all border border-white/5">
            <ChevronRight size={18} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Date Strip */}
      <div className="flex gap-3 mb-10 overflow-x-auto no-scrollbar py-2">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setSelectedDate(d.date)}
            className={`flex flex-col items-center gap-3 min-w-[4.5rem] py-6 rounded-2xl transition-all ${selectedDate === d.date ? 'bg-white text-black' : 'bg-[#0a0a0a] border border-white/5 text-zinc-600 hover:bg-white/[0.02]'}`}
          >
            <span className="text-[10px] uppercase font-bold tracking-wider">{d.day}</span>
            <span className="text-xl font-display font-bold">{d.date}</span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {events.length > 0 ? events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: i * 0.1, duration: 0.6, ease: "circOut"}}
            className="bento-card p-6 flex gap-6 items-center hover:bg-white/[0.02] transition-all rounded-2xl"
          >
            <div className="flex flex-col items-center justify-center min-w-[4.5rem] border-r border-white/5 pr-6">
              <span className="text-sm font-display font-bold text-white">{event.startTime.split(' ')[0]}</span>
              <span className="text-[10px] font-bold text-zinc-500 mt-1 uppercase tracking-tight">{event.startTime.split(' ')[1]}</span>
            </div>
            
            <div className="flex-1">
              <h3 className="text-base font-display font-bold text-white group-hover:text-emerald-500 transition-colors">{event.title}</h3>
              <div className="flex items-center gap-4 mt-1.5">
                <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-600">{event.duration}</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-500/60">{event.category}</span>
              </div>
            </div>
          </motion.div>
        )) : (
            <div className="py-20 text-center bento-card border-dashed opacity-40 rounded-2xl">
                <p className="label-simple">No events scheduled</p>
            </div>
        )}
      </div>

      {/* FAB */}
      <motion.button 
        className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-500 text-black shadow-2xl shadow-emerald-500/20 flex items-center justify-center active:scale-90 transition-transform z-40 border border-emerald-400/50"
        whileHover={{scale: 1.05}}
        whileTap={{scale: 0.95}}
        id="add-event-fab"
      >
        <Plus size={28} strokeWidth={3} />
      </motion.button>
    </div>
  );
}
