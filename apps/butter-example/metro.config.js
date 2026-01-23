const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Watch both the project and the reanimated library
config.watchFolders = [workspaceRoot];

// Let Metro resolve packages from both locations
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Ensure we're not picking up extra node_modules from the workspace
config.resolver.disableHierarchicalLookup = true;

module.exports = config;
