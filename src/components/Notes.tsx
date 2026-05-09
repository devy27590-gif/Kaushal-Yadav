import {useState} from 'react';
import {Search, MoreVertical, Plus, X, Check, Trash2} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import {Note} from '../types';

interface NotesProps {
  notes: Note[];
  onAddNote: (note: Omit<Note, 'id' | 'updatedAt'>) => void;
  onUpdateNote: (id: string, updates: Partial<Note>) => void;
  onDeleteNote: (id: string) => void;
}

export default function Notes({notes, onAddNote, onUpdateNote, onDeleteNote}: NotesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newMood, setNewMood] = useState<Note['mood']>('neutral');

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const colors = [
    'bg-yellow-400/5 border-yellow-400/20 text-yellow-400',
    'bg-blue-500/5 border-blue-500/20 text-blue-400',
    'bg-emerald-500/5 border-emerald-500/20 text-emerald-400',
    'bg-purple-500/5 border-purple-500/20 text-purple-400',
    'bg-rose-500/5 border-rose-500/20 text-rose-400',
  ];

  const moods = [
    {id: 'excellent', color: 'bg-emerald-500', emoji: '🔥'},
    {id: 'good', color: 'bg-blue-500', emoji: '✨'},
    {id: 'neutral', color: 'bg-slate-500', emoji: '😐'},
    {id: 'low', color: 'bg-orange-500', emoji: '🔋'},
    {id: 'bad', color: 'bg-rose-500', emoji: '💀'}
  ];

  const handleSave = () => {
    if (isAdding) {
      onAddNote({
        title: newTitle || 'Untitled Note',
        content: newContent,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'journal',
        mood: newMood
      });
    } else if (editingNote) {
      onUpdateNote(editingNote.id, {
        title: newTitle,
        content: newContent,
        mood: newMood
      });
    }
    closeEditor();
  };

  const closeEditor = () => {
    setEditingNote(null);
    setIsAdding(false);
    setNewTitle('');
    setNewContent('');
    setNewMood('neutral');
  };

  const openEditor = (note: Note) => {
    setEditingNote(note);
    setNewTitle(note.title);
    setNewContent(note.content);
    setNewMood(note.mood || 'neutral');
    setIsAdding(false);
  };

  return (
    <div className="p-6 pb-24" id="notes-view">
      <header className="mb-10 flex items-center justify-between border-b border-white/5 pb-6">
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Notes</h1>
        <button className="p-2.5 bg-white/5 rounded-full text-zinc-500 hover:text-white transition-colors">
          <Search size={18} strokeWidth={2} />
        </button>
      </header>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
        <input 
          type="text" 
          placeholder="Search entries..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3.5 bg-white/[0.02] border border-white/5 rounded-xl text-sm font-medium text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-700"
        />
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredNotes.map((note, i) => (
          <motion.div
            key={note.id}
            className="bento-card p-6 flex flex-col h-56 cursor-pointer relative group rounded-2xl"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: i * 0.05, duration: 0.6, ease: "circOut"}}
            onClick={() => openEditor(note)}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-display text-lg font-bold text-white group-hover:text-emerald-500 transition-colors truncate flex-1 mr-4">{note.title}</h3>
              <span className="mono-label !text-zinc-600 !tracking-normal">
                {new Date(note.updatedAt).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
              </span>
            </div>
            
            <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed flex-1 font-medium">{note.content}</p>
            
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                {note.mood && (
                  <div className={`px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-zinc-500 uppercase tracking-widest`}>
                    {note.mood}
                  </div>
                )}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onDeleteNote(note.id); }}
                className="opacity-0 group-hover:opacity-100 p-2 text-rose-500/40 hover:text-rose-500 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

       {/* Editor Overlay */}
        <AnimatePresence>
          {(isAdding || editingNote) && (
            <motion.div 
              className="fixed inset-0 z-[60] bg-black p-8 flex flex-col"
              initial={{opacity: 0, y: 50}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 50}}
            >
              <div className="flex items-center justify-between mb-12">
                <button onClick={closeEditor} className="p-2.5 border border-white/10 text-white hover:bg-white/5 rounded-full">
                  <X size={20} />
                </button>
                <h2 className="label-simple">
                  {isAdding ? 'New Entry' : 'Edit Entry'}
                </h2>
                <button onClick={handleSave} className="px-6 py-2.5 bg-emerald-500 text-black font-display font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-emerald-400 transition-colors">
                  Save
                </button>
              </div>

              <input 
                type="text"
                placeholder="Title..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-transparent text-3xl font-display font-bold text-white mb-8 focus:outline-none placeholder:text-zinc-900"
                autoFocus
              />

              <textarea 
                placeholder="Write your thoughts..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="flex-1 bg-transparent text-zinc-400 font-medium resize-none focus:outline-none text-lg leading-relaxed placeholder:text-zinc-900"
              />

              <div className="mb-10 border-t border-white/5 pt-8">
                <p className="label-simple mb-4">How do you feel?</p>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                  {moods.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setNewMood(m.id as any)}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${newMood === m.id ? 'bg-white text-black scale-105' : 'bg-white/5 text-zinc-500 border border-white/5'}`}
                    >
                      <span className="text-lg">{m.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>

              {!isAdding && editingNote && (
                <button 
                  onClick={() => { onDeleteNote(editingNote.id); closeEditor(); }}
                  className="p-4 flex items-center justify-center gap-2 text-rose-500 font-bold text-[10px] uppercase tracking-widest border border-rose-500/10 bg-rose-500/5 hover:bg-rose-500 hover:text-black transition-all rounded-xl"
                >
                  <Trash2 size={14} /> Delete Entry
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

       {/* FAB */}
       <motion.button 
        onClick={() => setIsAdding(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-500 text-black shadow-2xl shadow-emerald-500/20 flex items-center justify-center active:scale-90 transition-transform z-40 border border-emerald-400/50"
        whileHover={{scale: 1.05}}
        whileTap={{scale: 0.95}}
        id="add-note-fab"
      >
        <Plus size={28} strokeWidth={3} />
      </motion.button>
    </div>
  );
}
