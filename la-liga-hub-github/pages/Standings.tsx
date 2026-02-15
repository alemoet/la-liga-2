import React, { useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import { TEAMS } from '../data/mockData';
import TeamLogo from '../components/TeamLogo';
import CountUp from '../components/CountUp';

const Standings: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { seasonData } = useSeason();

  if (!seasonData) return null;

  const sortedStandings = useMemo(
    () => [...seasonData.standings].sort((a, b) => b.points - a.points || (b.gf - b.ga) - (a.gf - a.ga)),
    [seasonData.standings]
  );

  const getRowClass = (index: number) => {
    let base = theme === 'light' ? 'border-b border-slate-200 hover:bg-slate-50' : 'border-b border-slate-800 hover:bg-slate-800/50';
    if (index < 4) return `${base} ${theme === 'light' ? 'bg-blue-50/50' : 'bg-blue-900/10'}`; // UCL
    if (index === 4) return `${base} ${theme === 'light' ? 'bg-orange-50/50' : 'bg-orange-900/10'}`; // UEL
    return base;
  };

  const getTextClass = () => theme === 'light' ? 'text-slate-900' : 'text-slate-200';
  const getHeaderClass = () => {
    // Adding backdrop-blur and position sticky
    const stickyBase = "sticky top-0 z-20 backdrop-blur-md shadow-sm";
    if (theme === 'laliga') return `bg-[#1f2937]/90 text-slate-300 ${stickyBase}`;
    return theme === 'light' ? `bg-slate-100/90 text-slate-600 ${stickyBase}` : `bg-slate-800/90 text-slate-400 ${stickyBase}`;
  }

  const getHeaderBg = () => {
    if (theme === 'laliga') return 'bg-gradient-to-r from-[#FF0046] to-[#FF8D00]';
    return 'bg-rose-600';
  }

  return (
    <div className={`overflow-hidden rounded-xl shadow-sm border ${theme === 'laliga' ? 'border-[#FF0046]/30' : (theme === 'light' ? 'border-slate-200' : 'border-slate-800')}`}>
      <div className={`p-6 text-white ${getHeaderBg()}`}>
        <h1 className="text-2xl font-black uppercase tracking-wide">{t('standings.title')} <span className="opacity-70 text-lg ml-2">{seasonData.name}</span></h1>
      </div>

      {/* Container with max-height for sticky to work if needed, though mostly works on body scroll */}
      <div className="overflow-x-auto relative">
        <table className={`w-full text-sm text-left border-collapse ${theme === 'light' ? 'bg-white' : 'bg-slate-900'}`}>
          <thead className={`text-xs uppercase font-bold ${getHeaderClass()}`}>
            <tr>
              <th className="px-6 py-4 w-16 text-center">{t('standings.pos')}</th>
              <th className="px-6 py-4">{t('standings.team')}</th>
              <th className="px-4 py-4 text-center">{t('standings.pl')}</th>
              <th className="px-4 py-4 text-center hidden sm:table-cell">{t('standings.w')}</th>
              <th className="px-4 py-4 text-center hidden sm:table-cell">{t('standings.d')}</th>
              <th className="px-4 py-4 text-center hidden sm:table-cell">{t('standings.l')}</th>
              <th className="px-4 py-4 text-center hidden md:table-cell">{t('standings.gf')}</th>
              <th className="px-4 py-4 text-center hidden md:table-cell">{t('standings.ga')}</th>
              <th className="px-4 py-4 text-center hidden md:table-cell">{t('standings.gd')}</th>
              <th className="px-6 py-4 text-center font-bold text-base">{t('standings.pts')}</th>
            </tr>
          </thead>
          <tbody className={getTextClass()}>
            {sortedStandings.map((row, index) => {
              const team = TEAMS[row.teamId] || { name: 'Unknown', logo: '', shortName: 'UNK', colors: ['#ccc', '#ccc'] };
              return (
                <tr key={row.teamId} className={`transition-colors duration-150 ${getRowClass(index)}`}>
                  <td className="px-6 py-4 text-center font-bold">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto ${index < 4 ? 'bg-[#101927] text-white text-xs shadow-md' : index === 4 ? 'bg-[#FF8D00] text-white text-xs' : ''}`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold flex items-center gap-3">
                    <TeamLogo teamId={row.teamId} className="w-8 h-8" />
                    <span className="text-base">{team.name}</span>
                  </td>
                  <td className="px-4 py-4 text-center font-medium">{row.played}</td>
                  <td className="px-4 py-4 text-center hidden sm:table-cell">{row.won}</td>
                  <td className="px-4 py-4 text-center hidden sm:table-cell">{row.drawn}</td>
                  <td className="px-4 py-4 text-center hidden sm:table-cell">{row.lost}</td>
                  <td className="px-4 py-4 text-center hidden md:table-cell text-slate-400">{row.gf}</td>
                  <td className="px-4 py-4 text-center hidden md:table-cell text-slate-400">{row.ga}</td>
                  <td className="px-4 py-4 text-center hidden md:table-cell font-bold">{row.gf - row.ga}</td>
                  <td className={`px-6 py-4 text-center font-black text-lg ${theme === 'laliga' ? 'text-[#FF0046]' : 'text-rose-600'}`}>
                    <CountUp value={row.points} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Standings;