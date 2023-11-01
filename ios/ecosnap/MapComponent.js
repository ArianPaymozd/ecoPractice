import React, { useEffect, useRef } from 'react'
import MapView, { Marker } from "react-native-maps"
import { useUniversalState } from '../Context';
import { useGlobalState } from './Context';


const MapComponent = (props) => {
  const {curStation} = useGlobalState()
  const {deviceHeight, deviceWIdth} = useUniversalState()
  useEffect(() => {
    console.log({ lat: curStation.coordinates[1], lng: curStation.coordinates[0] })
  })
  return (
    <MapView
        style={{height: deviceHeight, width: deviceWIdth}}
        initialRegion={{
        latitude: curStation.coordinates[1],
        longitude: curStation.coordinates[0],
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }}
    >
    <Marker
      coordinate={{ latitude: curStation.coordinates[1], longitude: curStation.coordinates[0] }}
      title={curStation.stationName}
    />
    </MapView>
  )
};

export default MapComponent