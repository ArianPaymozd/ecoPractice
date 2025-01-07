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
import Alert from './ecoUI/Alert';
import {StatusBar} from 'expo-status-bar'
import store from './store'
import { Provider } from 'react-redux'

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
    'Calibri': require('./assets/fonts/calibri.ttf'),
    'Calibri-Bold': require('./assets/fonts/calibri-bold.ttf'),
    'Calibri-Italic': require('./assets/fonts/calibri-italic.ttf'),
    'Calibri-Bold-Italic': require('./assets/fonts/calibri-bold-italic.ttf'),
    'Aptos': require('./assets/fonts/aptos-regular.ttf'),
    'Aptos-Bold': require('./assets/fonts/aptos-bold.ttf'),
    'Aptos-Italic': require('./assets/fonts/aptos-italic.ttf'),
    'Aptos-Bold-Italic': require('./assets/fonts/aptos-bold-italic.ttf'),
    'Roboto': require('./assets/fonts/roboto-mono-regular.ttf'),
    'Roboto-Bold': require('./assets/fonts/roboto-mono-bold.ttf'),
    'Roboto-Italic': require('./assets/fonts/roboto-mono-italic.ttf'),
    'Roboto-Bold-Italic': require('./assets/fonts/roboto-mono-bold-italic.ttf'),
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
    <Provider store={store}>
      <ContextProvider>
        <StatusBar translucent={true} />
        <View style={styles.container} onLayout={onLayoutRootView}>
          <JoinOrg />
          <RenderApp />
          <BufferScreen />
          <PopupMessage />
          <Alert subtext={'No internet connection. Entering offline mode. Your changes will be saved locally.'} />
          <Syncing />
        </View>
      </ContextProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E1E1E',
    flex: 1,
  },
});
