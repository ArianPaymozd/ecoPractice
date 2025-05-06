import { useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../../Context';
import { useGlobalState } from '../Context';
import {  StyleSheet } from 'react-native';

import Config from '../../Config';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../slices/globalValuesSlice';
import { replaceStationID } from '../../slices/globalDataSlice';
import { relocateStationController } from '../LocalData/controllers/stationController';


const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;

const useMapHelpers = () => {

  // CONTEXT VALUES
  const { 
    getStations, 
    setUploadProjectID, 
    setShowMainNav 
  } = useGlobalState();

  const {
    stationData,
    getResponsiveHeight,
    getResponsiveWidth,
    images
  } = useUniversalState();

  const dispatch = useDispatch();
  
  
  
  
  // STATE VALUES
  const [initialLocation, setInitialLocation] = useState({
    lat: 0,
    lng: 0
  });
  const [newLocation, setNewLocation] = useState({
    lat: 0,
    lng: 0
  });
  const [selectedStation, setSelectedStation] = useState(null);
  const [selectedStationImages, setSelectedStationImages] = useState([]);
  const [relocating, setRelocating] = useState(false);
  const [moved, setMoved] = useState(false);
  const [oldLocation, setOldLocation] = useState({
    lat: 0,
    lng: 0
  });
  const [unplaced, setUnplaced] = useState([]);
  const [placed, setPlaced] = useState([]);
  const [showSelectionPopUp, setShowSelectionPopUp] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [deselecting, setDeselecting] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [userLocation, setUserLocation] = useState(false);
  
  
  
  
  // REFS
  const mapRef = useRef(null);
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    getLocation();
    const placed = [];
    const unplaced = [];
    for (const station of stationData) {
      console.log("UPDATED", station.stationLat, station.stationLng)
      if (station.stationLat + station.stationLng === 0 || station.unplaced) {
        station.unplaced = true;
        unplaced.push(station);
      } else {
        placed.push(station);
      }
    }
    setPlaced(placed);
    setUnplaced(unplaced);
    if (selectedStation) {
      const station = stationData.find((station) => station.stationID === selectedStation.stationID);
      const stationImages = images.filter((image) => image.stationID === selectedStation.stationID);
      setSelectedStation(station);
      setSelectedStationImages(stationImages);
    }
  }, [JSON.stringify([...stationData])]);


  
  
  
  
  // FUNCTIONS
  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
    const location = await Location.getCurrentPositionAsync({});
    setUserLocation({latitude: location.coords.latitude, longitude: location.coords.longitude});
  };

  const zoomToUserAndStations = async () => {
    const coords = [
      {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude
      },
      {
        latitude: selectedStation.stationLat,
        longitude: selectedStation.stationLng
      }
    ]
    mapRef.current && mapRef.current.fitToCoordinates(coords, {
      animated: true,
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });
  };

  const zoomToStations = async () => {
    if (!selectedStation) return;
    const coords = [
      {
        latitude: selectedStation.stationLat,
        longitude: selectedStation.stationLng
      }
    ]
    mapRef.current && mapRef.current.fitToCoordinates(coords, {
      animated: true,
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });

  };

  const zoomToUser = async () => {
    const coords = [
      {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude
      }
    ]
    mapRef.current && mapRef.current.fitToCoordinates(coords, {
      animated: true,
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });
  }

  const selectMarker = (station) => {
    const isUnplaced = unplaced.some(i => i.stationID === station.stationID);
    console.log("UNPLACED", unplaced, station.stationLat, station.stationLng)
    getStations(false, station.stationID);
    dispatch(replaceStationID(station.stationID));
    setNewLocation(isUnplaced ? initialLocation : {lat: station.stationLat, lng: station.stationLng});
    setSelectedStation(station);
    setSelectedStationImages(images.filter((image) => image.stationID === station.stationID));
    setUploadProjectID(station.stationID);
    setRelocating(false);
    setShowSelectionPopUp(false);
    setShowMainNav(false);
    if (!isUnplaced) mapRef.current.fitToCoordinates([isUnplaced ? {latitude: initialLocation.lat, longitude: initialLocation.lng} : { latitude: station.stationLat, longitude: station.stationLng }], {
      animated: true,
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });
  };

  const deselectMarker = () => {
    getStations(false, selectedStation.stationID);
    setNewLocation({
      lat: 0,
      lng: 0
    });
    setSelectedStation(null);
    setSelectedStationImages([]);
    setUploadProjectID('');
    setRelocating(false);
    setShowSelectionPopUp(false);
    setMoved(false);
    setShowMainNav(true);
    zoomToStations();
  };

  const undoLocation = async () => {

  }

  const relocateStation = async () => {
    // const data = await fetch(`${REACT_APP_ECOSNAP_PROXY}/station/relocate`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     lat: newLocation.lat,
    //     lng: newLocation.lng,
    //     stationID: selectedStation.stationID,
    //   }),
    // });
    await relocateStationController({
      lat: newLocation.lat,
      lng: newLocation.lng,
      stationID: selectedStation.stationID,
    })
    // if (data.ok) {
      dispatch(replacePopupMsg({ message: `Success: Station relocated`, success: true }));
      dispatch(triggerPopupMsgClear());
      setMoved(false);
      await getStations(false, selectedStation.stationID);
    // } else {
    //   dispatch(replacePopupMsg({ message: `Station relocation failed. Please try again`, success: false }));
    //   dispatch(triggerPopupMsgClear());
    // }
  };
    
  
  
  
  
  // HANDLERS
      
  
  
  
  



  const styles = StyleSheet.create({
    headerText: {
      color: '#F1F1F1',
      fontSize: getResponsiveHeight(20),
      fontFamily: 'Poppins-SemiBold',
    },

    saveText: {
      color: '#93ddff',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(17),
    },

    mapBubble: {
      backgroundColor: '#282828',
      borderRadius: 11,
    },

    popup: {
      backgroundColor: '#171717',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },

    subtitle: {
      fontSize: getResponsiveHeight(12.5),
      fontFamily: 'Poppins-Regular',
      color: '#cccccc',
    },
  });

  return {
    initialLocation, setInitialLocation,
    newLocation, setNewLocation,
    selectedStationImages, setSelectedStationImages,
    selectedStation, setSelectedStation,
    relocating, setRelocating,
    moved, setMoved,
    oldLocation, setOldLocation,
    unplaced, setUnplaced,
    placed, setPlaced,
    showSelectionPopUp, setShowSelectionPopUp,
    searchValue, setSearchValue,
    deselecting, setDeselecting,
    showInfo, setShowInfo,



    mapRef,



    getLocation,
    zoomToStations,
    selectMarker,
    deselectMarker,
    relocateStation,
    zoomToUser,
    zoomToUserAndStations,



    
    styles
  }
  }
  
  export default useMapHelpers;