/**
 * 테마 Context Provider
 * 시스템 다크모드 설정을 감지하고, 앱 전체에 테마를 주입한다.
 * useTheme() 훅을 통해 하위 컴포넌트에서 현재 테마 색상에 접근한다.
 */

import React, { createContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme } from '@/constants/theme';
import type { Theme } from '@/constants/theme';

export const ThemeContext = createContext<Theme>(lightTheme);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps): React.JSX.Element {
  const colorScheme = useColorScheme();

  /** 시스템 설정에 따라 light/dark 테마를 자동 전환한다 */
  const theme = useMemo(
    () => (colorScheme === 'dark' ? darkTheme : lightTheme),
    [colorScheme],
  );

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}
