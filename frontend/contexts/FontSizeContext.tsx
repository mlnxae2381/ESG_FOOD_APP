import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type FontSizeLevel = 'small' | 'medium' | 'large' | 'xlarge';

type FontSizeContextType = {
  level: FontSizeLevel;
  scale: number;
  setLevel: (level: FontSizeLevel) => void;
  fontSize: (base: number) => number;
};

const SCALES: Record<FontSizeLevel, number> = {
  small: 0.85,
  medium: 1.0,
  large: 1.15,
  xlarge: 1.3,
};

const LABELS: Record<FontSizeLevel, string> = {
  small: '작게',
  medium: '보통',
  large: '크게',
  xlarge: '아주 크게',
};

export { LABELS as FONT_SIZE_LABELS };

const FontSizeContext = createContext<FontSizeContextType>({
  level: 'medium',
  scale: 1.0,
  setLevel: () => {},
  fontSize: (base) => base,
});

const STORAGE_KEY = '@font_size_level';

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [level, setLevelState] = useState<FontSizeLevel>('medium');

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved && saved in SCALES) {
        setLevelState(saved as FontSizeLevel);
      }
    });
  }, []);

  const setLevel = (newLevel: FontSizeLevel) => {
    setLevelState(newLevel);
    AsyncStorage.setItem(STORAGE_KEY, newLevel);
  };

  const scale = SCALES[level];
  const fontSize = (base: number) => Math.round(base * scale);

  return (
    <FontSizeContext.Provider value={{ level, scale, setLevel, fontSize }}>
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  return useContext(FontSizeContext);
}
