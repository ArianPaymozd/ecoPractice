import React from 'react';
import { Dimensions, Text, View } from 'react-native';
import MainNav from './MainNav';
import { useGlobalState } from './Context';
import Upload from './Upload';

function App() {
  const {omnibarSelectionState, deviceHeight, deviceWidth} = useGlobalState()

  const render = () => {
    switch (omnibarSelectionState) {
      case "upload":
        return <Upload />
    }
  }
  return (
    <>
      {/* {page === 0 ? <LoadingPage /> : <Project />} */}
      {/* <div id="export"></div> */}
      <View style={{width: deviceWidth, height: deviceHeight}}>
        {render()}
        <MainNav />
      </View>
    </>
  );
}

export default App;
