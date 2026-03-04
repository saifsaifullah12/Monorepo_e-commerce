const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require('nativewind/metro');

const root = path.resolve(__dirname, '../../');

const config = {
    watchFolders: [
        path.resolve(__dirname, '../../node_modules'),
        path.resolve(__dirname, '../../packages'),
    ],
    resolver: {
        nodeModulesPaths: [
            path.resolve(__dirname, 'node_modules'),
            path.resolve(root, 'node_modules'),
        ],
        blockList: [
            /.*\/android\/.*/,
            /.*\/ios\/.*/,
        ]
    }
};

module.exports = withNativeWind(
    mergeConfig(getDefaultConfig(__dirname), config),
    { input: './global.css' }
);
