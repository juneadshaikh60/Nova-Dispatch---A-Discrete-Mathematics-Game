import React, { useState, useEffect } from 'react';
import {
  ScreenType,
  CampaignMission,
  DroneVehicle,
  PackageItem,
  MissionResultStats
} from './types/game';
import { CAMPAIGN_MISSIONS } from './data/missions';
import {
  PlayerSaveData,
  loadSaveData,
  writeSaveData,
  LiveSimulationState,
  createInitialSimulationState
} from './game/gameState';
import { soundFX } from './utils/audio';

// Components
import { Navbar } from './components/HUD/Navbar';
import { MainMenu } from './components/MainMenu/MainMenu';
import { GalaxyMapScreen } from './components/GalaxyMap/GalaxyMapScreen';
import { MissionSelection } from './components/MissionSelection/MissionSelection';
import { MissionPreparation } from './components/MissionPreparation/MissionPreparation';
import { LiveGameplay } from './components/Gameplay/LiveGameplay';
import { MissionResults } from './components/MissionResults/MissionResults';
import { SyllabusTracker } from './components/SyllabusTracker/SyllabusTracker';
import { AcademicProjectInfo } from './components/AcademicInfo/AcademicProjectInfo';
import { HowToPlay } from './components/HowToPlay/HowToPlay';
import { SettingsModal } from './components/Settings/SettingsModal';

export const App: React.FC = () => {
  const [saveData, setSaveData] = useState<PlayerSaveData>(loadSaveData);
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('main_menu');
  const [activeMissionId, setActiveMissionId] = useState<number>(1);
  const [liveState, setLiveState] = useState<LiveSimulationState | null>(null);
  const [missionResult, setMissionResult] = useState<MissionResultStats | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  // Sync audio FX settings
  useEffect(() => {
    soundFX.enabled = saveData.soundEnabled;
    soundFX.volume = saveData.soundVolume;
  }, [saveData.soundEnabled, saveData.soundVolume]);

  const updateSave = (updater: (prev: PlayerSaveData) => PlayerSaveData) => {
    setSaveData(prev => {
      const next = updater(prev);
      writeSaveData(next);
      return next;
    });
  };

  // Sound FX Handlers
  const handleToggleSound = () => {
    updateSave(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleChangeVolume = (vol: number) => {
    updateSave(prev => ({ ...prev, soundVolume: vol }));
  };

  const handleResetSaveData = () => {
    const empty: PlayerSaveData = {
      highestUnlockedMission: 1,
      missionHighScores: {},
      missionRatings: {},
      achievements: [],
      soundEnabled: true,
      soundVolume: 0.5
    };
    writeSaveData(empty);
    setSaveData(empty);
    setActiveMissionId(1);
    setLiveState(null);
    setCurrentScreen('main_menu');
  };

  // Mission Navigation Flow
  const handleSelectMission = (mId: number) => {
    setActiveMissionId(mId);
    setCurrentScreen('mission_prep');
  };

  const handleLaunchMission = (drones: DroneVehicle[], packages: PackageItem[]) => {
    soundFX.playLaunch();
    const mission = CAMPAIGN_MISSIONS.find(m => m.id === activeMissionId) || CAMPAIGN_MISSIONS[0];

    const newSimState: LiveSimulationState = {
      ...createInitialSimulationState(activeMissionId),
      mission,
      drones,
      packages,
      isPaused: false
    };

    setLiveState(newSimState);
    setCurrentScreen('gameplay');
  };

  const handleMissionComplete = (result: MissionResultStats) => {
    setMissionResult(result);
    setCurrentScreen('mission_results');

    // Update player save if completed successfully
    if (result.rating !== 'Failed') {
      updateSave(prev => {
        const nextUnlocked = Math.max(prev.highestUnlockedMission, activeMissionId + 1);
        const currentBest = prev.missionHighScores[activeMissionId] || 0;
        const newBest = Math.max(currentBest, result.finalScore);

        return {
          ...prev,
          highestUnlockedMission: Math.min(6, nextUnlocked),
          missionHighScores: {
            ...prev.missionHighScores,
            [activeMissionId]: newBest
          },
          missionRatings: {
            ...prev.missionRatings,
            [activeMissionId]: result.rating
          },
          achievements: Array.from(new Set([...prev.achievements, ...result.achievements]))
        };
      });
    }
  };

  const currentMission = CAMPAIGN_MISSIONS.find(m => m.id === activeMissionId) || CAMPAIGN_MISSIONS[0];

  return (
    <div className="min-h-screen bg-gray-950 text-slate-100 flex flex-col">
      {/* Top HUD Navigation Bar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        activeMissionId={liveState ? activeMissionId : null}
        isInSimulation={currentScreen === 'gameplay'}
        soundEnabled={saveData.soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSettings={() => setShowSettings(true)}
      />

      {/* Screen Routing */}
      <main className="flex-1 w-full flex flex-col">
        {currentScreen === 'main_menu' && (
          <MainMenu
            onNavigate={setCurrentScreen}
            hasSaveData={saveData.highestUnlockedMission > 1 || Object.keys(saveData.missionRatings).length > 0}
            onStartNewGame={() => {
              setActiveMissionId(1);
              setCurrentScreen('mission_prep');
            }}
            onContinueGame={() => {
              setActiveMissionId(saveData.highestUnlockedMission);
              setCurrentScreen('mission_select');
            }}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}

        {currentScreen === 'galaxy_map' && (
          <GalaxyMapScreen
            onStartMission={handleSelectMission}
            drones={liveState?.drones}
          />
        )}

        {currentScreen === 'mission_select' && (
          <MissionSelection
            unlockedMissionMax={saveData.highestUnlockedMission}
            missionRatings={saveData.missionRatings}
            missionHighScores={saveData.missionHighScores}
            onSelectMission={handleSelectMission}
          />
        )}

        {currentScreen === 'mission_prep' && (
          <MissionPreparation
            mission={currentMission}
            onLaunchMission={handleLaunchMission}
            onBackToMissions={() => setCurrentScreen('mission_select')}
          />
        )}

        {currentScreen === 'gameplay' && (
          <LiveGameplay
            missionId={activeMissionId}
            initialState={liveState || undefined}
            onMissionComplete={handleMissionComplete}
            onAbortMission={() => {
              setLiveState(null);
              setCurrentScreen('mission_select');
            }}
          />
        )}

        {currentScreen === 'mission_results' && missionResult && (
          <MissionResults
            result={missionResult}
            onRetry={() => setCurrentScreen('mission_prep')}
            onReturnToMap={() => setCurrentScreen('galaxy_map')}
            onNextMission={() => {
              setActiveMissionId(prev => Math.min(6, prev + 1));
              setCurrentScreen('mission_prep');
            }}
            hasNextMission={activeMissionId < 6 && missionResult.rating !== 'Failed'}
          />
        )}

        {currentScreen === 'syllabus_tracker' && <SyllabusTracker />}

        {currentScreen === 'academic_info' && <AcademicProjectInfo />}

        {currentScreen === 'how_to_play' && (
          <HowToPlay
            onStartGame={() => {
              setActiveMissionId(1);
              setCurrentScreen('mission_prep');
            }}
          />
        )}
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          soundEnabled={saveData.soundEnabled}
          soundVolume={saveData.soundVolume}
          onToggleSound={handleToggleSound}
          onChangeVolume={handleChangeVolume}
          onResetSaveData={handleResetSaveData}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
};

