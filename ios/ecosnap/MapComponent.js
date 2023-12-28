import React, { useEffect, useRef, useState } from 'react'
import MapView, { Marker } from "react-native-maps"
import { useUniversalState } from '../Context';
import { useGlobalState } from './Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import GreyPin from "./pin-grey.svg"
import RedPin from "./pin-red.svg"
import {gridArea} from "./layoutHelpers"
REACT_APP_ECOSNAP_PROXY="https://ecoanalytics.org/ecosnap/api"


const MapComponent = (props) => {
  const {curStation, setStationData, stationData, getStations, setLeaving, setOmnibarSelectionState, setCurStation, setUploadProjectID, setShowMainNav} = useGlobalState()
  const {deviceHeight, deviceWidth, setStationID} = useUniversalState()
  const [initialLocation, setInitialLocation] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)
  const [newLocation, setNewLocation] = useState([])
  const [selectedStation, setSelectedStation] = useState(null)
  const [relocating, setRelocating] = useState(false)
  const [moved, setMoved] = useState(false)
  const [oldLocation ,setOldLocation] = useState([])
  const [unplaced ,setUnplaced] = useState([])
  const [placed, setPlaced] = useState([])
  const [showSelectionPopUp, setShowSelectionPopUp] = useState(false)
  const mapRef = useRef(null)

  useEffect(() => {
    const placed = []
    const unplaced = []
    for (const station of stationData) {
      if (!station.coordinates.length || station.unplaced) {
        station.unplaced = true
        unplaced.push(station)
      } else {
        placed.push(station)
      }
    }
    setPlaced(placed)
    setUnplaced(unplaced)
  }, [JSON.stringify(stationData)])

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

  const selectMarker = (station) => {
    getStations(false, station.stationID)
    setStationID(station.stationID)
    setNewLocation(station.unplaced ? initialLocation : station.coordinates)
    setSelectedStation(station)
    setUploadProjectID(station.stationID)
    setRelocating(false);
    setShowSelectionPopUp(false)
    setShowMainNav(false)
  }


  const deselectMarker = (station) => {
    getStations(false, selectedStation.stationID)
    setNewLocation([])
    setSelectedStation(null)
    setUploadProjectID("")
    setRelocating(false);
    setShowSelectionPopUp(false)
    setMoved(false)
    setShowMainNav(true)
  }

  const goToGallery = async () => {
    Object.keys(selectedStation.stationData).length ? setOmnibarSelectionState("gallery") : setOmnibarSelectionState("upload")
  }

  const relocateStation = async (stationID) => {
    const coords = stationData.filter(station => stationID === station.stationID)[0].coordinates
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/relocate`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        coordinates: coords,
        stationID: stationID,
      }),
    })
    setMoved(false)
    await getStations(false, stationID)
  }
  return (
    <>
      <MapView
        ref={ref => mapRef.current = ref}
        onLongPress={() => {deselectMarker(); setMoved(false)}}
        style={{height: deviceHeight, width: deviceWidth}}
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
        {placed.map((station, idx) => {
          if ((showFavorites && !station.favorite) || (selectedStation && selectedStation.stationID !== station.stationID)) return
          if (station.coordinates.length) return <Marker
              onSelect={() => null}
              onPress={() => {selectMarker(station)}}
              // onDeselect={() => {setNewLocation([]); setSelectedStation(null); setStationID(""); setMoved(false)}}
              onDrag={(e) => {setNewLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude])}}
              onDragEnd={(e) => {setMoved(true); setStationData(stationData.map(movedStation => {
                if (movedStation.stationID === station.stationID) movedStation.coordinates = [e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude]
                return movedStation
              }))}}
              onDragStart={(e) => {setOldLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude])}}
              key={idx}
              coordinate={{ latitude: station.coordinates[1], longitude: station.coordinates[0] }}
              title={null}
              draggable={selectedStation !== null}
              // pinColor={'red'}
              // onDragEnd={(e) => relocateStation({stationID: station.stationID, ...e.nativeEvent.coordinate})}
            >
              {selectedStation && selectedStation.stationID === station.stationID 
              ? <Text style={{position: "absolute", top: -20, width: 100}}>
                {station.stationName}
              </Text>
              : null}
              <RedPin  width={selectedStation && selectedStation.stationID === station.stationID ? 30 : 15}/>
            </Marker>
        })}
        {unplaced.map((station, idx) => {
          if ((!selectedStation && idx !== 0 && !relocating) || (selectedStation && selectedStation.stationID !== station.stationID)) return
          if (selectedStation && selectedStation.stationID !== station.stationID && relocating && selectedStation.unplaced) return
          return <Marker
            onPress={() => {setShowSelectionPopUp(true); setShowMainNav(false)}}
            onSelect={() => null}
            // onDeselect={() => {setShowSelectionPopUp(false); setNewLocation([]); setSelectedStation(null); setStationID(""); setMoved(false)}}
            onDrag={(e) => {setNewLocation([e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude])}}
            onDragEnd={(e) => {setMoved(true); setStationData(stationData.map(movedStation => {
              if (movedStation.stationID === station.stationID) movedStation.coordinates = [e.nativeEvent.coordinate.longitude, e.nativeEvent.coordinate.latitude]
              return movedStation
            }))}}
            onDragStart={() => {setOldLocation(initialLocation)}}
            key={idx}
            coordinate={station.coordinates.length ? { latitude: station.coordinates[1], longitude: station.coordinates[0] } : { latitude: initialLocation[1], longitude: initialLocation[0] }}
            title={null}
            draggable={selectedStation !== null}
          >
            {selectedStation && selectedStation.stationID === station.stationID 
            ? <Text style={{position: "absolute", top: -20, width: 100}}>
              {station.stationName}
            </Text>
            : null}
            {idx === 0 && !selectedStation ?  <Text style={{position: "absolute", top: -20, width: 100}}>{unplaced.length}</Text> : null}
            <GreyPin width={selectedStation && selectedStation.stationID === station.stationID ? 30 : 15} />
          </Marker>
        })}

  {/* <Marker
            coordinate={{ latitude: stationData[0].coordinates[1], longitude: stationData[0].coordinates[0] }}
            title={stationData[0].stationName}
          /> */}
      </MapView>
      <View style={{...gridArea(844, 9, [0, 0, 150, 9]), backgroundColor: "black", flexDirection: 'row', alignItems: "center", justifyContent: "space-between"}}>
          <View style={{flexDirection: 'row', alignItems: "space-between"}}>
            {!selectedStation ? <TouchableOpacity onPress={() => {setLeaving(true)}}><Text style={{color: "white"}}>Leave</Text></TouchableOpacity> : <TouchableOpacity onPress={() => {deselectMarker()}} ><Text style={{color: "white"}}>Deselect</Text></TouchableOpacity>}
            <Text style={{color: "white", fontSize: 40, fontWeight: "bold"}}>Map</Text>
          </View>
          {moved ? <TouchableOpacity onPress={() => relocateStation(selectedStation.stationID)} ><Text style={{color: "white"}}>Save</Text></TouchableOpacity> : null}
      </View>
      {selectedStation 
        ? <View style={{...gridArea(844, 9, [650, 7, 700, 9]), alignItems: "center", justifyContent: "space-between"}}>
              <TouchableOpacity onPress={() => zoomToStations()}><Text>Center</Text></TouchableOpacity>
        </View>
        : null
      }
      {newLocation.length
      ? <View style={{...gridArea(844, 9, [200, 3, 230, 6]), backgroundColor: "gray", justifyContent: "center", alignItems: "center"}}>
        <Text>(Optional: Drag and drop pin)</Text>
        <Text style={{color: "white"}}>{Math.abs(newLocation[1]).toFixed(4)}{newLocation[1] >= 0 ? "N" : "S"} {Math.abs(newLocation[0]).toFixed(4)}{newLocation[0] >= 0 ? "E" : "W"}</Text>
      </View>
      : null}
      {moved
        ? <View style={{...gridArea(844, 9, [700, 0, 770, 9]), flexDirection: "row", justifyContent: "center", alignItems: "center"}}>
            <TouchableOpacity onPress={() => {setStationData(stationData.map(movedStation => {
                if (movedStation.stationID === selectedStation.stationID) movedStation.coordinates = oldLocation
                return movedStation
              })); setMoved(false)}}><Text>Cancel</Text></TouchableOpacity>
        </View>
        : null
      }
      {showSelectionPopUp
        ? <View style={{...gridArea(844, 9, [600, 0, 844, 9]), backgroundColor: "gray", justifyContent: "center", alignItems: "center"}}>
          <TouchableOpacity onPress={() => {setShowSelectionPopUp(false); setShowMainNav(true)}} ><Text>Back</Text></TouchableOpacity>
          <Text>Location Needed ({unplaced.length})</Text>
          <ScrollView>
          {unplaced.map((station, idx) => {
            return (
              <View key={idx} style={{width: 400, flexDirection: "row", justifyContent: "space-between"}}>
                {Object.keys(station.stationData).length 
                ? <Image style={{height: 200, width: 200}} source={{uri: station.stationData[Object.keys(station.stationData)[0]]["N"].fileData}} />
                : <Text>No Images For This Station</Text>}
                <View>
                  <Text>{station.stationName}</Text>
                  <Text>Location Required</Text>
                  <TouchableOpacity onPress={() => selectMarker(station)}><Text>Select</Text></TouchableOpacity>
                </View>
              </View>
            )
          })}
          </ScrollView>
        </View>
        : null
      }
    </>
  )
};

export default MapComponent