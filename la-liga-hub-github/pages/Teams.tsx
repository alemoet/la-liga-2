import React from 'react';
import { TEAMS } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import TeamLogo from '../components/TeamLogo';

const Teams: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const getCardClass = () => {
    switch (theme) {
      case 'dark': return 'bg-slate-800 border-slate-700 hover:bg-slate-750 text-white';
      case 'laliga': return 'bg-[#1f2937] border-slate-700 hover:border-[#FF0046]/50 text-white';
      default: return 'bg-white border-slate-200 hover:shadow-lg text-slate-900';
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <div className="text-center py-8">
         <h1 className={`text-4xl font-black mb-2 uppercase tracking-tighter ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
             {t('teams.title')}
         </h1>
         <p className="text-lg opacity-70 max-w-xl mx-auto">
             {t('teams.subtitle')}
         </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {Object.values(TEAMS).map((team) => (
          <motion.div key={team.id} variants={item}>
            <Link to={`/teams/${team.id}`}>
              <div className={`h-full p-6 rounded-xl border transition-all duration-300 group relative overflow-hidden ${getCardClass()}`}>
                {/* Team Color Accent */}
                <div className="absolute top-0 left-0 w-full h-1" style={{ background: `linear-gradient(to right, ${team.colors[0]}, ${team.colors[1] || team.colors[0]})` }}></div>
                
                <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                    <div className="relative w-24 h-24 mb-2 transition-transform duration-300 group-hover:scale-110">
                         <TeamLogo teamId={team.id} className="w-full h-full" />
                    </div>
                    
                    <div>
                        <h2 className="text-xl font-bold leading-tight mb-1">{team.name}</h2>
                        <span className="text-xs font-bold uppercase tracking-wider opacity-60">
                            {t('teams.founded')} {team.founded}
                        </span>
                    </div>

                    <div className="pt-4 mt-auto w-full border-t border-slate-500/20 flex justify-between items-center opacity-60 group-hover:opacity-100 transition-opacity">
                         <span className="text-xs font-medium truncate max-w-[120px]">{team.stadium}</span>
                         <ChevronRight className="w-4 h-4" />
                    </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Teams;