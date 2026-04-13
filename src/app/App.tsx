/**
 * 앱 진입점 컴포넌트
 * 전역 Provider를 조합하고 Navigator를 렌더링한다.
 * MVP v1.0에서는 기본 UI만 표시하며, Navigator 연결은 Phase 4에서 추가된다.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text>DontPutItOff</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
