import React from 'react';
import { View } from 'react-native';
import MainNav from '../MainNav/MainNav';
import { useGlobalState } from '../Context';
import RefreshContainer from '../../universalComponents/RefreshContainer';
import useAppHelpers from './useAppHelpers';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';

const App =  gestureHandlerRootHOC(() => {
  const {
    deviceHeight,
    deviceWidth,
  } = useGlobalState();

  const {
    handleRefresh,
    render
  } = useAppHelpers()


  return (
    <RefreshContainer onRefresh={handleRefresh}>
      <View style={{ width: deviceWidth, height: deviceHeight }}>
        {render()}
        <MainNav />
      </View>
    </RefreshContainer>
  );
})

export default App;
