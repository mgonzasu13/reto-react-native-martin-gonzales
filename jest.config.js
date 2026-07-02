module.exports = {
  preset: 'jest-expo',
  testMatch: ['**/__tests__/**/*.test.ts?(x)'],
  clearMocks: true,
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo|expo-.*|@expo(nent)?/.*|@expo/.*|@react-navigation/.*|react-native-.*|@reduxjs/toolkit|react-redux|redux|immer|reselect|@standard-schema)/)',
  ],
};
