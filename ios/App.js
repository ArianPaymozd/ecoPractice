import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Keyboard, Pressable, StyleSheet, Text, TouchableWithoutFeedback, View, TextInput, RefreshControl, ScrollView } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import Ecosphere from './ecosphere/Ecosphere';
import * as Font from 'expo-font';
import Ecosnap from './ecosnap';
import JoinOrg from './JoinOrg';
import { ContextProvider, useUniversalState } from './Context';
import RenderApp from './RenderApp';
import BufferScreen from './BufferScreen';
import PopupMessage from './PopupMessage';
import Syncing from './Syncing';
import OfflineMessage from './OfflineMessage';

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
    flex: 1,
    backgroundColor: '#1E1E1E',
  },
});
