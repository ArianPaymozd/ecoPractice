import React, { useEffect, useRef, useState } from 'react';
import MapView, { Marker } from 'react-native-maps';
import { useUniversalState } from '../Context';
import { useGlobalState } from './Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Button,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Pressable,
  TextInput,
  Keyboard,
} from 'react-native';
import GreyPin from './pin-grey.svg';
import RedPin from './pin-red.svg';
import { gridArea } from './layoutHelpers';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

import EcoLeave from './assets/icons/EcoLeave.svg';
import EcoClearAll from '../assets/EcoClearAll.svg';
import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import EcoCenterMap from './assets/icons/EcoCenterMap.svg';
import EcoWarn from './assets/icons/EcoWarn.svg';
import EcoUndo from './assets/icons/EcoUndo.svg';
import EcoSnapEmptyPic from './assets/icons/EcoSnapEmptyPic.svg';
import { Input } from '@rneui/base';
import * as Location from 'expo-location';
import Config from '../Config';
import SlideUp from '../SlideUp';
import { VIRO_VERSION } from '@viro-community/react-viro';

const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;

const MapComponent = (props) => {
  const {
    curStation,
    setStationData,
    stationData,
    getStations,
    setLeaving,
    setOmnibarSelectionState,
    setCurStation,
    setUploadProjectID,
    setShowMainNav,
  } = useGlobalState();
  const { deviceHeight, deviceWidth, setStationID, keyboardVisible, getResponsiveWidth, getResponsiveHeight, projects, userEmail, projectID, setPopupMsgState, setClearPopupState } = useUniversalState();
  const [initialLocation, setInitialLocation] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [newLocation, setNewLocation] = useState([]);
  const [selectedStation, setSelectedStation] = useState(null);
  const [relocating, setRelocating] = useState(false);
  const [openLocationSearch, setOpenLocationSearch] = useState(false);
  const [moved, setMoved] = useState(false);
  const [oldLocation, setOldLocation] = useState([]);
  const [unplaced, setUnplaced] = useState([]);
  const [placed, setPlaced] = useState([]);
  const [showSelectionPopUp, setShowSelectionPopUp] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [deselecting, setDeselecting] = useState(false);
  const mapRef = useRef(null);

  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
  };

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

  const zoomToStations = () => {
    const coords = [];
    for (const station of stationData) {
      if (station.coordinates.length === 2) {
        coords.push({ latitude: station.coordinates[1], longitude: station.coordinates[0] });
      }
    }
    mapRef.current.fitToCoordinates(coords, {
      animated: true,
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });
  };

  const handleAddress = () => {};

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

  const deselectMarker = (station) => {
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

  const goToGallery = async () => {
    Object.keys(selectedStation.stationData).length ?
      setOmnibarSelectionState('gallery')
    : setOmnibarSelectionState('upload');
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
  return (
    <>
      <MapView
        showsUserLocation={true}
        ref={(ref) => (mapRef.current = ref)}
        onLongPress={() => {
          moved ? setDeselecting(true) : deselectMarker();
          moved && setMoved(false);
        }}
        style={{ height: deviceHeight, width: deviceWidth }}
        onRegionChangeComplete={(region) => {
          if (initialLocation.length) return;
          setInitialLocation([region.longitude, region.latitude]);
        }}
        onMapReady={(map) => {
          zoomToStations();
        }}
        // initialRegion={{
        // latitude: initialLocation[1],
        // longitude: initialLocation[0],
        // latitudeDelta: 0.0922,
        // longitudeDelta: 0.0421,
        // }}
      >
        {placed.map((station, idx) => {
          if (
            (showFavorites && !station.favorite) ||
            (selectedStation && selectedStation.stationID !== station.stationID)
          )
            return;
          if (station.coordinates.length)
            return (
              <Marker
                onSelect={() => null}
                onPress={() => {
                  selectMarker(station);
                }}
                // onDeselect={() => {setNewLocation([]); setSelectedStation(null); setStationID(""); setMoved(false)}}
                onDrag={(e) => {
                  setNewLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude]);
                }}
                onDragEnd={(e) => {
                  setMoved(true);
                  setStationData(
                    stationData.map((movedStation) => {
                      if (movedStation.stationID === station.stationID)
                        movedStation.coordinates = [
                          e.nativeEvent.coordinate.longitude,
                          e.nativeEvent.coordinate.latitude,
                        ];
                      return movedStation;
                    })
                  );
                }}
                onDragStart={(e) => {
                  setOldLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude]);
                }}
                key={idx}
                coordinate={{ latitude: station.coordinates[1], longitude: station.coordinates[0] }}
                title={null}
                draggable={selectedStation !== null && projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit}
                // pinColor={'red'}
                // onDragEnd={(e) => relocateStation({stationID: station.stationID, ...e.nativeEvent.coordinate})}
              >
                {/* {selectedStation && selectedStation.stationID === station.stationID 
              ? <Text style={{position: "absolute", top: -20, width: 100}}>
                {station.stationName}
              </Text>
              : null} */}

                {selectedStation && selectedStation.stationID === station.stationID ?
                  <View style={{ alignItems: 'center' }}>
                    <Text numberOfLines={1} style={{ maxWidth: getResponsiveWidth(75), marginBottom: 8, fontSize: 18, color: 'black', fontFamily: 'Poppins-SemiBold' }}>
                      {station.stationName}
                    </Text>
                    <RedPin width={28} height={51} />
                  </View>
                : <View style={{ alignItems: 'center' }}>
                    <Text numberOfLines={1} style={{ maxWidth: getResponsiveWidth(75), marginBottom: 4, fontSize: 12, color: 'black', fontFamily: 'Poppins-Medium' }}>
                      {station.stationName}
                    </Text>
                    <RedPin width={16} height={30} />
                  </View>
                }
                {/* <RedPin  width={selectedStation && selectedStation.stationID === station.stationID ? 28 : 16} height={selectedStation && selectedStation.stationID === station.stationID ? 51 : 30}/> */}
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
              // onDeselect={() => {setShowSelectionPopUp(false); setNewLocation([]); setSelectedStation(null); setStationID(""); setMoved(false)}}
              onDrag={(e) => {
                setNewLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude]);
              }}
              onDragEnd={(e) => {
                setMoved(true);
                setStationData(
                  stationData.map((movedStation) => {
                    if (movedStation.stationID === station.stationID)
                      movedStation.coordinates = [
                        e.nativeEvent.coordinate.longitude,
                        e.nativeEvent.coordinate.latitude,
                      ];
                    return movedStation;
                  })
                );
              }}
              onDragStart={() => {
                setOldLocation(initialLocation);
              }}
              key={idx}
              coordinate={
                station.coordinates.length ?
                  { latitude: station.coordinates[1], longitude: station.coordinates[0] }
                : { latitude: initialLocation[1], longitude: initialLocation[0] }
              }
              title={null}
              draggable={selectedStation !== null}
            >
              {(selectedStation && selectedStation.stationID === station.stationID) || showSelectionPopUp ?
                <View style={{ alignItems: 'center' }}>
                  <Text numberOfLines={1} style={{ maxWidth: getResponsiveWidth(75), marginBottom: 8, fontSize: 18, color: 'black', fontFamily: 'Poppins-SemiBold' }}>
                    {unplaced.length}
                  </Text>
                  <GreyPin width={28} height={51} />
                </View>
              : <View style={{ alignItems: 'center' }}>
                  <Text numberOfLines={1} style={{ maxWidth: getResponsiveWidth(75), marginBottom: 4, fontSize: 12, color: 'black', fontFamily: 'Poppins-Medium' }}>
                    {station.stationName}
                  </Text>
                  <GreyPin width={16} height={30} />
                </View>
              }
              {/* {idx === 0 && !selectedStation ?  <Text style={{position: "absolute", top: -20, width: 100}}>{unplaced.length}</Text> : null}
            <GreyPin width={selectedStation && selectedStation.stationID === station.stationID ? 28 : 16} height={selectedStation && selectedStation.stationID === station.stationID ? 51 : 30} /> */}
            </Marker>
          );
        })}

        {/* <Marker
            coordinate={{ latitude: stationData[0].coordinates[1], longitude: stationData[0].coordinates[0] }}
            title={stationData[0].stationName}
          /> */}
      </MapView>
      {selectedStation && projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit ?
        <View
          style={
            keyboardVisible ?
              {
                ...gridArea(844, 9, [0, 0, 844, 9]),
                zIndex: 100,
                backgroundColor: '#1e1e1e',
              }
            : {
                position: 'absolute',
                width: deviceWidth * 0.9,
                marginTop: 132,
                left: deviceWidth / 2 - deviceWidth * 0.45,
                overflow: 'visible',
              }
          }
        >
          <View style={keyboardVisible ? { ...gridArea(844, 9, [0, 0, 844, 9]), marginTop: 60 } : null}>
            <GooglePlacesAutocomplete
              placeholder='Search Location'
              minLength={2}
              autoFocus={false}
              textInputProps={{
                InputComp: Input,
                placeholderTextColor: '#f1f1f1',
                errorStyle: { color: 'red' },
                inputContainerStyle: {
                  borderBottomWidth: 0,
                },
                value: searchValue,
                onChange: setSearchValue,
                inputStyle: {
                  paddingLeft: keyboardVisible ? 36 : 20,
                  paddingRight: 20,
                },
                rightIcon:
                  keyboardVisible ?
                    <Pressable style={{ backgroundColor: '#2a2a2a', width: 20 }} onPress={() => setSearchValue('')}>
                      <EcoClearAll />
                    </Pressable>
                  : null,
                rightIconContainerStyle:
                  keyboardVisible ?
                    {
                      position: 'absolute',
                      right: 10,
                      bottom: 3,
                    }
                  : null,
                leftIcon:
                  keyboardVisible ?
                    <Pressable style={{ backgroundColor: '#2a2a2a', width: 20 }} onPress={() => Keyboard.dismiss()}>
                      <EcoBackArrow />
                    </Pressable>
                  : null,
                leftIconContainerStyle:
                  keyboardVisible ?
                    {
                      position: 'absolute',
                      left: 14,
                      bottom: 3,
                      zIndex: 1000,
                    }
                  : null,
              }}
              returnKeyType={'default'}
              fetchDetails={true}
              onPress={(data, details = null) => {
                const coords = details.geometry.location;
                if (selectedStation !== null) {
                  setNewLocation([coords.lat, coords.lng]);
                  setMoved(true);
                  setStationData(
                    stationData.map((movedStation) => {
                      if (movedStation.stationID === selectedStation.stationID)
                        movedStation.coordinates = [coords.lng, coords.lat];
                      return movedStation;
                    })
                  );
                }
                mapRef.current.fitToCoordinates([{ latitude: coords.lat, longitude: coords.lng }], {
                  animated: true,
                  edgePadding: {
                    top: 240,
                    right: 40,
                    bottom: 140,
                    left: 40,
                  },
                });
              }}
              onFail={(error) => console.log(error)}
              onNotFound={() => console.log('no results')}
              query={{ key: 'AIzaSyB9lzomKWxCr-zWY5HSXVkDd7RN6srZaWY' }}
              styles={{
                row: {
                  backgroundColor: '#1e1e1e',
                  paddingBottom: 12,
                },
                description: {
                  color: 'white',
                },
                poweredContainer: {
                  opacity: 0,
                },
                textInput: {
                  backgroundColor: '#2a2a2a',
                  color: 'white',
                  fontSize: 14,
                  borderColor: keyboardVisible ? '#3886c7' : 'rgba(204,204,204,0.55)',
                  borderWidth: keyboardVisible ? 1.25 : 1.75,
                  borderRadius: 6,
                  flex: 1,
                  paddingVertical: 13,
                  paddingHorizontal: 16,
                  fontFamily: 'Lato-Regular',
                },
                predefinedPlacesDescription: {
                  color: '#1faadb',
                },
              }}
              renderRow={(rowData) => {
                const title = rowData.structured_formatting.main_text;
                const address = rowData.structured_formatting.secondary_text;
                return (
                  <View
                    style={{
                      backgroundColor: '#1e1e1e',
                      flex: 1,
                      height: '100%',
                      paddingVertical: 4,
                    }}
                  >
                    <Text style={{ fontSize: 14, fontFamily: 'Poppins-Medium', color: '#f1f1f1', marginBottom: 8 }}>
                      {title}
                    </Text>
                    <Text style={{ fontSize: 12, fontFamily: 'Poppins-Medium', color: '#cccccc' }}>{address}</Text>
                  </View>
                );
              }}
            />
          </View>
        </View>
      : null}
      <View style={{ ...gridArea(844, 9, [0, 0, 120, 9]), backgroundColor: '#222222' }}>
        {!selectedStation ?
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 68 }}>
            <TouchableOpacity
              onPress={() => {
                setLeaving(true);
              }}
              style={{ width: 39 }}
            >
              <EcoLeave />
            </TouchableOpacity>
            <Text style={{ ...styles.headerText }}>Map</Text>
          </View>
        : <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
              marginTop: 68,
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              onPress={() => {
                moved ? setDeselecting(true) : deselectMarker();
                moved && setMoved(false);
              }}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <EcoBackArrow />
              <Text style={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: 13, marginLeft: 12 }}>Map</Text>
            </TouchableOpacity>
            {(
              selectedStation &&
              unplaced.some((station) => {
                return station.stationID === selectedStation.stationID;
              })
            ) ?
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  numberOfLines={1}
                  style={{
                    ...styles.headerText,
                    fontSize: 19,
                    justifyContent: 'center',
                    maxWidth: 141,
                    marginRight: 8,
                  }}
                >
                  {selectedStation.stationName}
                </Text>
                <EcoWarn />
              </View>
            : <View>
                <Text
                  numberOfLines={1}
                  style={{ ...styles.headerText, fontSize: 19, justifyContent: 'center', maxWidth: 171 }}
                >
                  {selectedStation.stationName}
                </Text>
              </View>
            }

            {moved ?
              <TouchableOpacity onPress={() => relocateStation(selectedStation.stationID)}>
                <Text style={{ ...styles.saveText }}>Save</Text>
              </TouchableOpacity>
            : <View style={{ width: 43, height: 26 }}></View>}
          </View>
        }
      </View>

      {selectedStation ?
        <View style={{ ...gridArea(844, 9, [680, 7, 844, 8]), alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => zoomToStations()}
            style={{
              backgroundColor: '#2A2A2A',
              padding: 16,
              paddingRight: 17,
              borderRadius: 9999,
              alignSelf: 'flex-end',
            }}
          >
            <EcoCenterMap />
          </TouchableOpacity>
        </View>
      : null}

      {moved ?
        <View style={{ ...gridArea(844, 9, [614, 7, 844, 8]), alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => {
              mapRef.current.fitToCoordinates([{ latitude: oldLocation[1], longitude: oldLocation[0] }], {
                animated: true,
                edgePadding: {
                  top: 240,
                  right: 40,
                  bottom: 140,
                  left: 40,
                },
              });
              setStationData(
                stationData.map((movedStation) => {
                  if (movedStation.stationID === selectedStation.stationID) movedStation.coordinates = oldLocation;
                  return movedStation;
                })
              );
              setMoved(false);
            }}
            style={{ backgroundColor: '#2A2A2A', padding: 14, borderRadius: 9999, alignSelf: 'flex-end' }}
          >
            <EcoUndo />
          </TouchableOpacity>
        </View>
      : null}

      {newLocation.length ?
        <View
          style={[
            {
              ...gridArea(844, 9, [189, 2, 244, 7]),
              ...styles.mapBubble,
              justifyContent: 'center',
              alignItems: 'center',
            }, 
            !projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit && {
              ...gridArea(844, 9, [138, 2, 182, 7])
            }
        ]}
        >
          {
            projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit &&
            <Text style={{ fontSize: 12, fontFamily: 'Poppins-Italic', color: '#f1f1f1' }}>
              (Optional: Drag and drop pin)
            </Text>
          }
          <View
            style={{
              flexDirection: 'row',
            }}
          >
            <Text style={{ marginHorizontal: getResponsiveWidth(3), fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>
              {Math.abs(newLocation[1]).toFixed(4)}
              {newLocation[1] >= 0 ? 'N' : 'S'} 
            </Text>
            <Text style={{ marginHorizontal: getResponsiveWidth(3), fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>
              {Math.abs(newLocation[0]).toFixed(4)}
              {newLocation[0] >= 0 ? 'E' : 'W'}
            </Text>
          </View>
        </View>
      : null}

      {showSelectionPopUp ?
        <SlideUp toggler={() => {setShowSelectionPopUp(false); setShowMainNav(true);}} padding={true}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28)}}>
              <TouchableOpacity
                style={{ width: 27 }}
                onPress={() => {
                  setShowSelectionPopUp(false);
                  setShowMainNav(true);
                }}
              >
                <EcoBackArrow />
              </TouchableOpacity>
              <Text style={{ ...styles.headerText, fontSize: 18 }}>Unspecified Photo Stations ({unplaced.length})</Text>
            </View>
            <View style={{ marginLeft: 27 }}>
              <Text style={{ ...styles.subtitle, marginTop: 12 }}>Select a photo station to add a location to.</Text>
            </View>
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: 'rgba(204,204,204, 0.6)',
                marginBottom: 28,
                marginTop: 20,
              }}
            ></View>
            <ScrollView style={{ height: getResponsiveHeight(128), marginBottom: getResponsiveHeight(24)}}>
              <Pressable>
                {unplaced.map((station, idx) => {
                  return (
                    // <View key={idx} style={{flexDirection: "row", marginBottom: 44, justifyContent: 'space-between', borderColor: 'white', borderWidth: 1}}>
                    <TouchableOpacity
                      key={idx}
                      onPress={() => selectMarker(station)}
                      style={{ flexDirection: 'row', marginBottom: 44, justifyContent: 'space-between' }}
                    >
                      <View style={{ flexDirection: 'row' }}>
                        {Object.keys(station.stationData).length ?
                          <Image
                            style={{ height: 84, width: (deviceWidth / 2) - (0.08 * deviceWidth), borderRadius: 7,}}
                            source={{ uri: station.stationData[Object.keys(station.stationData)[0]]['N'].fileData }}
                          />
                        : <View
                            style={{
                              height: 84,
                              width: deviceWidth / 2 - 24,
                              borderRadius: 7,
                              backgroundColor: 'rgba(90, 90, 90, 0.4)',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <EcoSnapEmptyPic width={23} height={19} />
                          </View>
                        }

                        <View style={{ marginLeft: 16 }}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-SemiBold',
                              fontSize: 15,
                              color: 'rgba(241, 241, 241, 0.8)',
                              marginBottom: 12,
                            }}
                          >
                            {station.stationName}
                          </Text>
                          <Text style={{ fontSize: 12, fontFamily: 'Poppins-Italic', color: '#fea91d' }}>
                            Missing Location
                          </Text>
                          {/* <TouchableOpacity onPress={() => selectMarker(station)}><Text>Select</Text></TouchableOpacity> */}
                        </View>
                      </View>

                      <View style={{ justifyContent: 'center' }}>
                        <EcoBackArrow style={{ transform: [{ rotateY: '180deg' }] }} />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </Pressable>
            </ScrollView>
          </SlideUp>
      : null}

    {deselecting && (
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 99999999 }}>
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
          <View
            style={{
              zIndex: 100,
              borderRadius: 7,
              backgroundColor: '#1e1e1e',
              paddingHorizontal: 16,
              paddingVertical: 24,
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>WARNING</Text>
            <Text style={{ fontSize: 13, fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: 16 }}>
              You have unsaved changes. Leaving this page will result in the loss of your progress.
            </Text>
            <View
              style={{
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 52,
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setDeselecting(false);
                }}
                style={{
                  width: deviceWidth / 2 - 40,
                  borderColor: '#5d5d5d',
                  borderWidth: 1.5,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 999999,
                  paddingVertical: 13,
                }}
              >
                <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  deselectMarker()
                  setDeselecting(false);
                }}
                style={{
                  width: deviceWidth / 2 - 40,
                  backgroundColor: '#cf6679',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 999999,
                  paddingVertical: 13,
                }}
              >
                <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Leave</Text>
              </TouchableOpacity>
            </View>
            {/* <Button
              title='Cancel'
              onPress={() => {
                setClearing(false);
                setClearing(false);
              }}
            />
            <Button
              title='Delete'
              onPress={() => {
                clearPhotos();
                setClearing(false);
              }}
            /> */}
          </View>
        </View>
      </View>
    )}  
    </>
  );
};

const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
  },

  saveText: {
    color: '#93ddff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 17,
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
    fontSize: 12.5,
    fontFamily: 'Poppins-Regular',
    color: '#cccccc',
  },
});

export default MapComponent;
