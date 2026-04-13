/**
 * 화면 이름 상수 모음
 * 문자열을 직접 사용하지 않고 상수로 관리해 오타를 방지한다.
 */

export const Routes = {
  // HomeStack
  HOME: 'Home',
  ADD_TASK: 'AddTask',
} as const;

/**
 * HomeStack의 화면 파라미터 타입 정의
 * React Navigation의 타입 안전성을 위해 각 화면의 파라미터를 명시한다.
 */
export type HomeStackParamList = {
  [Routes.HOME]: undefined;
  [Routes.ADD_TASK]: undefined;
};
