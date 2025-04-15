import 'react-native-get-random-values';
import React from 'react';
import { useUniversalState } from '../../Context';
import { useGlobalState } from '../Context';
import { Image, ScrollView, Text, TouchableOpacity, View, StyleSheet, Pressable, Keyboard } from 'react-native';
import { gridArea } from '../../layoutHelpers';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

import EcoLeave from '../assets/icons/EcoLeave.svg';
import EcoClearAll from '../../assets/EcoClearAll.svg';
import EcoBackArrow from '../assets/icons/EcoBackArrow.svg';
import EcoCenterMap from '../assets/icons/EcoCenterMap.svg';
import EcoWarn from '../assets/icons/EcoWarn.svg';
import EcoUndo from '../assets/icons/EcoUndo.svg';
import EcoInfo from '../assets/icons/EcoInfo.svg';
import EcoSnapEmptyPic from '../assets/icons/EcoSnapEmptyPic.svg';
import { Input } from '@rneui/base';
import SlideUp from '../../universalComponents/SlideUp';
import UnplacedList from './popups/UnplacedList';
import Deselecting from './popups/Deselecting';
import PinInfo from './popups/PinInfo';
import SvgButton from '../../ecoUI/SvgButton';
import { replaceStationData } from '../../slices/globalDataSlice';
import { useDispatch } from 'react-redux';


const MapUI = ({useMapHelpers}) => {
  const { 
    setLeaving, 
    setShowMainNav 
  } = useGlobalState();

  const dispatch = useDispatch();

  const {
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
    showInfo, setShowInfo,



    mapRef,



    zoomToStations,
    selectMarker,
    deselectMarker,
    relocateStation,
    zoomToUser,



    styles
  } = useMapHelpers


  return (
    <>
      {(
        selectedStation &&
        permissions[`${projectID}_edit`]
      ) &&
        <View
          style={
            keyboardVisible ?
              {
                ...gridArea(844, 9, [0, 0, 844, 9]),
                zIndex: 101,
                backgroundColor: '#1e1e1e',
              }
            : {
                position: 'absolute',
                width: getResponsiveWidth(358),
                top: getResponsiveHeight(132),
                left: getResponsiveWidth(16),
                overflow: 'visible',
                zIndex: 100,
              }
          }
        >
          <View style={keyboardVisible ? { ...gridArea(844, 9, [0, 0, 844, 9]), marginTop: getResponsiveHeight(60) } : null}>
            <GooglePlacesAutocomplete
              placeholder='Search Location'
              keepResultsAfterBlur={true}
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
                  paddingLeft: keyboardVisible ? getResponsiveWidth(36) : getResponsiveWidth(20),
                  paddingRight: getResponsiveWidth(20),
                },
                rightIcon:
                  keyboardVisible ?
                    <Pressable style={{ backgroundColor: '#2a2a2a', width: getResponsiveWidth(20) }} onPress={() => setSearchValue('')}>
                      <EcoClearAll />
                    </Pressable>
                  : null,
                rightIconContainerStyle:
                  keyboardVisible ?
                    {
                      position: 'absolute',
                      right: getResponsiveWidth(10),
                      bottom: getResponsiveHeight(3),
                    }
                  : null,
                leftIcon:
                  keyboardVisible ?
                    <Pressable style={{ backgroundColor: '#2a2a2a', width: getResponsiveWidth(20) }} onPress={() => Keyboard.dismiss()}>
                      <EcoBackArrow />
                    </Pressable>
                  : null,
                leftIconContainerStyle:
                  keyboardVisible ?
                    {
                      position: 'absolute',
                      left: getResponsiveWidth(14),
                      bottom: getResponsiveHeight(3),
                      zIndex: 1000,
                    }
                  : null,
              }}
              returnKeyType={'default'}
              fetchDetails={true}
              onPress={(data, details = null) => {
                const coords = details.geometry.location;
                if (selectedStation !== null) {
                  setNewLocation({lat: coords.lat, lng: coords.lng});
                  setMoved(true);
                  const newStationData = []
                  for (const i in stationData) {
                    const newStation = {...stationData[i]}
                    if (newStation.stationID === selectedStation.stationID) {
                      newStation.stationLat = coords.lat
                      newStation.stationLng = coords.lng
                    }
                    newStationData.push(newStation)
                  }
                  dispatch(replaceStationData(newStationData));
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
              onFail={(error) => console.log("on fail error", error)}
              query={{ key: 'AIzaSyB9lzomKWxCr-zWY5HSXVkDd7RN6srZaWY' }}
              styles={{
                row: {
                  backgroundColor: '#1e1e1e',
                  paddingBottom: getResponsiveHeight(12),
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
                  fontSize: getResponsiveHeight(14),
                  borderColor: keyboardVisible ? '#3886c7' : 'rgba(204,204,204,0.55)',
                  borderWidth: keyboardVisible ? 1.25 : 1.75,
                  borderRadius: 6,
                  flex: 1,
                  paddingVertical: getResponsiveHeight(13),
                  paddingHorizontal: getResponsiveWidth(16),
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
                      height: getResponsiveHeight(56),
                      paddingVertical: getResponsiveHeight(4),
                    }}
                  >
                    <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Medium', color: '#f1f1f1', marginBottom: getResponsiveHeight(8) }}>
                      {title}
                    </Text>
                    <Text style={{ fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-Medium', color: '#cccccc' }}>{address}</Text>
                  </View>
                );
              }}
            />
          </View>
        </View>
      }
      <View style={{ ...gridArea(844, 9, [0, 0, 120, 9]), backgroundColor: '#222222' }}>
        {!selectedStation &&
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: getResponsiveWidth(16), marginTop: getResponsiveHeight(68) }}>
            <SvgButton
              onPress={() => {
                setLeaving(true);
              }}
              style={{ marginRight: getResponsiveWidth(18) }}
            >
              <EcoLeave />
            </SvgButton>
            <Text style={{ ...styles.headerText }}>Map</Text>
          </View>
        }
        {!selectedStation && <SvgButton
          style={{
            position: 'absolute',
            top: getResponsiveHeight(74),
            right: getResponsiveWidth(16),
          }}
          onPress={() => setShowInfo(true)}
        >
          <EcoInfo width={getResponsiveWidth(22)} height={getResponsiveHeight(22)}/>
        </SvgButton>}

        {selectedStation && 
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: getResponsiveWidth(16),
              marginTop: getResponsiveHeight(68),
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              hitSlop={getResponsiveHeight(15)}
              onPress={() => {
                moved ? setDeselecting(true) : deselectMarker();
              }}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <EcoBackArrow />
              <Text style={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13), marginLeft: getResponsiveWidth(12) }}>Map</Text>
            </TouchableOpacity>
            {(
              unplaced.some((station) => {
                return station.stationID === selectedStation.stationID;
              })
            ) &&
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  numberOfLines={1}
                  style={{
                    ...styles.headerText,
                    fontSize: getResponsiveHeight(19),
                    justifyContent: 'center',
                    maxWidth: getResponsiveWidth(141),
                    marginRight: getResponsiveWidth(8),
                  }}
                >
                  {selectedStation.stationName}
                </Text>
                <EcoWarn />
              </View>
            }
            {(
              !unplaced.some((station) => {
                return station.stationID === selectedStation.stationID;
              })
            ) && <View>
                <Text
                  numberOfLines={1}
                  style={{ ...styles.headerText, fontSize: getResponsiveHeight(19), justifyContent: 'center', maxWidth: getResponsiveWidth(171) }}
                >
                  {selectedStation.stationName}
                </Text>
              </View>
            }

            {moved &&
              <TouchableOpacity hitSlop={getResponsiveHeight(10)} onPress={() => relocateStation(selectedStation.stationID)}>
                <Text style={{ ...styles.saveText }}>Save</Text>
              </TouchableOpacity>
            }
            {!moved && 
              <View style={{ width: getResponsiveWidth(43), height: getResponsiveHeight(26) }}></View>
            }
          </View>
        }
      </View>

      {selectedStation &&
        <View style={{ ...gridArea(844, 9, [680, 7, 844, 8]), alignItems: 'center' }}>
          <SvgButton
            hitSlop={getResponsiveHeight(10)}
            onPress={() => zoomToStations()}
            style={{
              backgroundColor: '#2A2A2A',
              padding: getResponsiveHeight(16),
              paddingRight: getResponsiveWidth(17),
              borderRadius: 9999,
              alignSelf: 'flex-end',
            }}
          >
            <EcoCenterMap />
          </SvgButton>
        </View>
      }

      {moved &&
        <View style={{ 
          //...gridArea(844, 9, [614, 7, 844, 8]), 
          position: 'absolute',
          bottom: getResponsiveHeight(176),
          right: getResponsiveWidth(20),

        }}>
          <SvgButton
            hitSlop={getResponsiveHeight(10)}
            onPress={() => {
              mapRef.current.fitToCoordinates([{ latitude: oldLocation.lat, longitude: oldLocation.lng }], {
                animated: true,
                edgePadding: {
                  top: 240,
                  right: 40,
                  bottom: 140,
                  left: 40,
                },
              });
              const newStationData = []
              for (const i in stationData) {
                const newStation = {...stationData[i]}
                if (newStation.stationID === selectedStation.stationID) {
                  newStation.stationLat = initialLocation.lat
                  newStation.stationLng = initialLocation.lng
                }
                newStationData.push(newStation)
              }
              dispatch(replaceStationData(newStationData));
              setMoved(false);
            }}
            style={{ backgroundColor: '#2A2A2A', padding: getResponsiveHeight(14), borderRadius: 9999, alignSelf: 'flex-end' }}
          >
            <EcoUndo />
          </SvgButton>
        </View>
      }

      {newLocation.length > 0 &&
        <View
          style={[
            {
              ...gridArea(844, 9, [189, 2, 252, 7]),
              ...styles.mapBubble,
              justifyContent: 'center',
              alignItems: 'center',
            },
            !permissions[`${projectID}_edit`] && {
              ...gridArea(844, 9, [138, 2, 182, 7]),
            },
          ]}
        >
          {
            permissions[`${projectID}_edit`] && 
              <Text style={{ fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-Italic', color: '#f1f1f1', alignItems: 'center' }}>
                (Optional: Drag and drop pin)
              </Text>
          }
          <View
            style={{
              flexDirection: 'row',
            }}
          >
            <Text
              style={{
                marginHorizontal: getResponsiveWidth(3),
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-SemiBold',
                color: '#f1f1f1',
              }}
            >
              {Math.abs(newLocation[1]).toFixed(4)}
              {newLocation.lat >= 0 ? 'N' : 'S'}
            </Text>
            <Text
              style={{
                marginHorizontal: getResponsiveWidth(3),
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-SemiBold',
                color: '#f1f1f1',
              }}
            >
              {Math.abs(newLocation[0]).toFixed(4)}
              {newLocation.lng >= 0 ? 'E' : 'W'}
            </Text>
          </View>
        </View>
      }

      {showSelectionPopUp &&
        <UnplacedList useMapHelpers={useMapHelpers} />
      }

      {deselecting && (
        <Deselecting useMapHelpers={useMapHelpers} />
      )}
      {
        showInfo &&
        <PinInfo useMapHelpers={useMapHelpers} />
      }
    </>
  );
};

export default MapUI;
