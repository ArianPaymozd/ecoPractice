import React from 'react';
import { Dimensions, Text, View } from 'react-native';
import MainNav from './MainNav';
import { useGlobalState } from './Context';
import Upload from './Upload';
import Gallery from './Gallery';
import MapComponent from './MapComponent';
import Export from './Export';

function App() {
  const {omnibarSelectionState, deviceHeight, deviceWidth} = useGlobalState()

  const render = () => {
    switch (omnibarSelectionState) {
      case "upload":
        return <Upload />
      case "gallery":
        return <Gallery />
      case "map":
        return <MapComponent />
      case "export":
        return <Export />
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
