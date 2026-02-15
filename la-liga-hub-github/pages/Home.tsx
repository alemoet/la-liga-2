import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import MatchCard from '../components/MatchCard';
import { ArrowRight, Zap, TrendingUp, Newspaper, Trophy, CalendarClock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { seasonData } = useSeason();

  if (!seasonData) return null; // Loaded by Layout

  // Logic to determine what to show in the Hero section
  const liveMatch = seasonData.matches.find(m => m.status === 'LIVE');
  const upcomingMatch = seasonData.matches.find(m => m.status === 'UPCOMING');
  const finishedMatch = seasonData.matches.find(m => m.status === 'FINISHED');

  // Priority: Live -> Upcoming -> Finished
  const heroMatch = liveMatch || upcomingMatch || finishedMatch || seasonData.matches[0];
  const isLive = !!liveMatch;

  const getHeroClass = () => {
    if (theme === 'laliga') {
      return isLive
        ? 'bg-gradient-to-br from-[#101927] to-[#1f2937] border-2 border-[#FF0046] text-white'
        : 'bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-slate-700 text-white';
    }
    if (theme === 'dark') return 'bg-slate-800 text-white border border-slate-700';
    return isLive
      ? 'bg-white text-slate-900 border-2 border-rose-500'
      : 'bg-white text-slate-900 border border-slate-200';
  };

  const getCardClass = () => {
    if (theme === 'laliga') return 'bg-[#1f2937] border-slate-700 hover:border-[#FF0046]';
    if (theme === 'dark') return 'bg-slate-800/50 border-slate-700';
    return 'bg-white border-slate-200 shadow-sm';
  };

  const champion = seasonData.id !== '2024-25' ? [...seasonData.standings].sort((a, b) => b.points - a.points)[0] : null;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className={`rounded-2xl p-8 sm:p-12 relative overflow-hidden ${getHeroClass()} shadow-xl group transition-colors duration-500`}>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider backdrop-blur-sm ${isLive ? 'bg-[#FF0046] text-white animate-pulse' : (theme === 'laliga' ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-600')}`}>
              {isLive ? t('home.live') : t('matches.status.upcoming')}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider backdrop-blur-sm ${theme === 'laliga' ? 'bg-black/30 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
              {t('home.season')} {seasonData.name}
            </span>
            {champion && (
              <span className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
                <Trophy className="h-4 w-4" /> {t('home.championDetermined')}
              </span>
            )}
          </div>
          <h1 className="text-4xl sm:text-6xl font-black mb-4 tracking-tighter">
            {t('home.heroTitle')}
          </h1>
          <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-lg">
            {t('home.heroSubtitle')}
          </p>
          <div className="flex gap-4">
            <Link to="/matches" className={`px-6 py-3 font-bold rounded-lg transition shadow-lg flex items-center gap-2 ${theme === 'laliga' ? 'bg-white text-[#101927] hover:bg-slate-200' : 'bg-rose-600 text-white hover:bg-rose-700'}`}>
              <Zap className="h-4 w-4 fill-current" /> {t('matches.title')}
            </Link>
            <Link to="/standings" className="px-6 py-3 bg-black/20 text-white font-bold rounded-lg hover:bg-black/30 transition backdrop-blur-sm flex items-center gap-2 border border-white/20">
              <TrendingUp className="h-4 w-4" /> {t('standings.title')}
            </Link>
          </div>
        </div>

        {/* Abstract shape decoration */}
        <div className={`absolute -right-20 -bottom-40 w-96 h-96 rounded-full opacity-20 blur-3xl transition-colors duration-500 ${isLive ? (theme === 'laliga' ? 'bg-[#FF0046]' : 'bg-rose-500') : 'bg-blue-500'}`}></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Match Widget */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className={`text-2xl font-black flex items-center gap-2 ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>
              {isLive ? (
                <>
                  <span className="w-3 h-3 rounded-full bg-[#FF0046] animate-pulse"></span>
                  {t('home.matchOfDay')}
                </>
              ) : (
                <>
                  <CalendarClock className="w-6 h-6 text-slate-400" />
                  {seasonData.id === '2024-25' ? t('home.nextMatch') : t('home.featuredMatch')}
                </>
              )}
            </h2>
            <Link to="/matches" className={`${theme === 'laliga' ? 'text-[#FF0046]' : 'text-rose-500'} hover:opacity-80 font-medium text-sm flex items-center gap-1`}>
              {t('home.viewMatch')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Display Priority Match */}
          {heroMatch && <MatchCard match={heroMatch} />}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {seasonData.matches.filter(m => m.id !== heroMatch?.id).slice(0, 2).map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>

        {/* Latest News */}
        <div className="space-y-4">
          <h2 className={`text-2xl font-black ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>
            {seasonData.id === '2024-25' ? t('home.latestNews') : t('home.seasonHeadlines')}
          </h2>
          <div className={`rounded-xl border p-4 h-full ${getCardClass()}`}>
            <div className="space-y-6">
              {seasonData.news.map(item => (
                <div key={item.id} className="group cursor-pointer">
                  <div className={`flex items-center gap-2 text-xs font-bold uppercase mb-1 ${theme === 'laliga' ? 'text-[#FF8D00]' : 'text-rose-500'}`}>
                    <span>{item.category}</span>
                    <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                    <span className="text-slate-400 font-normal">{item.time}</span>
                  </div>
                  <h3 className={`font-bold leading-tight transition-colors ${theme === 'light' ? 'text-slate-800 group-hover:text-rose-600' : 'text-slate-200 group-hover:text-[#FF0046]'}`}>
                    {seasonData.id === '2024-25' ? t(item.title) : item.title}
                  </h3>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-slate-700/50">
              <button className={`w-full py-2 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${theme === 'laliga' ? 'text-[#FF0046] hover:bg-[#FF0046]/10 rounded-lg' : 'text-slate-400 hover:text-rose-500'}`}>
                <Newspaper className="h-4 w-4" /> {t('home.readMore')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;