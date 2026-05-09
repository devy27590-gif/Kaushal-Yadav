import {User, Bell, Shield, Moon, CircleHelp, LogOut, ChevronRight} from 'lucide-react';
import {motion} from 'motion/react';

export default function Settings() {
  const sections = [
    {
      title: 'Profile',
      items: [
        {id: 'account', label: 'Account Details', icon: User, color: 'text-blue-400', bg: 'bg-blue-500/10'},
        {id: 'notifications', label: 'Notifications', icon: Bell, color: 'text-orange-400', bg: 'bg-orange-500/10'},
      ]
    },
    {
      title: 'App Settings',
      items: [
        {id: 'appearance', label: 'Appearance', icon: Moon, color: 'text-purple-400', bg: 'bg-purple-500/10'},
        {id: 'security', label: 'Security & Privacy', icon: Shield, color: 'text-slate-400', bg: 'bg-white/5'},
      ]
    },
    {
      title: 'Support',
      items: [
        {id: 'help', label: 'Help Center', icon: CircleHelp, color: 'text-emerald-400', bg: 'bg-emerald-500/10'},
      ]
    }
  ];

  return (
    <div className="p-6 pb-24" id="settings-view">
      <header className="mb-10 border-b border-white/5 pb-6">
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Settings</h1>
        <p className="label-simple mt-1">Manage your digital workspace</p>
      </header>

      {/* User Card */}
      <motion.div 
        className="bento-card p-6 flex items-center gap-5 mb-10 rounded-2xl"
        initial={{opacity: 0, y: 15}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.8, ease: "circOut"}}
      >
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center font-display font-bold text-black text-xl">
          AD
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-display font-bold text-white">Alex Dawson</h2>
          <p className="label-simple !text-emerald-500 mt-0.5">Premium Membership Status</p>
        </div>
        <button className="label-simple px-4 py-2 bg-white/5 rounded-full text-white hover:bg-white/10 transition-colors border border-white/5">
          Edit
        </button>
      </motion.div>

      {/* Settings Sections */}
      <div className="space-y-10">
        {sections.map((section, i) => (
          <motion.div 
            key={section.title}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.1 + (i * 0.1)}}
          >
            <div className="flex items-center gap-4 mb-4">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-zinc-600">
                {section.title}
              </h3>
              <div className="h-px flex-1 bg-white/5" />
            </div>
            <div className="space-y-3">
              {section.items.map((item) => (
                <button
                  key={item.id}
                  className="w-full flex items-center justify-between p-6 bento-card bg-white/[0.01] group rounded-xl"
                >
                  <div className="flex items-center gap-5">
                    <item.icon size={18} className="text-zinc-500 group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{item.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-zinc-700 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </motion.div>
        ))}

        <motion.button 
          className="w-full flex items-center justify-center gap-3 p-4 text-rose-500 font-bold uppercase tracking-widest text-[10px] border border-rose-500/10 bg-rose-500/5 hover:bg-rose-500 hover:text-black transition-all mt-10 rounded-xl"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 0.5}}
        >
          <LogOut size={14} />
          Sign Out
        </motion.button>
      </div>

      <p className="text-center text-[9px] text-zinc-800 font-bold uppercase tracking-[0.3em] mt-20 pb-8">
        Flow v1.0.4 // Build 829
      </p>
    </div>
  );
}
