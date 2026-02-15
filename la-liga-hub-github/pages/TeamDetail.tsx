import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { TEAMS, getHistoricalTrophies } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import { MapPin, User, Calendar, Trophy, Globe, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import TeamLogo from '../components/TeamLogo';

const TeamDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { t } = useLanguage();
    const { theme } = useTheme();
    const { seasonId } = useSeason();

    const team = TEAMS[id || ''];

    if (!team) {
        return <Navigate to="/teams" />;
    }

    // Calculate trophies based on selected season (Time Travel)
    const displayedTrophies = getHistoricalTrophies(team.id, seasonId);

    const getBgClass = () => {
        switch (theme) {
            case 'dark': return 'bg-slate-800 border-slate-700 text-white';
            case 'laliga': return 'bg-[#1f2937] border-slate-700 text-white';
            default: return 'bg-white border-slate-200 text-slate-900';
        }
    };

    const primaryColor = team.colors[0];
    const secondaryColor = team.colors[1] || '#000000';

    return (
        <div className="space-y-8 pb-12">
            {/* Immersive Header */}
            <div
                className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[300px] flex items-center justify-center p-8 text-center"
                style={{
                    background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`
                }}
            >
                <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${team.logo})`, backgroundSize: '50%', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', filter: 'grayscale(100%)' }}></div>

                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 flex flex-col items-center text-white"
                >
                    <div className="w-32 h-32 md:w-40 md:h-40 mb-6 filter drop-shadow-2xl">
                        <TeamLogo teamId={team.id} className="w-full h-full" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2 drop-shadow-lg">{team.name}</h1>
                    <div className="flex items-center gap-2 text-white/90 font-bold uppercase tracking-wider text-sm md:text-base bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
                        <MapPin className="w-4 h-4" /> {team.stadium}
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Identity Section */}
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className={`rounded-xl border p-6 shadow-sm ${getBgClass()}`}
                >
                    <h2 className="text-xl font-black uppercase mb-6 flex items-center gap-2">
                        <User className="w-5 h-5 text-rose-500" /> {t('teams.identity')}
                    </h2>

                    <ul className="space-y-4">
                        <li className="flex justify-between items-center border-b border-slate-500/10 pb-2">
                            <span className="opacity-70 font-medium">{t('teams.founded')}</span>
                            <span className="font-bold">{team.founded}</span>
                        </li>
                        <li className="flex justify-between items-center border-b border-slate-500/10 pb-2">
                            <span className="opacity-70 font-medium">{t('teams.nickname')}</span>
                            <span className="font-bold italic">"{team.nickname}"</span>
                        </li>
                        <li className="flex justify-between items-center border-b border-slate-500/10 pb-2">
                            <span className="opacity-70 font-medium">{t('teams.capacity')}</span>
                            <span className="font-bold">{team.capacity.toLocaleString()}</span>
                        </li>
                        <li className="flex justify-between items-center border-b border-slate-500/10 pb-2">
                            <span className="opacity-70 font-medium">{t('teams.president')}</span>
                            <span className="font-bold text-right text-sm">{team.president}</span>
                        </li>
                        <li className="flex justify-between items-center border-b border-slate-500/10 pb-2">
                            <span className="opacity-70 font-medium">{t('teams.manager')}</span>
                            <span className="font-bold text-right">{team.manager}</span>
                        </li>
                    </ul>

                    <div className="mt-8">
                        <a
                            href={team.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg font-bold transition-colors text-sm ${theme === 'light' ? 'bg-slate-100 hover:bg-slate-200' : 'bg-slate-700 hover:bg-slate-600'}`}
                        >
                            <Globe className="w-4 h-4" /> {t('teams.visitWebsite')} <ExternalLink className="w-3 h-3 opacity-50" />
                        </a>
                    </div>
                </motion.div>

                {/* History & Honors */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Lore */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className={`rounded-xl border p-6 shadow-sm ${getBgClass()}`}
                    >
                        <h2 className="text-xl font-black uppercase mb-4 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-rose-500" /> {t('teams.about')}
                        </h2>
                        <p className="leading-relaxed opacity-80 text-lg">
                            {team.lore}
                        </p>
                    </motion.div>

                    {/* Trophy Cabinet (Contextual to Year) */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className={`rounded-xl border p-6 shadow-sm ${getBgClass()}`}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-black uppercase flex items-center gap-2">
                                <Trophy className="w-5 h-5 text-yellow-500" /> {t('teams.honors')}
                            </h2>
                            <span className={`text-xs font-bold uppercase px-2 py-1 rounded text-slate-500 ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-700'}`}>
                                {t('teams.asOf')} {seasonId.split('-')[0]}
                            </span>
                        </div>

                        {displayedTrophies && displayedTrophies.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {displayedTrophies.map((trophy, idx) => (
                                    <div key={idx} className={`flex flex-col items-center justify-center p-4 rounded-lg border ${theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/50 border-slate-700'}`}>
                                        <div className="text-4xl font-black mb-1" style={{ color: primaryColor }}>{trophy.count}</div>
                                        <div className="text-xs uppercase font-bold text-center opacity-70">{trophy.name}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 opacity-50 italic">
                                {t('teams.noTrophies')} {seasonId.split('-')[0]}.
                            </div>
                        )}
                    </motion.div>
                </div>

            </div>
        </div>
    );
};

export default TeamDetail;