import React, {useState, useEffect} from 'react';
import {StyleSheet} from 'react-native';
import {
  ViroARScene,
  ViroText,
  ViroConstants,
  ViroARSceneNavigator,
  Viro360Image,
  ViroImage,
} from '@viro-community/react-viro';
import Geolocation from '@react-native-community/geolocation';
import RedPin from "./pin-red.svg"
import * as Location from 'expo-location';
import { useGlobalState } from './Context';

const HelloWorldSceneAR = () => {
  const {uploadProjectID, stationData} = useGlobalState()
  const [text, setText] = useState('Initializing AR...');
  const [pos, setPos] = useState([0, 1, -2])
  const [rotation, setRotation] = useState([0, 0, 0])
  const [showCircle, setShowCircle] = useState(false)


 const latLongToMerc = (lat, lon) => {
  var rMajor = 6378137; //Equatorial Radius, WGS84
  var shift  = Math.PI * rMajor;
  var x      = lon * shift / 180;
  var y      = Math.log(Math.tan((90 + lat) * Math.PI / 360)) / (Math.PI / 180);
  y = y * shift / 180;
 
  return ({x:x, y:y});
}

    const getLocation = async() => {
      await Location.requestForegroundPermissionsAsync()
    }

useEffect(() => {
  getLocation()
  const subscription = Location.watchPositionAsync({accuracy: 5, distanceInterval: 1}, (value) => {
    const currentDeviceLat = value.coords.latitude
    const currentDeviceLong = value.coords.longitude
    const pinCoords = stationData.filter(station => station.stationID === uploadProjectID)[0].coordinates
    var objPoint = latLongToMerc(pinCoords[1], pinCoords[0]);
    var devicePoint = latLongToMerc(currentDeviceLat, currentDeviceLong);
    var objFinalPosY = objPoint.y - devicePoint.y;
    var objFinalPosX = objPoint.x - devicePoint.x;
    // console.log(objFinalPosX, objFinalPosY)
    if (Math.abs(objFinalPosX) <= 3 && Math.abs(objFinalPosY) <= 3) {
      setShowCircle(true)
    } else {
      setShowCircle(false)
    }
  });
  return () => subscription.remove()
}, [])

const transformPointToAR = (lat, long) => {
 var objPoint = latLongToMerc(lat, long);

 var devicePoint = latLongToMerc(47.618534, -122.338478);
 console.log("objPointZ: " + objPoint.y + ", objPointX: " + objPoint.x)
 // latitude(north,south) maps to the z axis in AR
 // longitude(east, west) maps to the x axis in AR
 var objFinalPosZ = objPoint.y - devicePoint.y;
 var objFinalPosX = objPoint.x - devicePoint.x;
 //flip the z, as negative z(is in front of us which is north, pos z is behind(south).
 return ({x:objFinalPosX, z:-objFinalPosZ});
}

function onInitialized(state, reason) {
  // if (state === 2) {
    Geolocation.getCurrentPosition((pos) => {
      const currentDeviceLat = pos.coords.latitude
      const currentDeviceLong = pos.coords.longitude
      const pinCoords = stationData.filter(station => station.stationID === uploadProjectID)[0].coordinates
      var objPoint = latLongToMerc(pinCoords[1], pinCoords[0]);
      var devicePoint = latLongToMerc(currentDeviceLat, currentDeviceLong);
      console.log("objPointZ: " + objPoint.y + ", objPointX: " + objPoint.x)
      // latitude(north,south) maps to the z axis in AR
      // longitude(east, west) maps to the x axis in AR
      var objFinalPosZ = objPoint.y - devicePoint.y;
      var objFinalPosX = objPoint.x - devicePoint.x;
      // console.log([objFinalPosX, -objFinalPosZ, currentDeviceLong, currentDeviceLat])
      console.log([objFinalPosX, 0, -objFinalPosZ])
      setPos([objFinalPosX, 0, -objFinalPosZ])
    })
  // } else if (state === 1) {
  //   // Handle loss of tracking
  // }
}

  return (
    <ViroARScene onTrackingInitialized={onInitialized}>
      <ViroImage
        source={!showCircle ? require("./red-pin-big.png") : require("./blue-circle-big.png")}
        scale={[1, 1 ,1]}
        transformBehaviors={["billboard"]}
        position={pos}
        style={styles.helloWorldTextStyle}
      />
    </ViroARScene>
  );
};

export default () => {
  return (
    <ViroARSceneNavigator
      autofocus={true}
      worldAlignment="GravityAndHeading"
      initialScene={{
        scene: HelloWorldSceneAR,
      }}
      style={styles.f1}
    />
  );
};

var styles = StyleSheet.create({
  f1: {flex: 1},
  helloWorldTextStyle: {
    fontFamily: 'Arial',
    fontSize: 30,
    color: '#ffffff',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
});