module.exports = {
  dependency: {
    platforms: {
      android: {
        // Override the project name so gesture-handler can find us
        // even though our npm package is @ars-vivendi/react-native-reanimated
        projectName: 'react-native-reanimated',
      },
    },
  },
};
