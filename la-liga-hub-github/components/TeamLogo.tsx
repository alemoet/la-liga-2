import React, { useState } from 'react';
import { TEAMS } from '../data/mockData';

interface TeamLogoProps {
  teamId: string;
  className?: string;
}

const TeamLogo: React.FC<TeamLogoProps> = ({ teamId, className = "w-10 h-10" }) => {
  const [error, setError] = useState(false);
  const team = TEAMS[teamId];

  if (!team) return <div className={`bg-slate-200 rounded-full ${className}`}></div>;

  // Fallback CSS Shield
  if (error || !team.logo) {
    const primary = team.colors[0] || '#ccc';
    const secondary = team.colors[1] || '#000';

    return (
      <div 
        className={`flex items-center justify-center font-bold text-white uppercase text-[10px] sm:text-xs shadow-md ${className}`}
        style={{
           background: `linear-gradient(135deg, ${primary}, ${secondary})`,
           clipPath: 'polygon(50% 0, 100% 0, 100% 70%, 50% 100%, 0 70%, 0 0)',
           textShadow: '0 1px 2px rgba(0,0,0,0.5)'
        }}
        title={team.name}
      >
        {team.shortName}
      </div>
    );
  }

  return (
    <img 
      src={team.logo} 
      alt={team.name} 
      className={`object-contain drop-shadow-md ${className}`} 
      onError={() => setError(true)}
    />
  );
};

export default TeamLogo;