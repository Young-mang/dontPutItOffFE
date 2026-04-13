/**
 * 앱 진입점 컴포넌트
 * 전역 Provider를 조합하고 RootNavigator를 렌더링한다.
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from '@/navigation/RootNavigator';

export default function App(): React.JSX.Element {
  return (
    <>
      <RootNavigator />
      <StatusBar style="auto" />
    </>
  );
}
