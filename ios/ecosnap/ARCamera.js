import React, { useState, useEffect, useRef } from 'react';
import { Button, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ViroARScene,
  ViroText,
  ViroConstants,
  ViroARSceneNavigator,
  Viro360Image,
  ViroImage,
  ViroFlexView,
} from '@viro-community/react-viro';
import Geolocation from '@react-native-community/geolocation';
import RedPin from './pin-red.svg';
import * as Location from 'expo-location';
import { fromLatLngToPoint } from 'mercator-projection';
import { useGlobalState } from './Context';
import distance from '@turf/distance';
import { point } from '@turf/helpers';
import { toMercator } from '@turf/projection';
import { useUniversalState } from '../Context';
import { gridArea } from './layoutHelpers';
import bearing from '@turf/bearing';
import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import EcoCamera from './assets/icons/EcoCamera.svg';
import EcoARMap from './assets/icons/EcoARMap.svg';
import center from '@turf/center';
import MapView, { Marker } from 'react-native-maps';


export default ARCamera = (props) => {
  const { uploadProjectID, stationData } = useGlobalState();
  const [moved, setMoved] = useState(false);
  const { deviceHeight, deviceWidth, getPixelsFromRow, setBuffering, setShowBufferProgress, setBufferProgress } = useUniversalState();
  const [text, setText] = useState('Initializing AR...');
  const [rotation, setRotation] = useState([0, 0, 0]);
  const [userPos, setUserPos] = useState(null);
  const [positionGathered, setPositionGathered] = useState(false);
  const navigatorRef = useRef(null);
  const [showButton, setShowButton] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const mapRef = useRef(null);

  const transformPointToAR = (lat, long) => {
    var objPoint = latLongToMerc(lat, long);
    var devicePoint = latLongToMerc(47.618534, -122.338478);
    console.log('objPointZ: ' + objPoint.y + ', objPointX: ' + objPoint.x);
    // latitude(north,south) maps to the z axis in AR
    // longitude(east, west) maps to the x axis in AR
    var objFinalPosZ = objPoint.y - devicePoint.y;
    var objFinalPosX = objPoint.x - devicePoint.x;
    //flip the z, as negative z(is in front of us which is north, pos z is behind(south).
    return { x: objFinalPosX, z: -objFinalPosZ };
  };

  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
  };

  const getUserPosition = async () => {
    setShowBufferProgress(true);
    setBuffering(true);
    const bufferInterval = setInterval(() => {
      setBufferProgress(prev => prev + 0.1);
    }, 1000);
    await getLocation();
    let latLngQueue = [];
    const maxObservations = 50;
    // const interval = setInterval(async () => {
    const subscription = Location.watchPositionAsync({ accuracy: 6, distanceInterval: 0 }, (pos) => {
      const coords = pos.coords;
      latLngQueue.push({ latitude: coords.latitude, longitude: coords.longitude });
      if (latLngQueue.length > maxObservations) {
        latLngQueue.shift();
      }
    });
    // }, 10);

    setTimeout(async () => {
      (await subscription).remove;

      let latWeightedSum = 0;
      let lngWeightedSum = 0;
      let totalWeights = 0;

      // for (let i = 0; i < latLngQueue.length; i++) {
      //   let weight = maxObservations - i;
      //   latWeightedSum += latLngQueue[i].latitude * weight;
      //   lngWeightedSum += latLngQueue[i].longitude * weight;
      //   totalWeights += weight;
      // }

      // const avgLat = latWeightedSum / totalWeights;
      // const avgLng = lngWeightedSum / totalWeights;

      for (let i = 1; i < latLngQueue.length; i++) {
        latWeightedSum += latLngQueue[i].latitude;
        lngWeightedSum += latLngQueue[i].longitude;
      }
      const avgLat = latWeightedSum / (latLngQueue.length - 1);
      const avgLng = lngWeightedSum / (latLngQueue.length - 1);
      console.log('USER', [avgLat, avgLng], latLngQueue.length);

      setUserPos([avgLat, avgLng]);
      setPositionGathered(true);
      console.log([avgLat, avgLng]);
      clearInterval(bufferInterval);
      setShowBufferProgress(false);
      setBuffering(false);
      setBufferProgress(0);
    }, 10000);
    
  };

  // const getUserPosition = async () => {
  //   let latTotal = 0
  //   let lngTotal = 0
  //   let weightTotal = 0
  //   const interval = setInterval(async () => {
  //     const pos = await Location.getCurrentPositionAsync({accuracy: 6, distanceInterval: 1})
  //       const coords = pos.coords
  //       lngTotal += coords.longitude * coords.accuracy
  //       latTotal += coords.latitude * coords.accuracy
  //       weightTotal += coords.accuracy
  //   }, 10)
  //   setTimeout(async () => {
  //     await Location.getCurrentPositionAsync({accuracy: 6, distanceInterval: 1})
  //     clearInterval(interval)
  //     setUserPos([latTotal / weightTotal, lngTotal / weightTotal])
  //     setPositionGathered(true)
  //     console.log(latTotal, lngTotal, weightTotal)

  //   }, 10000)
  // }

  useEffect(() => {
    getUserPosition();
  }, []);

  const Scene = (props) => {
    const [pos, setPos] = useState([0, 1, 2]);
    const [showCircle, setShowCircle] = useState(false);
    const [distance, setDistance] = useState([]);
    const getDistance = async () => {
      const currentDeviceLat = userPos[0];
      const currentDeviceLong = userPos[1];
      const [pointLong, pointLat] = stationData.filter((station) => station.stationID === uploadProjectID)[0]
        .coordinates;
      const coordsC = [currentDeviceLat, pointLong];
      const coordsD = [pointLat, currentDeviceLong];
      const pointA = point([currentDeviceLat, currentDeviceLong]);
      const pointC = point(coordsC);
      const pointD = point(coordsD);
      const distanceX = distance(pointA, pointC);
      const distanceY = distance(pointA, pointD);
      // return {x: distanceX / 1000, y: distanceY / 1000}
      console.log([distanceX * 1000, 0, distanceY * 1000]);
      setPos([-distanceX * 1000, 0, distanceY * 1000]);
    };

    const latLongToMerc = (latDeg, longDeg) => {
      // From: https://gist.github.com/scaraveos/5409402
      const longRad = (longDeg / 180.0) * Math.PI;
      const latRad = (latDeg / 180.0) * Math.PI;
      const smA = 6378137.0;
      const xmeters = smA * longRad;
      const ymeters = smA * Math.log((Math.sin(latRad) + 1) / Math.cos(latRad));

      var rMajor = 6378137; //Equatorial Radius, WGS84
      var shift = Math.PI * rMajor;
      var x = (longDeg * shift) / 180;
      var y = Math.log(Math.tan(((90 + latDeg) * Math.PI) / 360)) / (Math.PI / 180);
      y = (y * shift) / 180;

      return [
        { X: x, Y: y },
        { x: xmeters, y: ymeters },
      ];
      // return { x: xmeters, y: ymeters };
    };

    const getQuadrant = (a, b) => {
      const degree = bearing(a, b);
      switch (true) {
        case degree >= 0 && degree <= 90:
          return [1, 1];
        case degree > 90 && degree <= 180:
          return [1, -1];
        case degree <= -90 && degree >= -180:
          return [-1, -1];
        case degree <= 0 && degree >= -90:
          return [-1, 1];
        default:
          console.log(degree);
      }
    };

    const transformGpsToAR = (lat, lng) => {
      // const isAndroid = Platform.OS === 'android';
      const [longObj, latObj] = stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates;
      const latMobile = userPos[0];
      const longMobile = userPos[1];
      const longDiff = longMobile - longObj;
      const latDiff = latMobile - latObj;
      const x = (longDiff / 0.00000001) * 0.001;
      const z = (latDiff / 0.00000001) * 0.001;
      console.log("COORDS", x, z)
      // const pointA = point([latMobile, longMobile]);
      // const pointB = point([latObj, longObj]);
      // const pointC = point([latMobile, longObj]);
      // const pointD = point([latObj, longMobile]);
      // const [xDir, zDir] = getQuadrant(pointA, pointB);
      // const xDistance = distance(pointA, pointD, { units: 'kilometers' }) * 1000;
      // const zDistance = distance(pointA, pointC, { units: 'kilometers' }) * 1000;
      // const x = xDir * xDistance;
      // const z = zDir * zDistance;
      // const pinPoint = point([longObj, latObj])
      // const pinMerc = toMercator(pinPoint)
      // const userPoint = point([longMobile, latMobile])
      // const userMerc = toMercator(userPoint)

      // const deviceObjPoint = latLongToMerc(latObj, longObj);
      // const mobilePoint = latLongToMerc(latMobile, longMobile);
      // const objDeltaY = pinMerc.geometry.coordinates[1] - userMerc.geometry.coordinates[1]
      // const objDeltaX = pinMerc.geometry.coordinates[0] - userMerc.geometry.coordinates[0]
      // console.log(latLongToMerc(objDeltaY, objDeltaX))

      // if (isAndroid) {
      //   let degree      = this.state.compassHeading;
      //   let angleRadian = (degree * Math.PI) / 180;
      //   let newObjX     = objDeltaX * Math.cos(angleRadian) - objDeltaY * Math.sin(angleRadian);
      //   let newObjY     = objDeltaX * Math.sin(angleRadian) + objDeltaY * Math.cos(angleRadian);
      //   return { x: newObjX, z: -newObjY };
      // }
      console.log([x, 0, z]);

      setPos([-x, -2, z]);
    };

    // const getEquatorDistance = async () => {
    //   const currentDeviceLat = userPos[0]
    //   const currentDeviceLong = userPos[1]
    //   const coordsC = [currentDeviceLat, 0]
    //   const coordsD = [0, currentDeviceLong]
    //   const pointA = point([currentDeviceLat, currentDeviceLong])
    //   const pointC = point(coordsC)
    //   const pointD = point(coordsD)
    //   const distanceX = distance(
    //     pointA,
    //     pointC
    //   );
    //   const distanceY = distance(
    //     pointA,
    //     pointD
    //   );
    //   console.log([distanceX * 1000 , 0, distanceY * 1000 ], navigatorRef.current.props)
    //   navigatorRef.current.setWorldOrigin()
    //   // props.arSceneNavigator.setWorldOrigin({position: [distanceX * 1000 , 0, distanceY * 1000 ]})

    //   await getDistance()

    // }

    const getUserPos = async () => {
      const subscription = await Location.watchPositionAsync({ accuracy: 6, distanceInterval: 1 }, (value) => {
        const latMobile = value.coords.latitude;
        const longMobile = value.coords.longitude;
        const [longObj, latObj] = stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates;
        const longDiff = longMobile - longObj;
        const latDiff = latMobile - latObj;
        const x = (longDiff / 0.00000001) * 0.001;
        const z = (latDiff / 0.00000001) * 0.001;
        // console.log(objFinalPosX, objFinalPosY)
        // transformGpsToAR()
        // console.log(objFinalPosX, objFinalPosY)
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
      console.log("SUB", subscription)
      return subscription
    }

    useEffect(() => {
      // getLocation()
      const subscription = getUserPos();
      return async () =>  (await subscription).remove()
    }, [JSON.stringify(pos)]);

    async function onInitialized(state, reason) {
      if (state === 2) {
        transformGpsToAR();
      }
      // if (state === 2) {
      // Geolocation.getCurrentPosition((pos) => {
      // const currentDeviceLat = pos.coords.latitude
      // const currentDeviceLong = pos.coords.longitude
      // const pinCoords = stationData.filter(station => station.stationID === uploadProjectID)[0].coordinates
      // var objPoint = fromLatLngToPoint({lat: pinCoords[1], lng: pinCoords[0]});
      // var devicePoint = fromLatLngToPoint({lat: currentDeviceLat, lng: currentDeviceLong});
      // // latitude(north,south) maps to the z axis in AR
      // // longitude(east, west) maps to the x axis in AR
      // var objFinalPosZ = objPoint.y * 1000 - devicePoint.y * 1000;
      // var objFinalPosX = objPoint.x * 1000 - devicePoint.x * 1000;
      // // console.log([objFinalPosX, -objFinalPosZ, currentDeviceLong, currentDeviceLat])
      // console.log([objFinalPosX, 0, -objFinalPosZ])
      // const {x, y} = getDistance()
      // setPos([x , 0, -y ])
      // })
      // } else if (state === 1) {
      //   // Handle loss of tracking
      // }
    }



    return (
      <ViroARScene ref={navigatorRef} onTrackingUpdated={onInitialized}>
        <ViroFlexView
          position={[pos[0], 1, pos[2]]}
          backgroundColor='black'
          transformBehaviors={['billboard']}
          width={1}
          height={0.5}
          style={{ justifyContent: 'center', alignItems: 'center'}}
        >
          <ViroText
            fontSize={24}
            width={.25}
            transformBehaviors={!showCircle ? ['billboard'] : null}
            text={`${parseInt(String(Math.round(Math.sqrt((distance[0] ^ 2) * (distance[1] ^ 2)))).padStart(4,'0'))}`}
          />
        </ViroFlexView>
        <ViroImage
          source={!showCircle ? require('./red-pin-big.png') : require('./blue-circle-big.png')}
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
    const coords = stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates
    mapRef.current.fitToCoordinates([{ latitude: coords[1], longitude: coords[0] }, { latitude: userPos[0], longitude: userPos[1] }], {
      animated: true,
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });
  };
  return (
    <>
      {positionGathered ?
        <>
          {showMap ? 
            <View style={{height: deviceHeight, width: deviceHeight, position: 'absolute', top: 0, left: 0,}}>
              <MapView
                style={{ height: deviceHeight, width: deviceWidth }}
                showsUserLocation={true}
                ref={(ref) => (mapRef.current = ref)}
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
                <Marker
                  coordinate={{ latitude: stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates[1], longitude: stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates[0] }}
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
            </View> :
            <ViroARSceneNavigator
              autofocus={true}
              worldAlignment={'GravityAndHeading'}
              initialScene={{
                scene: Scene,
              }}
              style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0 }}
          />}
        </>
      : null
      // <View style={{ height: deviceHeight, width: deviceWidth, justifyContent: 'center', alignItems: 'center' }}>
      //     <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 30, color: '#F1F1F1' }}>Loading</Text>
      //   </View>
      }
      <TouchableOpacity onPress={() => props.setUploadState('auto')} style={{ position: 'absolute', top: getPixelsFromRow(76), left: getPixelsFromRow(16), height: deviceHeight * .05, width: deviceHeight * .05, borderRadius: 50, justifyContent: 'center', alignItems: 'center', padding: 0, backgroundColor: "rgba(30, 30, 30, 0.85)" }}>
        <EcoBackArrow width={getPixelsFromRow(7)} height={getPixelsFromRow(14)} />
      </TouchableOpacity>
      {showButton ?
      <TouchableOpacity onPress={() => props.setCameraState('pam')} 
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
          backgroundColor: showMap ? '#7da632' : "#689bb3" }}>
        {/* <EcoBackArrow width={getPixelsFromRow(7)} height={getPixelsFromRow(14)} /> */}
        <Text style={{fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1'}}>Confirm Photo Station</Text>

      </TouchableOpacity>
      : null}
      {positionGathered ?
        <>
          <TouchableOpacity onPress={() => setShowMap(prev => !prev)} style={[{ padding: 6, position: 'absolute', top: getPixelsFromRow(76), left: getPixelsFromRow(339), height: deviceHeight * .08, width: deviceHeight * .04, borderRadius: 50, alignItems: 'center', justifyContent: showMap ? 'flex-end' : 'flex-start', backgroundColor: "rgba(30, 30, 30, 0.85)" }]}>
            {showMap ?
            <View style={{justifyContent: 'center', alignItems: 'center', height: deviceHeight * .03, width: deviceHeight * .03, borderRadius: 50, backgroundColor: "#98C93C"}}>
              <EcoARMap />
            </View>
            : <View style={{justifyContent: 'center', alignItems: 'center', height: deviceHeight * .03, width: deviceHeight * .03, borderRadius: 50, backgroundColor: "#93DDFF"}}>
              <EcoCamera />
            </View>}
          </TouchableOpacity>
          <View
            style={{
              // position: 'absolute',
              // bottom: 50,
              // right: 50,
              ...gridArea(844, 9, [moved ? 599 : 620, 1, 844, 8]),
            }}
          >
            <View style={{
              backgroundColor: 'rgba(30,30,30,0.85)',
              borderRadius: 12,
              // height: deviceHeight * 0.2,
              // width: deviceWidth * 0.8,
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 16, 
              paddingHorizontal: 20,
            }}>
                {moved ?
                <>
                <Text style={{ 
                  color: '#f1f1f1', 
                  textAlign: 'center', 
                  fontFamily: 'Poppins-Medium',
                  fontSize: 14,
                marginBottom: 15 }}
                  numberOfLines={1}>
                    Approaching 
                    <Text style={{ 
                      color: '#f1f1f1', 
                      textAlign: 'center', 
                      fontFamily: 'Poppins-Italic',
                      fontSize: 14 }}>
                      {' '}{stationData.filter(station => station.stationID === uploadProjectID)[0].stationName}
                    </Text>
                </Text>
                <Text style={{ 
                  color: '#f1f1f1', 
                  textAlign: 'center', 
                  fontFamily: 'Poppins-Medium',
                  fontSize: 14 }}
                >
                  Step into the polygon to enter
                  <Text style={{ 
                    color: '#f1f1f1', 
                    textAlign: 'center', 
                    fontFamily: 'Poppins-Bold',
                    fontSize: 14 }}>
                    {' '}Assisted Photo Station System{' '}
                  </Text>
                    and begin taking photos.
                </Text>
                </>
                : 
                <Text style={{ 
                  color: '#f1f1f1', 
                  textAlign: 'center', 
                  fontFamily: 'Poppins-Medium',
                  fontSize: 14 }}
                >
                  Welcome to 
                  <Text style={{ 
                    color: '#f1f1f1', 
                    textAlign: 'center', 
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: 14 }}>
                    {' '}AR Mode!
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
