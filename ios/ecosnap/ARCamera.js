import React, {useState} from 'react';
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

import { useGlobalState } from './Context';

const HelloWorldSceneAR = () => {
  const {uploadProjectID, stationData} = useGlobalState()
  const [text, setText] = useState('Initializing AR...');
  const [pos, setPos] = useState([0, 1, -2])
  const [rotation, setRotation] = useState([0, 0, 0])

 const latLongToMerc = (lat_deg, lon_deg) => {
  var lon_rad = (lon_deg / 180.0 * Math.PI)
  var lat_rad = (lat_deg / 180.0 * Math.PI)
  var sm_a = 6378137.0
  var xmeters  = sm_a * lon_rad
  var ymeters = sm_a * Math.log((Math.sin(lat_rad) + 1) / Math.cos(lat_rad))
  return ({x:xmeters, y:ymeters});
}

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
  if (state === 2) {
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
  } else if (state === 1) {
    // Handle loss of tracking
  }
}

  return (
    <ViroARScene onTrackingUpdated={onInitialized}>
      <ViroImage
        source={require("./red-pin-big.png")}
        scale={[1, 1 ,1]}
        // rotation={[0, 180, 0]}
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