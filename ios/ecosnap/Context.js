import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions } from 'react-native';
import { useUniversalState } from '../Context';
import { useDispatch } from 'react-redux';
import { replaceStationID } from '../slices/globalDataSlice';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const { stationData, images, updateStations, deviceHeight, deviceWidth, projectName } = useUniversalState();
  const [leaving, setLeaving] = useState(false);
  const [curStation, setCurStation] = useState({});
  const [curImages, setCurImages] = useState([]);
  const [page, setPage] = useState(0);
  const stationDataRef = useRef(null);
  stationDataRef.current = stationData;
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');
  const [map, setMap] = useState(true);
  const [uploadProjectID, setUploadProjectID] = useState('');
  const [selectUploadStation, setSelectUploadStation] = useState(true);
  const [uploadState, setUploadState] = useState('auto');
  const [showMainNav, setShowMainNav] = useState(true);
  const [openingShowed, setOpeningShowed] = useState(false);
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('');
  const { projectID, stationID } = useUniversalState();
  const stationIDRef = useRef(null);
  stationIDRef.current = stationID;

  const dispatch = useDispatch();


  const dirInfo = {
    8: [
      { label: 'North', value: 'N' },
      { label: 'Northeast', value: 'NE' },
      { label: 'East', value: 'E' },
      { label: 'Southeast', value: 'SE' },
      { label: 'South', value: 'S' },
      { label: 'Southwest', value: 'SW' },
      { label: 'West', value: 'W' },
      { label: 'Northwest', value: 'NW' },
    ],
    4: [
      { label: 'North', value: 'N' },
      { label: 'East', value: 'E' },
      { label: 'South', value: 'S' },
      { label: 'West', value: 'W' },
    ],  
  }

  const getStations = async (passedStationID = stationID, setDate = true) => {
    const {stations, images} = await updateStations(projectID);
    console.log("PROJECT ID", projectID);
    if (passedStationID.length > 0) {
      const cur = stations.find((station) => station.stationID === passedStationID);
      const curImgs = images.filter((image) => image.stationID === passedStationID);
      dispatch(replaceStationID(passedStationID));
      if (cur && curImgs.length && cur !== undefined) {
        setCurStation(cur);
        setCurImages(curImgs);
      }
      if (setDate && curImgs.length) setDate1(curImgs[0].date);
    }
    return stations;
  };

  useEffect(() => {
    getStations();
  }, [stationID]);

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
        curImages,
        dirInfo,
        setCurImages,
        setOpeningShowed,
        setShowMainNav,
        setUploadProjectID,
        setSelectUploadStation,
        setUploadState,
        setLeaving,
        setOmnibarSelectionState,
        setMap,
        getStations,
        setPage,
        setDate1,
        setDate2,
        setCurStation,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
