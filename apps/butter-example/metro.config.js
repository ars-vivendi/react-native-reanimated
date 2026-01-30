const { getDefaultConfig } = require('expo/metro-config');
const {
  wrapWithReanimatedMetroConfig,
} = require('@ars-vivendi/react-native-reanimated/metro-config');
const { getMonorepoMetroOptions } = require('../../scripts/metro');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

// Monorepo setup
const monorepoRoot = path.resolve(__dirname, '../..');
const appsRoot = path.resolve(monorepoRoot, 'apps');
const reanimatedPath = path.resolve(monorepoRoot, 'packages', 'react-native-reanimated');
const workletsPath = path.resolve(monorepoRoot, 'packages', 'react-native-worklets');

// Get monorepo metro options for common modules
const modulesToFilter = ['react', 'react-native'];
const { blockList, extraNodeModules } = getMonorepoMetroOptions(
  modulesToFilter,
  __dirname,
  defaultConfig
);

// Add workspace packages to extraNodeModules
extraNodeModules['react-native-reanimated'] = reanimatedPath;
extraNodeModules['@ars-vivendi/react-native-reanimated'] = reanimatedPath;
extraNodeModules['react-native-worklets'] = workletsPath;

defaultConfig.watchFolders = [monorepoRoot, appsRoot];
defaultConfig.resolver.blockList = blockList;
defaultConfig.resolver.extraNodeModules = extraNodeModules;
defaultConfig.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

module.exports = wrapWithReanimatedMetroConfig(defaultConfig);
