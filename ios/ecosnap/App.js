import React, { useEffect } from 'react';
import { Dimensions, Text, View } from 'react-native';
import MainNav from './MainNav';
import { useGlobalState } from './Context';
import Upload from './Upload';
import Gallery from './Gallery';
import MapComponent from './MapComponent';
import Export from './Export';
import Opening from './Opening';
import { useUniversalState } from '../Context';

function App() {
  const { stationID } = useUniversalState();
  const { omnibarSelectionState, deviceHeight, deviceWidth, getStations, setOmnibarSelectionState, showMainNav, setOpeningShowed, setShowMainNav } =
    useGlobalState();
  const hasPictures = async () => {
    const stations = await getStations(false, stationID);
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
      <View style={{ width: deviceWidth, height: deviceHeight }}>
        {render()}
        {showMainNav ?
          <MainNav />
        : null}
      </View>
    </>
  );
}

export default App;
