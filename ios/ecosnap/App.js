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
  const { stationID, setBuffering, updateStations, projectID } = useUniversalState();
  const { omnibarSelectionState, deviceHeight, deviceWidth, getStations, setOmnibarSelectionState, setOpeningShowed, setShowMainNav, setCurStation, setDate1 } = useGlobalState();

  const hasPictures = async () => {
    setBuffering(true);
    const stations = await getStations(stationID);
    const station = stations.filter((station) => station.stationID === stationID)[0];
    if (!Object.keys(station.stationData).length) {
      setOmnibarSelectionState('open');
      setShowMainNav(false);
      setOpeningShowed(true);
    } else {
      setOmnibarSelectionState('gallery');
    }
    setBuffering(false);
  };
  useEffect(() => {
    hasPictures();
  }, []);



  const handleRefresh = async () => {
    const projObj = await updateStations(projectID, true)
    if (stationID.length > 0) {
      const cur = projObj.filter((station) => station.stationID === stationID)[0];
      // console.log("STATION LOG", cur.stationData["2023-12-06"].N);
      setCurStation(cur);
      setDate1(Object.keys(cur.stationData)[0]);
    }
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
