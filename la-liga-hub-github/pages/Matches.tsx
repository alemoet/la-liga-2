import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import MatchCard from '../components/MatchCard';

const Matches: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { seasonData } = useSeason();

  if (!seasonData) return null;

  const liveMatches = seasonData.matches.filter(m => m.status === 'LIVE');
  const upcomingMatches = seasonData.matches.filter(m => m.status === 'UPCOMING');
  const finishedMatches = seasonData.matches.filter(m => m.status === 'FINISHED');

  const SectionTitle = ({ title }: { title: string }) => (
    <h3 className={`text-xl font-bold mt-8 mb-4 flex items-center gap-2 ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
      <span className="w-2 h-2 rounded-full bg-[#FF0046]"></span> {title}
    </h3>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className={`text-3xl font-black ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
          {t('matches.title')}
        </h1>
        <div className={`px-4 py-2 font-bold rounded-lg text-sm shadow-lg ${theme === 'laliga' ? 'bg-[#FF0046] text-white' : 'bg-rose-600 text-white'}`}>
          {seasonData.name}
        </div>
      </div>

      {seasonData.matches.length === 0 ? (
        <div className="col-span-2 text-center py-12 text-slate-500 bg-slate-100/10 rounded-xl border-dashed border border-slate-500">
          {t('matches_noData')} <br />{t('matches_checkStandings')}
        </div>
      ) : (
        <>
          {liveMatches.length > 0 && (
            <>
              <SectionTitle title={t('matches.status.live')} />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {liveMatches.map((match) => <MatchCard key={match.id} match={match} />)}
              </div>
            </>
          )}

          {upcomingMatches.length > 0 && (
            <>
              <SectionTitle title={t('matches.status.upcoming')} />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {upcomingMatches.map((match) => <MatchCard key={match.id} match={match} />)}
              </div>
            </>
          )}

          {finishedMatches.length > 0 && (
            <>
              <SectionTitle title={t('matches.status.ft')} />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {finishedMatches.map((match) => <MatchCard key={match.id} match={match} />)}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Matches;