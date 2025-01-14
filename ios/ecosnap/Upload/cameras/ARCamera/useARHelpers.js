import { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';
import * as ScreenOrientation from 'expo-screen-orientation';
import { Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { displayBufferProgress, editBufferProgress, hideBufferProgress, startBuffering, stopBuffering } from '../../../../slices/globalValuesSlice';

const useARHelpers = (useUploadHelpers) => {

  // CONTEXT VALUES
  const {
    stationData,
    bufferProgress
  } = useUniversalState();
  const { 
    uploadProjectID
   } = useGlobalState();

  const {
    selectedStation,
    setCameraState,


    styles
  } = useUploadHelpers

  const dispatch = useDispatch();
  
  
  
  // STATE VALUES
  const [moved, setMoved] = useState(false);
  const [userPos, setUserPos] = useState(null);
  const [positionGathered, setPositionGathered] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [pos, setPos] = useState([0, 1, 2]);
  const [showCircle, setShowCircle] = useState(false);
  const [distance, setDistance] = useState([]);

  
  
  
  
  // REFS
  const navigatorRef = useRef(null);
  const mapRef = useRef(null);
  const posRef = useRef(null);
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    getUserPosition();
  }, []);

  useEffect(() => {
    // getLocation()
    const subscription = getUserPos();
    return async () => (await subscription).remove();
  }, [JSON.stringify(pos)]);
  
  
  
  
  
  // FUNCTIONS
  const zoomToStations = () => {
    mapRef.current.fitToCoordinates(
      [
        { latitude: selectedStation.stationLat, longitude: selectedStation.stationLng },
        { latitude: userPos[0], longitude: userPos[1] },
      ],
      {
        animated: true,
        edgePadding: {
          top: 240,
          right: 40,
          bottom: 140,
          left: 40,
        },
      }
    );
  };

  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
  };

  const getUserPosition = async () => {
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
    dispatch(displayBufferProgress());
    dispatch(startBuffering());
    const bufferInterval = setInterval(() => {
      dispatch(editBufferProgress(bufferProgress + 0.1));
    }, 1000);
    await getLocation();
    let latLngQueue = [];
    const maxObservations = 50;
    const subscription = Location.watchPositionAsync({ accuracy: 6, distanceInterval: 0 }, (pos) => {
      const coords = pos.coords;
      latLngQueue.push({ latitude: coords.latitude, longitude: coords.longitude });
      if (latLngQueue.length > maxObservations) {
        latLngQueue.shift();
      }
    });

    setTimeout(async () => {
      (await subscription).remove;

      let latWeightedSum = 0;
      let lngWeightedSum = 0;

      for (let i = 1; i < latLngQueue.length; i++) {
        latWeightedSum += latLngQueue[i].latitude;
        lngWeightedSum += latLngQueue[i].longitude;
      }
      const avgLat = latWeightedSum / (latLngQueue.length - 1);
      const avgLng = lngWeightedSum / (latLngQueue.length - 1);
      transformGpsToAR([avgLat, avgLng]);

      setUserPos([avgLat, avgLng]);
      setPositionGathered(true);
      clearInterval(bufferInterval);
      dispatch(hideBufferProgress());
      dispatch(stopBuffering());
      dispatch(editBufferProgress(0));
    }, 10000);
  };

  const getUserPos = async () => {
    const subscription = await Location.watchPositionAsync({ accuracy: 6, distanceInterval: 1 }, (value) => {
      const latMobile = value.coords.latitude;
      const longMobile = value.coords.longitude;
      const latObj = selectedStation.stationLat;
      const longObj = selectedStation.stationLng;
      const longDiff = longMobile - longObj;
      const latDiff = latMobile - latObj;
      const x = (longDiff / 0.00000001) * 0.001;
      const z = (latDiff / 0.00000001) * 0.001;
      if (pos[1] === 0 && (x !== pos[0] || z !== pos[2])) setMoved(true);
      setDistance([x, z]);
      if (Math.abs(x) <= 5 && Math.abs(z) <= 5) {
        setShowCircle(true);
        setShowButton(true);
      } else {
        setShowCircle(false);
        setShowButton(false);
      }
    });
    return subscription;
  };

  const transformGpsToAR = (userPos) => {
    const latObj = selectedStation.stationLat;
    const longObj = selectedStation.stationLng;
    const latMobile = userPos[0];
    const longMobile = userPos[1];
    const longDiff = longMobile - longObj;
    const latDiff = latMobile - latObj;
    const x = (longDiff / 0.00000001) * 0.001;
    const z = (latDiff / 0.00000001) * 0.001;

    setPos([-x, -2, z]);
  };

  async function onInitialized(state) {
    if (state === 2) {
      transformGpsToAR();
    }
  }


    
  
  
  
  
  // HANDLERS

  const handleConfirmStation = async () => {
    if (Platform.OS === 'ios') {
      setCameraState('pam');
    } else {
      setTimeout(() => {
        setCameraState('pam');
      }, 500);
    }
  }
    
  
  
  
  
  
    return {
      moved, setMoved,
      userPos, setUserPos,
      positionGathered, setPositionGathered,
      showButton, setShowButton,
      showMap, setShowMap,
      pos, setPos,
      showCircle, setShowCircle,
      distance, setDistance,



      navigatorRef,
      mapRef,
      posRef,



      zoomToStations,
      getLocation,
      getUserPosition,
      getUserPos,
      onInitialized,



      handleConfirmStation
    }
  }
  
  export default useARHelpers;