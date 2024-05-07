import React, { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback, View, TextInput, StatusBar } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as Font from 'expo-font';
import JoinOrg from './universalComponents/JoinOrg';
import { ContextProvider } from './Context';
import RenderApp from './RenderApp';
import BufferScreen from './universalComponents/BufferScreen';
import PopupMessage from './universalComponents/PopupMessage';
import Syncing from './universalComponents/Syncing';
import OfflineMessage from './universalComponents/OfflineMessage';
import { Status } from '@stripe/stripe-react-native/lib/typescript/src/types/PaymentIntent';

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

export default function App() {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    async function changeScreenOrientation() {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    }

    changeScreenOrientation();
  }, []);

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
        'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
        'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
        'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
        'Poppins-Italic': require('./assets/fonts/Poppins-Italic.ttf'),
        'Lato-Regular': require('./assets/fonts/Lato-Regular.ttf'),
      });
      setFontLoaded(true);
    }

    loadFonts();
  }, []);

  if (!fontLoaded) {
    return <View />; // Return loading screen or a spinner here maybe?
  }

  return (
    <ContextProvider>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <JoinOrg />
          <RenderApp />
          <BufferScreen />
          <PopupMessage />
          <OfflineMessage />
          <Syncing />
        </View>
      </TouchableWithoutFeedback>
    </ContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -StatusBar.currentHeight,
    left: 0,
    backgroundColor: '#1E1E1E',
  },
});
