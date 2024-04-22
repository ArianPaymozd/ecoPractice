import React from 'react';
import { View } from 'react-native';
import MainNav from '../MainNav/MainNav';
import { useGlobalState } from '../Context';
import RefreshContainer from '../../universalComponents/RefreshContainer';
import useAppHelpers from './useAppHelpers';

function App() {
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
}

export default App;
