import React, { useContext, useEffect, useRef, useState } from 'react';
import { Alert, Dimensions } from 'react-native';
import { useUniversalState } from '../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../Config';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const {stationData, setStationData, images, setImages, updateStations, isConnected} = useUniversalState()
  const [leaving, setLeaving] = useState(false);
  const [curStation, setCurStation] = useState({});
  const [page, setPage] = useState(0);
  const stationDataRef = useRef(null);
  stationDataRef.current = stationData;
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');
  const [map, setMap] = useState(true);
  const [projectName, setProjectName] = useState('');
  const [uploadProjectID, setUploadProjectID] = useState('');
  const [selectUploadStation, setSelectUploadStation] = useState(true);
  const [uploadState, setUploadState] = useState('auto');
  const [showMainNav, setShowMainNav] = useState(true);
  const [openingShowed, setOpeningShowed] = useState(false);
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('');
  const { projectID, stationID } = useUniversalState();
  const stationIDRef = useRef(null);
  stationIDRef.current = stationID;
  const {isInternetReachable} = useNetInfo();

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;

  const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;

  const getStations = async (passedStationID = stationID) => {
    const projObj = await updateStations(projectID)
    if (passedStationID.length > 0) {
      const cur = projObj.filter((station) => station.stationID === passedStationID)[0];
      // console.log("STATION LOG", cur.stationData["2023-12-06"].N);
      setCurStation(cur);
      setDate1(Object.keys(cur.stationData)[0]);
    }
    return projObj;
  };

  useEffect(() => {
    getStations();
  }, [stationID]);


  // const handleOffline = async (state) => {
  //   if (!state) {
  //     Alert.alert(
  //       `${JSON.stringify(stationID)}`,
  //       `${JSON.stringify(omnibarSelectionState)}`,
  //       [
  //         {
  //           text: 'OK',
  //           onPress: () => {},
  //         },
  //       ],
  //       { cancelable: false }
  //     );
  //     const projObj = await getStations();
  //     const station = projObj.find((station) => station.stationID === stationID)
  //     if (stationID && Object.keys(station.stationData).length !== 0) {
  //       setOmnibarSelectionState('gallery');
  //     }
  //   }

  // }
  // useEffect(() => {
  //   handleOffline(isInternetReachable)
  // }, [isInternetReachable])
  return (
    <GlobalContext.Provider
      value={{
        stationIDRef,
        stationData,
        stationDataRef,
        curStation,
        date1,
        date2,
        page,
        map,
        images,
        projectName,
        omnibarSelectionState,
        deviceHeight,
        deviceWidth,
        leaving,
        uploadState,
        selectUploadStation,
        uploadProjectID,
        showMainNav,
        openingShowed,
        setOpeningShowed,
        setShowMainNav,
        setUploadProjectID,
        setSelectUploadStation,
        setUploadState,
        setLeaving,
        setOmnibarSelectionState,
        setProjectName,
        setImages,
        setMap,
        getStations,
        setPage,
        setDate1,
        setDate2,
        setCurStation,
        setStationData,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
