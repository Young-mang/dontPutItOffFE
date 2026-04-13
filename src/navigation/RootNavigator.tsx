/**
 * 루트 네비게이터
 * 전체 네비게이션 트리의 최상위 구조를 정의한다.
 * MVP v1.0에서는 HomeStack 하나만 포함한다.
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import HomeStack from './HomeStack';

export default function RootNavigator(): React.JSX.Element {
  return (
    <NavigationContainer>
      <HomeStack />
    </NavigationContainer>
  );
}
