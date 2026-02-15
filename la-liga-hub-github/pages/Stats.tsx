import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Stats: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { seasonData } = useSeason();

  if (!seasonData) return null;

  const getCardBg = () => {
    if (theme === 'laliga') return 'bg-[#1f2937] border-slate-700';
    if (theme !== 'light') return 'bg-slate-800 border-slate-700';
    return 'bg-white border-slate-200';
  };

  const getTextColor = () => theme === 'light' ? '#1e293b' : '#e2e8f0'; 

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-2 border rounded shadow-lg text-xs font-bold ${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-700 text-white'}`}>
          <p>{`${label} : ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <h1 className={`text-3xl font-black mb-6 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
          {t('stats.title')} <span className="text-[#FF0046]">{seasonData.name}</span>
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Top Scorers Chart */}
        <div className={`rounded-xl border p-6 shadow-sm ${getCardBg()}`}>
          <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>
            <span className={`w-1 h-6 rounded-full ${theme === 'laliga' ? 'bg-[#FF0046]' : 'bg-rose-600'}`}></span>
            {t('stats.topScorers')}
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seasonData.scorers} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fill: getTextColor(), fontSize: 12, fontWeight: 600 }} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {seasonData.scorers.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#FF0046' : '#db2777'} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

         {/* Top Assists Chart */}
         <div className={`rounded-xl border p-6 shadow-sm ${getCardBg()}`}>
          <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>
            <span className={`w-1 h-6 rounded-full ${theme === 'laliga' ? 'bg-[#FF8D00]' : 'bg-yellow-500'}`}></span>
            {t('stats.topAssists')}
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seasonData.assists} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fill: getTextColor(), fontSize: 12, fontWeight: 600 }} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                     {seasonData.assists.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#FF8D00' : '#eab308'} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Stats;