import React, { useEffect, useRef, useState } from 'react'
import MapView, { Marker } from "react-native-maps"
import { useUniversalState } from '../Context';
import { useGlobalState } from './Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button, Text, View } from 'react-native';
import GreyPin from "./pin-grey.svg"
import RedPin from "./pin-red.svg"
import {gridArea} from "./layoutHelpers"
REACT_APP_ECOSNAP_PROXY="https://ecoanalytics.org/ecosnap/api"


const MapComponent = (props) => {
  const {curStation, stationData, getStations, setLeaving, setOmnibarSelectionState} = useGlobalState()
  const {deviceHeight, deviceWIdth, setStationID} = useUniversalState()
  const [initialLocation, setInitialLocation] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)
  const [newLocation, setNewLocation] = useState([])
  const [selectedStation, setSelectedStation] = useState(null)
  const [relocating, setRelocating] = useState(false)
  const mapRef = useRef(null)

  // useEffect(() => {
  //   const coords = []
  //   for (const station of stationData) {
  //     if (station.coordinates.length === 2) {
  //       coords.push(station.coordinates.reverse())
  //     }
  //   }
  //   console.log(coords)
  //   if (mapRef !== null) mapRef.current.onMapReady(() => {
  //     console.log("ready")
  //   })
  // }, [JSON.stringify(mapRef)])

  const zoomToStations = () => {
    const coords = []
    for (const station of stationData) {
      if (station.coordinates.length === 2) {
        coords.push({latitude: station.coordinates[1], longitude: station.coordinates[0]})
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
    })

  }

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
    <>
      <MapView
        ref={ref => mapRef.current = ref}
        style={{height: deviceHeight, width: deviceWIdth}}
        onRegionChangeComplete={(region) => {
          if (initialLocation.length) return
          setInitialLocation([region.longitude, region.latitude])
        }}
        onMapReady={(map) => {zoomToStations()}}
        // initialRegion={{
        // latitude: initialLocation[1],
        // longitude: initialLocation[0],
        // latitudeDelta: 0.0922,
        // longitudeDelta: 0.0421,
        // }}
      >
        {stationData.map((station, idx) => {
          if (showFavorites && !station.favorite) return
          if (station.coordinates.length) return <Marker
            onSelect={() => {setNewLocation(station.coordinates); setSelectedStation(station); setStationID(station.stationID); setRelocating(false)}}
            onDeselect={() => {setNewLocation([]); setSelectedStation(null); setStationID("")}}
            onDrag={(e) => {[e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude]}}
            key={idx}
            coordinate={{ latitude: station.coordinates[1], longitude: station.coordinates[0] }}
            title={station.stationName}
            draggable={selectedStation !== null && relocating && station.stationID === station.stationID}
            pinColor={'red'}
            // onDragEnd={(e) => relocateStation({stationID: station.stationID, ...e.nativeEvent.coordinate})}
        />
        })}
        {stationData.map((station, idx) => {
          if (showFavorites && !station.favorite) return
          if (!station.coordinates.length) return <Marker
            key={idx}
            coordinate={{ latitude: initialLocation[1], longitude: initialLocation[0] }}
            title={station.stationName}
            draggable
            pinColor={'tan'}
            onDragEnd={(e) => setNewLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude])}
          />
        })}

  {/* <Marker
            coordinate={{ latitude: stationData[0].coordinates[1], longitude: stationData[0].coordinates[0] }}
            title={stationData[0].stationName}
          /> */}
      </MapView>
      <View style={{...gridArea(844, 9, [0, 0, 150, 9]), backgroundColor: "black", flexDirection: 'row', alignItems: "center", justifyContent: "space-between"}}>
          <View style={{flexDirection: 'row', alignItems: "space-between"}}>
            <Button onPress={() => setLeaving(true)} title="leave" />
            <Text style={{color: "white"}}>Map</Text>
          </View>
          <Button title="show favorites" onPress={() => setShowFavorites(prev => !prev)} />
      </View>
      {selectedStation 
        ? <View style={{...gridArea(844, 9, [185, 7, 700, 9]), alignItems: "center", justifyContent: "space-between"}}>
            <View>
              <Button onPress={() => setRelocating(true)} title={relocating ? "relocating" : "relocate"} />
              <Button onPress={() => {Object.keys(selectedStation.stationData).length ? setOmnibarSelectionState("gallery") : setOmnibarSelectionState("upload")}} title="photos" />
            </View>
              <Button onPress={() => zoomToStations()} title="center" />
        </View>
        : null
      }
    </>
  )
};

export default MapComponent