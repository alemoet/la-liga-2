import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';
import { Globe, Palette, Moon, Sun, ToggleLeft, ToggleRight, LayoutTemplate, Play, Activity } from 'lucide-react';
import { Language } from '../data/translations';
import { Theme } from '../context/ThemeContext';

const Settings: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme, animationsEnabled, toggleAnimations } = useTheme();
  const { isLiveSimulationEnabled, toggleLiveSimulation, seasonId } = useSeason();

  const sectionClass = theme === 'light'
    ? 'bg-white border-slate-200'
    : 'bg-slate-800 border-slate-700';

  const textClass = theme === 'light' ? 'text-slate-900' : 'text-white';
  const subTextClass = theme === 'light' ? 'text-slate-500' : 'text-slate-400';

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className={`text-3xl font-black ${textClass}`}>
        {t('settings.title')}
      </h1>

      {/* Language Section */}
      <div className={`p-6 rounded-xl border shadow-sm ${sectionClass}`}>
        <div className="flex items-center gap-3 mb-6">
          <Globe className="h-6 w-6 text-rose-600" />
          <h2 className={`text-xl font-bold ${textClass}`}>{t('settings.language')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(['en', 'es', 'it'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`py-3 px-4 rounded-lg font-medium transition-all duration-200 border-2 flex items-center justify-center gap-2 ${language === lang
                  ? 'border-rose-600 bg-rose-600/10 text-rose-600'
                  : `border-transparent ${theme === 'light' ? 'bg-slate-100 hover:bg-slate-200' : 'bg-slate-700 hover:bg-slate-600'} ${textClass}`
                }`}
            >
              {lang === 'en' ? '🇬🇧 English' : lang === 'es' ? '🇪🇸 Español' : '🇮🇹 Italiano'}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Section */}
      <div className={`p-6 rounded-xl border shadow-sm ${sectionClass}`}>
        <div className="flex items-center gap-3 mb-6">
          <Palette className="h-6 w-6 text-rose-600" />
          <h2 className={`text-xl font-bold ${textClass}`}>{t('settings.theme')}</h2>
        </div>

        <div className="space-y-4">
          {[
            { id: 'light', icon: Sun, label: t('settings.themes.light') },
            { id: 'dark', icon: Moon, label: t('settings.themes.dark') },
            { id: 'laliga', icon: LayoutTemplate, label: t('settings.themes.laliga') },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTheme(item.id as Theme)}
              className={`w-full py-4 px-6 rounded-lg font-bold transition-all duration-200 border-2 flex items-center justify-between ${theme === item.id
                  ? 'border-rose-600 bg-rose-600/5 shadow-md'
                  : `border-transparent ${theme === 'light' ? 'bg-slate-100 hover:bg-slate-200' : 'bg-slate-700 hover:bg-slate-600'}`
                }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`h-5 w-5 ${theme === item.id ? 'text-rose-600' : subTextClass}`} />
                <span className={theme === item.id ? 'text-rose-600' : textClass}>{item.label}</span>
              </div>
              {theme === item.id && <div className="w-3 h-3 rounded-full bg-rose-600"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Demo Mode / Simulation */}
      <div className={`p-6 rounded-xl border shadow-sm ${sectionClass}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FF0046]/10 rounded-lg">
              <Activity className="h-6 w-6 text-[#FF0046]" />
            </div>
            <div>
              <h2 className={`text-lg font-bold ${textClass}`}>{t('settings.demoMode')} (2024-25)</h2>
              <p className={`text-sm ${subTextClass}`}>{t('settings.simulateLive')}</p>
            </div>
          </div>

          <button
            onClick={toggleLiveSimulation}
            disabled={seasonId !== '2024-25'}
            className={`p-2 rounded-full transition-colors ${seasonId !== '2024-25' ? 'opacity-30 cursor-not-allowed' : ''} ${isLiveSimulationEnabled ? 'text-[#FF0046] hover:bg-rose-100' : `text-slate-400 ${theme === 'light' ? 'hover:bg-slate-100' : 'hover:bg-slate-700'}`}`}
          >
            {isLiveSimulationEnabled ? <ToggleRight className="h-10 w-10" /> : <ToggleLeft className="h-10 w-10" />}
          </button>
        </div>
        {seasonId !== '2024-25' && (
          <p className="text-xs text-orange-500 mt-2 text-center">
            * {t('settings.simulationOnlyCurrent')}
          </p>
        )}
      </div>

      {/* Accessibility / Animations */}
      <div className={`p-6 rounded-xl border shadow-sm ${sectionClass}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${theme === 'light' ? 'bg-rose-100' : 'bg-rose-900/30'}`}>
              <Play className="h-6 w-6 text-rose-600" />
            </div>
            <div>
              <h2 className={`text-lg font-bold ${textClass}`}>{t('settings.animations')}</h2>
              <p className={`text-sm ${subTextClass}`}>{animationsEnabled ? t('settings.on') : t('settings.off')}</p>
            </div>
          </div>

          <button
            onClick={toggleAnimations}
            className={`p-2 rounded-full transition-colors ${animationsEnabled ? 'text-rose-600 hover:bg-rose-100' : `text-slate-400 ${theme === 'light' ? 'hover:bg-slate-100' : 'hover:bg-slate-700'}`}`}
          >
            {animationsEnabled ? <ToggleRight className="h-10 w-10" /> : <ToggleLeft className="h-10 w-10" />}
          </button>
        </div>
      </div>

    </div>
  );
};

export default Settings;