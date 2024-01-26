import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions } from 'react-native';
import { useUniversalState } from '../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const [leaving, setLeaving] = useState(false);
  const [curStation, setCurStation] = useState({});
  const [page, setPage] = useState(0);
  const [relocating, setRelocating] = useState(false);
  const relocatingRef = useRef(null);
  relocatingRef.current = relocating;
  const [stationData, setStationData] = useState({});
  const stationDataRef = useRef(null);
  stationDataRef.current = stationData;
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');
  const [selectingCoord, setSelectingCoord] = useState(false);
  const selectingCoordRef = useRef(null);
  selectingCoordRef.current = stationData;
  const [selectedCoord, setSelectedCoord] = useState([]);
  const [map, setMap] = useState(true);
  const [images, setImages] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [uploadProjectID, setUploadProjectID] = useState('');
  const [selectUploadStation, setSelectUploadStation] = useState(true);
  const [uploadState, setUploadState] = useState('auto');
  const [showMainNav, setShowMainNav] = useState(true);
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('');
  const [featureCollection, setFeatureCollection] = useState({
    type: 'FeatureCollection',
    features: [],
  });
  const { projectID, stationID } = useUniversalState();
  const stationIDRef = useRef(null);
  stationIDRef.current = stationID;

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;

  REACT_APP_BUCKET = 'photostationapp';
  REACT_APP_REGION = 'us-west-1';
  REACT_APP_ACCESS_KEY_ID = 'AKIAR7SMBABK7YSCLHUX';
  REACT_APP_SECRET_ACCESS_KEY = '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';
  REACT_APP_ECOSPHERE_SERVER = 'https://ecoanalytics.org';
  REACT_APP_ECOSPHERE_FRONT = 'https://ecoanalytics.org/dashboard';
  REACT_APP_ECOSNAP_PROXY = 'https://ecoanalytics.org/ecosnap/api';


  const removeDuplicates = async (arr) => {
    const used = {};
    const uniqueArray = [];
    for (const item of arr) {
      if (
        used[item.stationID] &&
        used[item.stationID][item.date] &&
        used[item.stationID][item.date][item.dir] === true
      )
        continue;
      console.log(item.date, item.dir, item.stationID);
      used[item.stationID] = {
        ...used[item.stationID],
        [item.date]: used[stationID] ? {
          ...used[item.stationID][item.date],
          [item.dir]: true,
        } : {
          [item.dir]: true,
        },
      };
      uniqueArray.push(item);
    }
    console.log(used);
    return uniqueArray;
  }

  const getStations = async (renew = false, passedStationID = stationID) => {
    let data = await fetch(`${REACT_APP_ECOSNAP_PROXY}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: projectID,
      }),
    });
    let stationsJson = await data.json();
    let projObj = stationsJson.length ? stationsJson[0].projObj : [];
    let images = stationsJson.length ? stationsJson[0].images : [];
    const features = {
      type: 'FeatureCollection',
      features: [],
    };
    for (const station of projObj) {
      if (!station.coordinates) continue;
      const feature = {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: station.coordinates,
        },
        properties: {
          name: station.stationName,
          id: station.stationID,
        },
      };
      features.features.push(feature);
    }
    if (renew) {
      for (const image of images) {
        const expiration = parseInt(image.image.split('Expires=')[1].split('&')[0]);
        if (Date.now() / 1000 > expiration) {
          await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/renew`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            },
            body: JSON.stringify({ ...image, projectID: await AsyncStorage.getItem('projectID') }),
          });
        }
      }
      data = await fetch(`${REACT_APP_ECOSNAP_PROXY}/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          projectID: await AsyncStorage.getItem('projectID'),
        }),
      });
      stationsJson = await data.json();
      projObj = stationsJson.length ? stationsJson[0].projObj : [];
      images = stationsJson.length ? stationsJson[0].images : [];
    }
    setFeatureCollection(features);
    setStationData(projObj);
    setImages(await removeDuplicates(images));
    if (passedStationID.length > 0) {
      const cur = projObj.filter((station) => station.stationID === passedStationID)[0];
      console.log(cur);
      setCurStation(cur);
      setDate1(Object.keys(cur.stationData)[0]);
    }
    return projObj;
  };

  useEffect(() => {
    getStations();
  }, []);
  return (
    <GlobalContext.Provider
      value={{
        featureCollection,
        stationIDRef,
        stationData,
        stationDataRef,
        curStation,
        date1,
        date2,
        page,
        selectedCoord,
        selectingCoord,
        selectingCoordRef,
        map,
        relocating,
        relocatingRef,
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
        setShowMainNav,
        setUploadProjectID,
        setSelectUploadStation,
        setUploadState,
        setLeaving,
        setOmnibarSelectionState,
        setProjectName,
        setImages,
        setRelocating,
        setMap,
        setSelectedCoord,
        setSelectingCoord,
        getStations,
        setPage,
        setDate1,
        setDate2,
        setCurStation,
        setStationData,
        setFeatureCollection,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
