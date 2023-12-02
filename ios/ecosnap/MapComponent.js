import React, { useEffect, useRef, useState } from 'react'
import MapView, { Marker } from "react-native-maps"
import { useUniversalState } from '../Context';
import { useGlobalState } from './Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Text, View } from 'react-native';
import GreyPin from "./pin-grey.svg"
import RedPin from "./pin-red.svg"

REACT_APP_ECOSNAP_PROXY="https://ecoanalytics.org/ecosnap/api"


const MapComponent = (props) => {
  const {curStation, stationData, getStations} = useGlobalState()
  const {deviceHeight, deviceWIdth} = useUniversalState()
  const [initialLocation, setInitialLocation] = useState([0, 0])
  const [showFavorites, setShowFavorites] = useState(false)

  useEffect(() => {
    let lat = 0
    let long = 0
    let parsed = 0
    for (const station of stationData) {
      if (station.coordinates.length === 2) {
        lat += station.coordinates[1]
        long += station.coordinates[0]
        parsed += 1
      }
    }
    lat = lat / parsed
    long = long / parsed
    console.log([long, lat])
    setInitialLocation([long, lat])
  }, [])

  const relocateStation = async ({latitude, longitude, stationID}) => {
    console.log([longitude, latitude])
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/relocate`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        coordinates: [longitude, latitude],
        stationID: stationID,
      }),
    })
    await getStations()
  }
  return (
    <MapView
        style={{height: deviceHeight, width: deviceWIdth}}
        initialRegion={{
        latitude: initialLocation[1],
        longitude: initialLocation[0],
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }}
    >
      <View style={{height: 200, width: 200, backgroundColor: "Black"}}>

      </View>
      {stationData.map((station, idx) => {
        if (station.coordinates.length) return <Marker
          key={idx}
          coordinate={{ latitude: station.coordinates[1], longitude: station.coordinates[0] }}
          title={station.stationName}
          draggable
          pinColor={'red'}
          onDragEnd={(e) => relocateStation({stationID: station.stationID, ...e.nativeEvent.coordinate})}
       />
      })}
      {stationData.map((station, idx) => {
        if (!station.coordinates.length) return <Marker
          key={idx}
          coordinate={{ latitude: initialLocation[1], longitude: initialLocation[0] }}
          title={station.stationName}
          draggable
          pinColor={'tan'}
          onDragEnd={(e) => relocateStation({stationID: station.stationID, ...e.nativeEvent.coordinate})}
        />
      })}

{/* <Marker
          coordinate={{ latitude: stationData[0].coordinates[1], longitude: stationData[0].coordinates[0] }}
          title={stationData[0].stationName}
        /> */}
    </MapView>
  )
};

export default MapComponent