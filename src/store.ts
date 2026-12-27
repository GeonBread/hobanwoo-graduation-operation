import { create } from 'zustand';
import { GameMode, GameState, GameSettings, ShipColor, ShipStyle } from './types';

interface AppState {
  gameState: GameState;
  setGameState: (state: GameState) => void;

  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  
  score: number;
  setScore: (score: number | ((prev: number) => number)) => void;
  
  shipColor: ShipColor;
  setShipColor: (color: ShipColor) => void;

  shipStyle: ShipStyle;
  setShipStyle: (style: ShipStyle) => void;
  
  settings: GameSettings;
  updateSettings: (settings: Partial<GameSettings>) => void;
}

// 이전 버전의 개인 기록만 정리하고 설정과 스토리 진행도는 유지한다.
localStorage.removeItem("retro_shooter_stats");

const DEFAULT_SETTINGS: GameSettings = {
  bgmVolume: 0.5,
  sfxVolume: 0.8,
  playerShootVolume: 1,
  enemyHitVolume: 1,
  itemVolume: 1,
  notifications: true
};

const getInitialSettings = (): GameSettings => {
  const saved = localStorage.getItem('retro_shooter_settings_v1');
  if (saved) {
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {}
  }
  return DEFAULT_SETTINGS;
};

export const useAppStore = create<AppState>((set) => ({
  gameState: 'MENU',
  setGameState: (gameState) => set({ gameState }),

  gameMode: 'arcade',
  setGameMode: (gameMode) => set({ gameMode }),
  
  score: 0,
  setScore: (scoreUpdater) => set((state) => {
    const newScore = typeof scoreUpdater === 'function' ? scoreUpdater(state.score) : scoreUpdater;
    return { score: newScore };
  }),
  
  shipColor: 'blue',
  setShipColor: (shipColor) => set({ shipColor }),

  shipStyle: (localStorage.getItem('retro_shooter_ship_style') as ShipStyle | null) || 'science',
  setShipStyle: (shipStyle) => {
    localStorage.setItem('retro_shooter_ship_style', shipStyle);
    set({ shipStyle });
  },
  
  settings: getInitialSettings(),
  updateSettings: (newSettings) => set((state) => {
    const settings = { ...state.settings, ...newSettings };
    localStorage.setItem('retro_shooter_settings_v1', JSON.stringify(settings));
    return { settings };
  }),
}));
