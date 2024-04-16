import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ViroARScene, ViroText, ViroARSceneNavigator, ViroImage, ViroFlexView } from '@viro-community/react-viro';
import RedPin from './/assets/images/pin-red.svg';
import * as Location from 'expo-location';
import { useGlobalState } from './Context';
import { useUniversalState } from '../Context';
import { gridArea } from '../layoutHelpers';
import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import EcoCamera from './assets/icons/EcoCamera.svg';
import EcoARMap from './assets/icons/EcoARMap.svg';
import MapView, { Marker } from 'react-native-maps';

export default ARCamera = (props) => {
  const { uploadProjectID } = useGlobalState();
  const [moved, setMoved] = useState(false);
  const {
    stationData,
    deviceHeight,
    deviceWidth,
    getPixelsFromRow,
    setBuffering,
    setShowBufferProgress,
    setBufferProgress,
  } = useUniversalState();
  const [userPos, setUserPos] = useState(null);
  const [positionGathered, setPositionGathered] = useState(false);
  const navigatorRef = useRef(null);
  const [showButton, setShowButton] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const mapRef = useRef(null);

  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
  };

  const getUserPosition = async () => {
    setShowBufferProgress(true);
    setBuffering(true);
    const bufferInterval = setInterval(() => {
      setBufferProgress((prev) => prev + 0.1);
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

      setUserPos([avgLat, avgLng]);
      setPositionGathered(true);
      clearInterval(bufferInterval);
      setShowBufferProgress(false);
      setBuffering(false);
      setBufferProgress(0);
    }, 10000);
  };

  useEffect(() => {
    getUserPosition();
  }, []);

  const Scene = () => {
    const [pos, setPos] = useState([0, 1, 2]);
    const [showCircle, setShowCircle] = useState(false);
    const [distance, setDistance] = useState([]);

    const transformGpsToAR = () => {
      const [longObj, latObj] = stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates;
      const latMobile = userPos[0];
      const longMobile = userPos[1];
      const longDiff = longMobile - longObj;
      const latDiff = latMobile - latObj;
      const x = (longDiff / 0.00000001) * 0.001;
      const z = (latDiff / 0.00000001) * 0.001;

      setPos([-x, -2, z]);
    };

    const getUserPos = async () => {
      const subscription = await Location.watchPositionAsync({ accuracy: 6, distanceInterval: 1 }, (value) => {
        const latMobile = value.coords.latitude;
        const longMobile = value.coords.longitude;
        const [longObj, latObj] = stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates;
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

    useEffect(() => {
      // getLocation()
      const subscription = getUserPos();
      return async () => (await subscription).remove();
    }, [JSON.stringify(pos)]);

    async function onInitialized(state) {
      if (state === 2) {
        transformGpsToAR();
      }
    }

    return (
      <ViroARScene ref={navigatorRef} onTrackingUpdated={onInitialized}>
        <ViroFlexView
          position={[pos[0], 1, pos[2]]}
          backgroundColor='black'
          transformBehaviors={['billboard']}
          width={1}
          height={0.5}
          style={{ justifyContent: 'center', alignItems: 'center' }}
        >
          <ViroText
            fontSize={24}
            width={0.25}
            transformBehaviors={!showCircle ? ['billboard'] : null}
            text={`${parseInt(String(Math.round(Math.sqrt((distance[0] ^ 2) * (distance[1] ^ 2)))).padStart(4, '0'))}`}
          />
        </ViroFlexView>
        <ViroImage
          source={
            !showCircle ? require('./assets/images/red-pin-big.png') : require('./assets/images/blue-circle-big.png')
          }
          scale={[1, 1, 1]}
          transformBehaviors={!showCircle ? ['billboard'] : null}
          rotation={!showCircle ? null : [-90, 0, 0]}
          position={pos}
          style={styles.helloWorldTextStyle}
        />
      </ViroARScene>
    );
  };

  const zoomToStations = () => {
    const coords = stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates;
    mapRef.current.fitToCoordinates(
      [
        { latitude: coords[1], longitude: coords[0] },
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
  return (
    <>
      {positionGathered ?
        <>
          {showMap ?
            <View style={{ height: deviceHeight, width: deviceHeight, position: 'absolute', top: 0, left: 0 }}>
              <MapView
                style={{ height: deviceHeight, width: deviceWidth }}
                showsUserLocation={true}
                ref={(ref) => (mapRef.current = ref)}
                onMapReady={(map) => {
                  zoomToStations();
                }}
              >
                <Marker
                  coordinate={{
                    latitude: stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates[1],
                    longitude: stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates[0],
                  }}
                  title={null}
                  draggable={false}
                >
                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ marginBottom: 8, fontSize: 18, color: 'black', fontFamily: 'Poppins-SemiBold' }}>
                      {stationData.filter((station) => uploadProjectID === station.stationID)[0].stationName}
                    </Text>
                    <RedPin width={28} height={51} />
                  </View>
                </Marker>
              </MapView>
            </View>
          : <ViroARSceneNavigator
              autofocus={true}
              worldAlignment={'GravityAndHeading'}
              initialScene={{
                scene: Scene,
              }}
              style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0 }}
            />
          }
        </>
      : null}
      <TouchableOpacity
        onPress={() => props.setUploadState('auto')}
        style={{
          position: 'absolute',
          top: getPixelsFromRow(76),
          left: getPixelsFromRow(16),
          height: deviceHeight * 0.05,
          width: deviceHeight * 0.05,
          borderRadius: 50,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 0,
          backgroundColor: 'rgba(30, 30, 30, 0.85)',
        }}
      >
        <EcoBackArrow width={getPixelsFromRow(7)} height={getPixelsFromRow(14)} />
      </TouchableOpacity>
      {showButton ?
        <TouchableOpacity
          onPress={() => props.setCameraState('pam')}
          style={{
            position: 'absolute',
            top: getPixelsFromRow(728),
            left: getPixelsFromRow(16),
            height: 48,
            width: deviceWidth - 32,
            borderRadius: 50,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 0,
            zIndex: 100,
            backgroundColor: showMap ? '#7da632' : '#689bb3',
          }}
        >
          <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Confirm Photo Station</Text>
        </TouchableOpacity>
      : null}
      {positionGathered ?
        <>
          <TouchableOpacity
            onPress={() => setShowMap((prev) => !prev)}
            style={[
              {
                padding: 6,
                position: 'absolute',
                top: getPixelsFromRow(76),
                left: getPixelsFromRow(339),
                height: deviceHeight * 0.08,
                width: deviceHeight * 0.04,
                borderRadius: 50,
                alignItems: 'center',
                justifyContent: showMap ? 'flex-end' : 'flex-start',
                backgroundColor: 'rgba(30, 30, 30, 0.85)',
              },
            ]}
          >
            {showMap ?
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: deviceHeight * 0.03,
                  width: deviceHeight * 0.03,
                  borderRadius: 50,
                  backgroundColor: '#98C93C',
                }}
              >
                <EcoARMap />
              </View>
            : <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: deviceHeight * 0.03,
                  width: deviceHeight * 0.03,
                  borderRadius: 50,
                  backgroundColor: '#93DDFF',
                }}
              >
                <EcoCamera />
              </View>
            }
          </TouchableOpacity>
          <View
            style={{
              ...gridArea(844, 9, [moved ? 599 : 620, 1, 844, 8]),
            }}
          >
            <View
              style={{
                backgroundColor: 'rgba(30,30,30,0.85)',
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 16,
                paddingHorizontal: 20,
              }}
            >
              {moved ?
                <>
                  <Text
                    style={{
                      color: '#f1f1f1',
                      textAlign: 'center',
                      fontFamily: 'Poppins-Medium',
                      fontSize: 14,
                      marginBottom: 15,
                    }}
                    numberOfLines={1}
                  >
                    Approaching
                    <Text
                      style={{
                        color: '#f1f1f1',
                        textAlign: 'center',
                        fontFamily: 'Poppins-Italic',
                        fontSize: 14,
                      }}
                    >
                      {' '}
                      {stationData.filter((station) => station.stationID === uploadProjectID)[0].stationName}
                    </Text>
                  </Text>
                  <Text
                    style={{
                      color: '#f1f1f1',
                      textAlign: 'center',
                      fontFamily: 'Poppins-Medium',
                      fontSize: 14,
                    }}
                  >
                    Step into the polygon to enter
                    <Text
                      style={{
                        color: '#f1f1f1',
                        textAlign: 'center',
                        fontFamily: 'Poppins-Bold',
                        fontSize: 14,
                      }}
                    >
                      {' '}
                      Assisted Photo Station System{' '}
                    </Text>
                    and begin taking photos.
                  </Text>
                </>
              : <Text
                  style={{
                    color: '#f1f1f1',
                    textAlign: 'center',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 14,
                  }}
                >
                  Welcome to
                  <Text
                    style={{
                      color: '#f1f1f1',
                      textAlign: 'center',
                      fontFamily: 'Poppins-SemiBold',
                      fontSize: 14,
                    }}
                  >
                    {' '}
                    AR Mode!
                    {'\n'}
                  </Text>
                  Begin by walking towards a photo station designated by a pin.
                </Text>
              }
            </View>
          </View>
        </>
      : null}
    </>
  );
};

var styles = StyleSheet.create({
  f1: {},
  helloWorldTextStyle: {
    fontFamily: 'Arial',
    fontSize: 30,
    color: '#ffffff',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
});
