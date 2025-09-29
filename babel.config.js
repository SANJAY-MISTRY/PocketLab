module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Reanimated v4 auto-injects react-native-worklets/plugin internally
      'react-native-reanimated/plugin',
    ],
  };
};
