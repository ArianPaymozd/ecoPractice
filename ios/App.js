import React, { useEffect, useCallback } from 'react';
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback, View, TextInput } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import JoinOrg from './universalComponents/JoinOrg';
import { ContextProvider } from './Context';
import RenderApp from './RenderApp';
import BufferScreen from './universalComponents/BufferScreen';
import PopupMessage from './universalComponents/PopupMessage';
import Syncing from './universalComponents/Syncing';
import OfflineMessage from './universalComponents/OfflineMessage';
import {StatusBar} from 'expo-status-bar'

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Italic': require('./assets/fonts/Poppins-Italic.ttf'),
    'Lato-Regular': require('./assets/fonts/Lato-Regular.ttf'),
  });

  useEffect(() => {
    async function changeScreenOrientation() {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    }
    changeScreenOrientation();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // if (fontError) {
  //   console.error('Error loading fonts:', fontError);
  // }

  return (
    <ContextProvider>
      <StatusBar translucent={true} />
      <View style={styles.container} onLayout={onLayoutRootView}>
        <JoinOrg />
        <RenderApp />
        <BufferScreen />
        <PopupMessage />
        <OfflineMessage />
        <Syncing />
      </View>
    </ContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E1E1E',
    flex: 1,
  },
});
