import React from 'react';
import { Match, TEAMS } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Clock, MapPin } from 'lucide-react';
import TeamLogo from './TeamLogo';

interface MatchCardProps {
  match: Match;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const homeTeam = TEAMS[match.homeTeamId] || { name: 'Unknown', shortName: 'UNK', logo: '' };
  const awayTeam = TEAMS[match.awayTeamId] || { name: 'Unknown', shortName: 'UNK', logo: '' };

  const getStatusColor = () => {
    if (match.status === 'LIVE') return 'text-[#FF0046] font-black animate-pulse';
    if (match.status === 'FINISHED') return 'text-slate-500';
    return 'text-slate-500';
  };

  const getCardBg = () => {
    switch (theme) {
      case 'dark': return 'bg-slate-800 border-slate-700 hover:bg-slate-750';
      case 'laliga': return 'bg-[#1f2937] border-slate-700 hover:border-[#FF0046]/50 shadow-lg';
      default: return 'bg-white border-slate-200 hover:shadow-lg';
    }
  };

  const getTextColor = () => theme === 'light' ? 'text-slate-900' : 'text-white';

  return (
    <div className={`p-4 rounded-xl border transition-all duration-300 ${getCardBg()}`}>
      <div className="flex justify-between items-center mb-4 text-xs font-bold text-slate-400">
        <span className="flex items-center gap-1 uppercase tracking-wide">
          <Clock className="h-3 w-3" />
          {new Date(match.date).toLocaleDateString()}
        </span>
        <span className={getStatusColor()}>
           {match.status === 'LIVE' ? `${match.minute}' ${t('matches.status.live')}` : 
            match.status === 'FINISHED' ? t('matches.status.ft') : 
            new Date(match.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
        </span>
      </div>

      <div className="flex items-center justify-between">
        {/* Home Team */}
        <div className="flex flex-col items-center w-1/3">
          <TeamLogo teamId={match.homeTeamId} className="w-12 h-12 sm:w-16 sm:h-16 mb-2" />
          <span className={`text-sm sm:text-base font-bold text-center leading-tight ${getTextColor()}`}>{homeTeam.shortName}</span>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center w-1/3">
          <div className={`text-2xl sm:text-4xl font-black ${getTextColor()}`}>
            {match.status === 'UPCOMING' ? 'VS' : `${match.homeScore} - ${match.awayScore}`}
          </div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1 text-center justify-center">
            <MapPin className="h-3 w-3 hidden sm:inline" />
            <span className="truncate max-w-[100px]">{match.venue}</span>
          </div>
        </div>

        {/* Away Team */}
        <div className="flex flex-col items-center w-1/3">
          <TeamLogo teamId={match.awayTeamId} className="w-12 h-12 sm:w-16 sm:h-16 mb-2" />
          <span className={`text-sm sm:text-base font-bold text-center leading-tight ${getTextColor()}`}>{awayTeam.shortName}</span>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;