/**
 * 현재 테마에 접근하는 커스텀 훅
 * ThemeProvider 하위에서 호출하면 현재 활성화된 테마(light/dark)를 반환한다.
 */

import { useContext } from 'react';
import { ThemeContext } from '@/app/providers/ThemeProvider';
import type { Theme } from '@/constants/theme';

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
