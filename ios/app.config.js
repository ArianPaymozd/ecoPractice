module.exports = ({ config }) => {
  return {
    ...config,
    ios: {
      associatedDomains: ["applinks:expo.dev"],
      supportsTablet: true,
      requireFullScreen: true,
      buildNumber: "1.0.2",
      bundleIdentifier: "com.ecoanalytics.ecoanalytics",
      infoPlist: {
        NSMotionUsageDescription: "Allow ecoAnalytics to access your device motion.",
        NSPhotoLibraryUsageDescription: "Allow $(PRODUCT_NAME) to access your photos",
        NSPhotoLibraryAddUsageDescription: "Allow $(PRODUCT_NAME) to save photos",
        NSCameraUsageDescription: "Allow $(PRODUCT_NAME) to use your camera",
        NSMicrophoneUsageDescription: "Allow $(PRODUCT_NAME) to use your microphone"
      }
    },
  };
};