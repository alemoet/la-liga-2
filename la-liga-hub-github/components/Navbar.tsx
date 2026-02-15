import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import { Trophy, Menu, X, Globe, Settings, Calendar, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { theme } = useTheme();
  const { seasonId, setSeasonId, availableSeasons, isLoading } = useSeason();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSeasonOpen, setIsSeasonOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const seasonRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
      if (seasonRef.current && !seasonRef.current.contains(e.target as Node)) {
        setIsSeasonOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark': return 'bg-slate-900 text-white border-b border-slate-800';
      case 'laliga': return 'bg-slate-950 text-white border-b border-[#FF0046]';
      default: return 'bg-white text-slate-900 border-b border-slate-200';
    }
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/matches', label: t('nav.matches') },
    { to: '/standings', label: t('nav.standings') },
    { to: '/teams', label: t('nav.teams') },
    { to: '/stats', label: t('nav.stats') },
  ];

  return (
    <nav className={`sticky top-0 z-50 w-full transition-colors duration-300 ${getThemeClasses()}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.location.hash = '/'}>
            <div className={`p-1.5 rounded-lg ${theme === 'light' ? 'bg-slate-900' : 'bg-[#FF0046]'}`}>
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <span className="font-black text-xl tracking-tight hidden sm:block">LALIGA HUB</span>
            <span className="font-black text-xl tracking-tight sm:hidden">LLH</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wide transition-colors duration-200 ${isActive
                      ? (theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-white/10 text-white')
                      : 'hover:bg-white/5 hover:text-[#FF0046]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center gap-4">

            {/* Season Selector (Time Machine) */}
            <div className="relative" ref={seasonRef}>
              <button
                onClick={() => !isLoading && setIsSeasonOpen(!isSeasonOpen)}
                disabled={isLoading}
                aria-expanded={isSeasonOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 transition-colors px-3 py-1.5 rounded-full border border-white/10 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:text-[#FF0046] bg-white/5'}`}
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Calendar className="h-4 w-4" />}
                <span className="text-sm font-bold">{availableSeasons.find(s => s.id === seasonId)?.name}</span>
              </button>
              <AnimatePresence>
                {isSeasonOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`absolute right-0 mt-2 w-48 max-h-80 overflow-y-auto rounded-md shadow-xl py-1 ring-1 ring-black ring-opacity-5 focus:outline-none ${theme === 'light' ? 'bg-white' : 'bg-slate-800'}`}
                  >
                    {availableSeasons.map(s => (
                      <button
                        key={s.id}
                        onClick={() => { setSeasonId(s.id); setIsSeasonOpen(false); }}
                        className={`block w-full text-left px-4 py-2 text-sm font-medium ${seasonId === s.id ? 'text-[#FF0046] bg-black/5' : 'hover:bg-[#FF0046] hover:text-white'}`}
                      >
                        {s.name} {s.id === '2024-25' && '(LIVE)'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                aria-expanded={isLangOpen}
                aria-haspopup="true"
                className="flex items-center gap-1 hover:text-[#FF0046] transition-colors"
              >
                <Globe className="h-5 w-5" />
                <span className="uppercase text-sm font-bold">{language}</span>
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`absolute right-0 mt-2 w-32 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none ${theme === 'light' ? 'bg-white' : 'bg-slate-800'}`}
                  >
                    <button onClick={() => { setLanguage('en'); setIsLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-[#FF0046] hover:text-white">English</button>
                    <button onClick={() => { setLanguage('es'); setIsLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-[#FF0046] hover:text-white">Español</button>
                    <button onClick={() => { setLanguage('it'); setIsLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-[#FF0046] hover:text-white">Italiano</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/settings" className="hover:text-[#FF0046] transition-colors">
              <Settings className="h-5 w-5" />
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:text-white hover:bg-[#FF0046] focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className={`px-2 pt-2 pb-3 space-y-1 sm:px-3 ${theme === 'light' ? 'bg-white' : 'bg-slate-950'}`}>
              <div className="mb-4 pb-4 border-b border-white/10 px-3">
                <p className="text-xs uppercase text-slate-500 mb-2 font-bold">{t('navbar.seasonTimeMachine')}</p>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                  {availableSeasons.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setSeasonId(s.id)}
                      className={`px-3 py-1 rounded text-xs font-bold ${seasonId === s.id ? 'bg-[#FF0046] text-white' : 'bg-slate-800 text-slate-400'}`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-bold uppercase ${isActive
                      ? 'bg-[#FF0046] text-white'
                      : 'hover:bg-[#FF0046]/50 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/settings"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-bold uppercase hover:bg-[#FF0046]/50 hover:text-white"
              >
                {t('nav.settings')}
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;