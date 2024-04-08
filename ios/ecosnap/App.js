import React, { useCallback, useEffect, useState } from 'react';
import { Dimensions, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import MainNav from './MainNav';
import { useGlobalState } from './Context';
import Upload from './Upload';
import Gallery from './Gallery';
import MapComponent from './MapComponent';
import Export from './Export';
import Opening from './Opening';
import { useUniversalState } from '../Context';
import RefreshContainer from '../RefreshContainer';

function App() {
  const { stationID } = useUniversalState();
  const { omnibarSelectionState, deviceHeight, deviceWidth, getStations, setOmnibarSelectionState, showMainNav, setOpeningShowed, setShowMainNav } = useGlobalState();
  const [refreshing, setRefreshing] = useState(false);

  const hasPictures = async () => {
    const stations = await getStations(stationID);
    const station = stations.filter((station) => station.stationID === stationID)[0];
    if (!Object.keys(station.stationData).length) {
      setOmnibarSelectionState('open');
      setShowMainNav(false);
      setOpeningShowed(true);
    } else {
      setOmnibarSelectionState('gallery');
    }
  };
  useEffect(() => {
    hasPictures();
  }, []);



  const handleRefresh = async () => {
      await getStations(stationID);
  }

  const render = () => {
    switch (omnibarSelectionState) {
      case 'upload':
        return <Upload />;
      case 'gallery':
        return <Gallery />;
      case 'map':
        return <MapComponent />;
      case 'export':
        return <Export />;
      case 'open':
        return <Opening />;
    }
  };
  return (
    <>
      {/* {page === 0 ? <LoadingPage /> : <Project />} */}
      {/* <div id="export"></div> */}
    <RefreshContainer onRefresh={handleRefresh}>
      <View style={{ width: deviceWidth, height: deviceHeight }}>
        {render()}
        <MainNav />
      </View>
    </RefreshContainer>
    </>
  );
}

export default App;
