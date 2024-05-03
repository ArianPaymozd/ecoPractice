import { useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../../Context';
import { useGlobalState } from '../Context';
import {  StyleSheet } from 'react-native';

import Config from '../../Config';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';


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
    setStationID,
    setPopupMsgState,
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth
  } = useUniversalState();
  
  
  
  
  // STATE VALUES
  const [initialLocation, setInitialLocation] = useState([0, 0]);
  const [newLocation, setNewLocation] = useState([]);
  const [selectedStation, setSelectedStation] = useState(null);
  const [relocating, setRelocating] = useState(false);
  const [moved, setMoved] = useState(false);
  const [oldLocation, setOldLocation] = useState([]);
  const [unplaced, setUnplaced] = useState([]);
  const [placed, setPlaced] = useState([]);
  const [showSelectionPopUp, setShowSelectionPopUp] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [deselecting, setDeselecting] = useState(false);
  
  
  
  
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
      if (!station.coordinates.length || station.unplaced) {
        station.unplaced = true;
        unplaced.push(station);
      } else {
        placed.push(station);
      }
    }
    setPlaced(placed);
    setUnplaced(unplaced);
  }, [JSON.stringify(stationData)]);
  
  
  
  
  
  // FUNCTIONS
  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
  };

  const zoomToStations = () => {
    const coords = [];
    for (const station of stationData) {
      if (station.coordinates.length === 2) {
        coords.push({ latitude: station.coordinates[1], longitude: station.coordinates[0] });
      }
    }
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

  const selectMarker = (station) => {
    getStations(false, station.stationID);
    setStationID(station.stationID);
    setNewLocation(station.unplaced ? initialLocation : station.coordinates);
    setSelectedStation(station);
    setUploadProjectID(station.stationID);
    setRelocating(false);
    setShowSelectionPopUp(false);
    setShowMainNav(false);
    mapRef.current.fitToCoordinates([{ latitude: station.coordinates[1], longitude: station.coordinates[0] }], {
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
    setNewLocation([]);
    setSelectedStation(null);
    setUploadProjectID('');
    setRelocating(false);
    setShowSelectionPopUp(false);
    setMoved(false);
    setShowMainNav(true);
    zoomToStations();
  };

  const relocateStation = async (stationID) => {
    const coords = stationData.filter((station) => stationID === station.stationID)[0].coordinates;
    const data = await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/relocate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        coordinates: coords,
        stationID: stationID,
      }),
    });
    if (data.ok) {
      setPopupMsgState({ message: `Success: Station relocated`, success: true });
      setClearPopupState(true);
      setMoved(false);
      await getStations(false, stationID);
    } else {
      setPopupMsgState({ message: `Station relocation failed. Please try again`, success: false });
      setClearPopupState(true);
    }
  };
    
  
  
  
  
  // HANDLERS
      
  
  
  
  



  const styles = StyleSheet.create({
    headerText: {
      color: '#F1F1F1',
      fontSize: getResponsiveHeight(24),
      fontFamily: 'Poppins-SemiBold',
    },

    saveText: {
      color: '#93ddff',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(17),
    },

    mapBubble: {
      backgroundColor: '#2a2a2a',
      borderRadius: 11,
    },

    popup: {
      backgroundColor: '#1e1e1e',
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
    selectedStation, setSelectedStation,
    relocating, setRelocating,
    moved, setMoved,
    oldLocation, setOldLocation,
    unplaced, setUnplaced,
    placed, setPlaced,
    showSelectionPopUp, setShowSelectionPopUp,
    searchValue, setSearchValue,
    deselecting, setDeselecting,



    mapRef,



    getLocation,
    zoomToStations,
    selectMarker,
    deselectMarker,
    relocateStation,



    
    styles
  }
  }
  
  export default useMapHelpers;