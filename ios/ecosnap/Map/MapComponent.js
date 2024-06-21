import React from 'react';
import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import { useUniversalState } from '../../Context';
import { useGlobalState } from '../Context';
import { Image, Text, TouchableOpacity, View, StyleSheet, Pressable, Keyboard, Platform } from 'react-native';
import GreyPin from '../assets/images/pin-grey.svg';
import RedPin from '../assets/images/pin-red.svg';
import { gridArea } from '../../layoutHelpers';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { ScrollView } from 'react-native-gesture-handler';

import EcoLeave from '../assets/icons/EcoLeave.svg';
import EcoClearAll from '../../assets/EcoClearAll.svg';
import EcoBackArrow from '../assets/icons/EcoBackArrow.svg';
import EcoCenterMap from '../assets/icons/EcoCenterMap.svg';
import EcoWarn from '../assets/icons/EcoWarn.svg';
import EcoUndo from '../assets/icons/EcoUndo.svg';
import EcoSnapEmptyPic from '../assets/icons/EcoSnapEmptyPic.svg';
import { Input } from '@rneui/base';
import SlideUp from '../../universalComponents/SlideUp';
import useMapHelpers from './useMapHelpers';
import MapUI from './MapUI';


const MapComponent = () => {
  const { 
    setLeaving, 
    setShowMainNav 
  } = useGlobalState();

  const {
    setStationData,
    stationData,
    deviceHeight,
    deviceWidth,
    keyboardVisible,
    getResponsiveWidth,
    getResponsiveHeight,
    projects,
    userEmail,
    projectID,
    permissions
  } = useUniversalState();

  const helpers = useMapHelpers()
  const {
    initialLocation, setInitialLocation,
    newLocation, setNewLocation,
    selectedStation,
    relocating,
    moved, setMoved,
    oldLocation, setOldLocation,
    unplaced,
    placed,
    showSelectionPopUp, setShowSelectionPopUp,
    searchValue, setSearchValue,
    deselecting, setDeselecting,



    mapRef,



    zoomToStations,
    selectMarker,
    deselectMarker,
    relocateStation,



    styles
  } = helpers


  return (
    <>
      <MapView
        provider={Platform.OS === 'ios' ? PROVIDER_DEFAULT : PROVIDER_GOOGLE}
        showsUserLocation={true}
        ref={(ref) => (mapRef.current = ref)}
        onLongPress={() => {
          moved ? setDeselecting(true) : deselectMarker();
          moved && setMoved(false);
        }}
        style={{ height: deviceHeight, width: deviceWidth }}
        onRegionChangeComplete={(region) => {
          if (initialLocation.lat + initialLocation.lng !== 0) return;
          setInitialLocation({lng: region.longitude, lat: region.latitude});
        }}
        onMapReady={(map) => {
          zoomToStations();
        }}
      >
        {placed.map((station, idx) => {
          if (selectedStation && selectedStation.stationID !== station.stationID) return;
          if (selectedStation && selectedStation.stationLat + selectedStation.stationLng === 0) return;
            return (
              <Marker
                onSelect={() => null}
                onPress={() => {
                  selectMarker(station);
                }}
                onDrag={(e) => {
                  setNewLocation({lng: e.nativeEvent.coordinate.longitude, lat: e.nativeEvent.coordinate.latitude});
                }}
                onDragEnd={(e) => {
                  setMoved(true);
                  setStationData(
                    stationData.map((movedStation) => {
                      if (movedStation.stationID === station.stationID) {
                        movedStation.stationLng = e.nativeEvent.coordinate.longitude
                        movedStation.stationLat = e.nativeEvent.coordinate.latitude
                      }
                      return movedStation;
                    })
                  );
                }}
                onDragStart={(e) => {
                  setOldLocation({lng: e.nativeEvent.coordinate.longitude, lat: e.nativeEvent.coordinate.latitude});
                }}
                key={idx}
                coordinate={{ latitude: station.stationLat, longitude: station.stationLng }}
                title={null}
                draggable={
                  selectedStation !== null &&
                  permissions[`${projectID}_edit`]
                }
              >
                {selectedStation && selectedStation.stationID === station.stationID ?
                  <View style={{ alignItems: 'center' }}>
                    <Text
                      numberOfLines={1}
                      style={{
                        maxWidth: getResponsiveWidth(75),
                        marginBottom: getResponsiveHeight(8),
                        fontSize: getResponsiveHeight(18),
                        color: 'black',
                        fontFamily: 'Poppins-SemiBold',
                      }}
                    >
                      {station.stationName}
                    </Text>
                    <RedPin width={getResponsiveWidth(28)} height={getResponsiveHeight(51)} />
                  </View>
                : <View style={{ alignItems: 'center' }}>
                    <Text
                      numberOfLines={1}
                      style={{
                        maxWidth: getResponsiveWidth(75),
                        marginBottom: getResponsiveHeight(4),
                        fontSize: getResponsiveHeight(12),
                        color: 'black',
                        fontFamily: 'Poppins-Medium',
                      }}
                    >
                      {station.stationName}
                    </Text>
                    <RedPin width={getResponsiveWidth(16)} height={getResponsiveHeight(30)} />
                  </View>
                }
              </Marker>
            );
        })}
        {unplaced.map((station, idx) => {
          if (
            (!selectedStation && idx !== 0 && !relocating) ||
            (selectedStation && selectedStation.stationID !== station.stationID)
          )
            return;
          if (
            selectedStation &&
            selectedStation.stationID !== station.stationID &&
            relocating &&
            selectedStation.unplaced
          )
            return;
          return (
            <Marker
              onPress={() => {
                setShowSelectionPopUp(true);
                setShowMainNav(false);
              }}
              onSelect={() => null}
              onDrag={(e) => {
                setNewLocation({lng: e.nativeEvent.coordinate.longitude, lat: e.nativeEvent.coordinate.latitude});
              }}
              onDragEnd={(e) => {
                setMoved(true);
                setStationData(
                  stationData.map((movedStation) => {
                    if (movedStation.stationID === station.stationID) {
                      movedStation.stationLng = e.nativeEvent.coordinate.longitude
                      movedStation.stationLat = e.nativeEvent.coordinate.latitude
                    }
                    return movedStation;
                  })
                );
              }}
              onDragStart={() => {
                setOldLocation(initialLocation);
              }}
              key={idx}
              coordinate={
                selectedStation && selectedStation.stationLat + selectedStation.stationLng !== 0 ?
                  { latitude: station.stationLat, longitude: station.stationLng }
                : { latitude: initialLocation.lat, longitude: initialLocation.lng }
              }
              title={null}
              draggable={selectedStation !== null}
            >
              {(selectedStation && selectedStation.stationID === station.stationID) || showSelectionPopUp ?
                <View style={{ alignItems: 'center' }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      maxWidth: getResponsiveWidth(75),
                      marginBottom: getResponsiveHeight(8),
                      fontSize: getResponsiveHeight(18),
                      color: 'black',
                      fontFamily: 'Poppins-SemiBold',
                    }}
                  >
                    {unplaced.length}
                  </Text>
                  <GreyPin width={getResponsiveWidth(28)} height={getResponsiveHeight(51)} />
                </View>
              : <View style={{ alignItems: 'center' }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      maxWidth: getResponsiveWidth(75),
                      marginBottom: getResponsiveHeight(4),
                      fontSize: getResponsiveHeight(12),
                      color: 'black',
                      fontFamily: 'Poppins-Medium',
                    }}
                  >
                    {station.stationName}
                  </Text>
                  <GreyPin width={getResponsiveWidth(16)} height={getResponsiveHeight(30)} />
                </View>
              }
            </Marker>
          );
        })}
      </MapView>
      <MapUI useMapHelpers={helpers} />
    </>
  );
};

export default MapComponent;
