import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useSeason } from '../context/SeasonContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Calendar, Loader2 } from 'lucide-react';

const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { theme, animationsEnabled } = useTheme();
  const { t } = useLanguage();
  const { isLoading, seasonId } = useSeason();
  const location = useLocation();

  const getBgClass = () => {
    switch (theme) {
      case 'dark': return 'bg-slate-900 text-slate-100';
      case 'laliga': return 'bg-[#101927] text-slate-100';
      default: return 'bg-slate-50 text-slate-900';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${getBgClass()}`}>
      <Navbar />
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <AnimatePresence mode="wait">
          {/* Global Data Loading Overlay */}
          {isLoading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-10 min-h-[50vh]"
            >
              <div className="relative">
                <div className={`absolute inset-0 blur-xl rounded-full opacity-50 ${theme === 'laliga' ? 'bg-[#FF0046]' : 'bg-rose-500'}`}></div>
                <div className={`relative p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl`}>
                  <Loader2 className={`w-10 h-10 animate-spin ${theme === 'laliga' ? 'text-[#FF0046]' : 'text-rose-600'}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 font-bold opacity-70">
                <Calendar className="w-4 h-4" />
                <span>{t('layout.travelingTo')} {seasonId}...</span>
              </div>
            </motion.div>
          ) : (
            /* Page Content */
            animationsEnabled ? (
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(5px)' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {children}
              </motion.div>
            ) : (
              <div key={location.pathname}>
                {children}
              </div>
            )
          )}
        </AnimatePresence>
      </main>
      <footer className={`py-8 text-center text-sm ${theme === 'light' ? 'text-slate-500' : 'text-slate-600'}`}>
        <p className="font-medium">© {new Date().getFullYear()} La Liga Hub. Concept App.</p>
        <p className="text-xs mt-2 opacity-50">{t('layout.unofficial')}</p>
      </footer>
    </div>
  );
};

export default Layout;