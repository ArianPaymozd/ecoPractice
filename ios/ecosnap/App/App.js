import React from 'react';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import MainNav from '../MainNav/MainNav';
import { useGlobalState } from '../Context';
import RefreshContainer from '../../universalComponents/RefreshContainer';
import useAppHelpers from './useAppHelpers';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';

const App =  gestureHandlerRootHOC(() => {
  const {
    deviceHeight,
    deviceWidth,
    omnibarSelectionState,
  } = useGlobalState();

  const {
    handleRefresh,
    render
  } = useAppHelpers()


  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <>
      {omnibarSelectionState !== "map" && 
        <RefreshContainer onRefresh={handleRefresh}>
          <View style={{ width: deviceWidth, height: deviceHeight }}>
            {render()}
            <MainNav />
          </View>
        </RefreshContainer>
      }
      {omnibarSelectionState === "map" && 
          <View style={{ width: deviceWidth, height: deviceHeight }}>
            {render()}
            <MainNav />
          </View>
      }
      </>
    </TouchableWithoutFeedback>
  );
})

export default App;
