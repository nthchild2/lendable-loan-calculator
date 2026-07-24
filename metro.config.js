const { getDefaultConfig } = require("expo/metro-config");
const exclusionList = require("metro-config/private/defaults/exclusionList").default;

const config = getDefaultConfig(__dirname);

// expo-router scans every file under app/ to check for routes, which would
// otherwise pull *.test.ts(x) files into the app bundle and crash at runtime
// (jest globals like `expect` don't exist outside of jest).
config.resolver.blockList = exclusionList([/\.test\.tsx?$/]);

module.exports = config;
