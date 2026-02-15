import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { SeasonData, Match, fetchSeasonData } from '../data/mockData';

interface SeasonContextType {
  seasonId: string;
  seasonData: SeasonData | null;
  setSeasonId: (id: string) => void;
  availableSeasons: { id: string; name: string }[];
  isLoading: boolean;
  isLiveSimulationEnabled: boolean;
  toggleLiveSimulation: () => void;
}

const SeasonContext = createContext<SeasonContextType | undefined>(undefined);

// Helper to generate the infinite list of seasons
const generateAllSeasonsMetadata = () => {
  const currentYear = new Date().getFullYear();
  const startYear = 1929;
  const seasons = [];

  // Hardcoded current season start for demo consistency with mockData
  const demoCurrentYear = 2024;

  for (let y = demoCurrentYear; y >= startYear; y--) {
    const nextY = y + 1;
    const shortNextY = nextY.toString().slice(-2);
    seasons.push({
      id: `${y}-${shortNextY}`,
      name: `${y} - ${nextY}`
    });
  }
  return seasons;
};

export const SeasonProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [seasonId, setSeasonId] = useState<string>('2024-25');
  const [seasonData, setSeasonData] = useState<SeasonData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLiveSimulationEnabled, setIsLiveSimulationEnabled] = useState<boolean>(false);

  const availableSeasons = React.useMemo(() => generateAllSeasonsMetadata(), []);

  // 1. Fetch Data when ID changes
  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setIsLoading(true);
      setSeasonData(null);

      try {
        const data = await fetchSeasonData(seasonId);
        if (isMounted) {
          setSeasonData(data);
          setIsLoading(false);
          // Auto-disable simulation when switching seasons to avoid weird states
          setIsLiveSimulationEnabled(false);
        }
      } catch (error) {
        console.error("Failed to load season data", error);
        if (isMounted) setIsLoading(false);
      }
    };

    loadData();

    return () => { isMounted = false; };
  }, [seasonId]);

  // 2. Live Simulation Engine (Toggle Controlled)
  useEffect(() => {
    if (seasonId !== '2024-25' || !seasonData) return;

    if (!isLiveSimulationEnabled) {
      // RESET LOGIC: If simulation is off, ensure matches are reset to UPCOMING (0-0)
      setSeasonData((prevData) => {
        if (!prevData) return null;
        // Check if we need to reset to avoid unnecessary renders
        const matchToReset = prevData.matches.find(m => m.id === 'm-live-1');
        if (matchToReset && matchToReset.status === 'UPCOMING') return prevData;

        const updatedMatches = prevData.matches.map((match) => {
          if (match.id === 'm-live-1' || match.id === 'm-live-2') {
            return {
              ...match,
              status: 'UPCOMING' as const,
              homeScore: null,
              awayScore: null,
              minute: undefined
            };
          }
          return match;
        });

        return { ...prevData, matches: updatedMatches };
      });
      return;
    }

    // START SIMULATION: Force match to LIVE if it wasn't
    setSeasonData((prevData) => {
      if (!prevData) return null;
      const matchToStart = prevData.matches.find(m => m.id === 'm-live-1');
      if (matchToStart && matchToStart.status === 'UPCOMING') {
        const updatedMatches = prevData.matches.map((match) => {
          if (match.id === 'm-live-1') {
            return { ...match, status: 'LIVE' as const, homeScore: 0, awayScore: 0, minute: 1 };
          }
          return match;
        });
        return { ...prevData, matches: updatedMatches };
      }
      return prevData;
    });

    const interval = setInterval(() => {
      setSeasonData((prevData) => {
        if (!prevData) return null;

        const updatedMatches = prevData.matches.map((match) => {
          if (match.status === 'LIVE') {
            let newMinute = (match.minute || 0) + 1;
            let newStatus: Match['status'] = 'LIVE';
            let newHomeScore = match.homeScore || 0;
            let newAwayScore = match.awayScore || 0;

            if (Math.random() < 0.05) newHomeScore++;
            if (Math.random() < 0.05) newAwayScore++;

            // Loop match if it ends in demo mode
            if (newMinute > 90) {
              newMinute = 1;
              newHomeScore = 0;
              newAwayScore = 0;
            }

            return {
              ...match,
              minute: newMinute,
              homeScore: newHomeScore,
              awayScore: newAwayScore,
              status: newStatus
            };
          }
          return match;
        });

        return {
          ...prevData,
          matches: updatedMatches
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [seasonId, isLiveSimulationEnabled]);

  const toggleLiveSimulation = () => setIsLiveSimulationEnabled(prev => !prev);

  return (
    <SeasonContext.Provider value={{
      seasonId,
      seasonData,
      setSeasonId,
      availableSeasons,
      isLoading,
      isLiveSimulationEnabled,
      toggleLiveSimulation
    }}>
      {children}
    </SeasonContext.Provider>
  );
};

export const useSeason = (): SeasonContextType => {
  const context = useContext(SeasonContext);
  if (!context) {
    throw new Error('useSeason must be used within a SeasonProvider');
  }
  return context;
};