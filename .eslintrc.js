module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: { jsx: true },
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  plugins: [
    '@typescript-eslint',
    'react',
    'react-native',
    'react-hooks',
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
  ],
  settings: {
    react: { version: 'detect' },
  },
  env: {
    'react-native/react-native': true,
  },
  rules: {
    // React 17+ JSX Transform — import React 없어도 됨
    'react/react-in-jsx-scope': 'off',
    // any 타입 경고
    '@typescript-eslint/no-explicit-any': 'warn',
    // 미사용 변수 경고 (언더스코어 prefix는 허용)
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // React Native 인라인 스타일 경고
    'react-native/no-inline-styles': 'warn',
    // StyleSheet 미등록 색상 경고
    'react-native/no-color-literals': 'warn',
  },
  ignorePatterns: ['node_modules/', 'android/', 'ios/'],
};
