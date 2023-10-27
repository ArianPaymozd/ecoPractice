import React, { useContext, useRef, useState } from 'react';
import { Dimensions } from 'react-native';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const [projectID, setProjectID] = useState("")
  const [curStation, setCurStation] = useState({})
  const [page, setPage] = useState(0)
  const [stationID, setStationID] = useState("")
  const stationIDRef = useRef(null)
  stationIDRef.current = stationID
  const [relocating, setRelocating] = useState(false)
  const relocatingRef = useRef(null)
  relocatingRef.current = relocating
  const [stationData, setStationData] = useState({})
  const stationDataRef = useRef(null)
  stationDataRef.current = stationData
  const [date1, setDate1] = useState("")
  const [date2, setDate2] = useState("")
  const [selectingCoord, setSelectingCoord] = useState(false)
  const selectingCoordRef = useRef(null)
  selectingCoordRef.current = stationData
  const [selectedCoord, setSelectedCoord] = useState([])
  const [map, setMap] = useState(true)
  const [images, setImages] = useState([])
  const [projectName, setProjectName] = useState("")
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('projects');
  const [featureCollection, setFeatureCollection] = useState({
    'type': 'FeatureCollection',
    'features': []
  })

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;

  const getStations = async (renew = false) => {
    setProjectID(localStorage.getItem('projectID'))
    if (localStorage.getItem('subProjectID') !== "undefined") {
      setStationID(localStorage.getItem('subProjectID'))
    }
    let data = await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/projects`, { 
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
            projectID: localStorage.getItem('projectID'),
        }),
    })
    let stationsJson = await data.json()
    let projObj = stationsJson.length ? stationsJson[0].projObj : []
    let images = stationsJson.length ? stationsJson[0].images : []
    const features = {
        'type': 'FeatureCollection',
        'features': []
    }
    for (const station of projObj) {
      if (!station.coordinates) continue
        const feature = {
            'type': 'Feature',
            'geometry': {
                'type': 'Point',
                'coordinates': station.coordinates
            },
            "properties": {
                "name": station.stationName,
                "id": station.stationID
            }
        }
        features.features.push(feature)
    }
    if (renew) {
      for (const image of images) {
        const expiration = parseInt(image.image.split("Expires=")[1].split("&")[0])
        if (Date.now() / 1000 > expiration) {
          await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/renew`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
            },
            body: JSON.stringify({...image, projectID: localStorage.getItem('projectID')}),
          })
        }
      }
      data = await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/projects`, { 
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
              projectID: localStorage.getItem('projectID'),
          }),
      })
      stationsJson = await data.json()
      projObj = stationsJson.length ? stationsJson[0].projObj : []
      images = stationsJson.length ? stationsJson[0].images : []
    }
    setFeatureCollection(features)
    setStationData(projObj)
    setImages(images)
    if (stationID.length > 0) {
      const cur = projObj.filter(station => station.stationID === stationID)[0]
      setCurStation(cur)
      setDate1(Object.keys(cur.stationData)[0])
      setDate2(Object.keys(cur.stationData)[0])
    }
    return projObj
  }

  return (
    <GlobalContext.Provider
      value={{
        featureCollection,
        stationID,
        stationIDRef,
        stationData,
        stationDataRef,
        curStation,
        date1,
        date2,
        page,
        projectID,
        selectedCoord,
        selectingCoord,
        selectingCoordRef,
        map,
        relocating, 
        relocatingRef,
        images,
        projectName,
        omnibarSelectionState,
        deviceHeight,
        deviceWidth,
        setOmnibarSelectionState,
        setProjectName,
        setImages,
        setRelocating,
        setMap,
        setSelectedCoord,
        setSelectingCoord,
        getStations,
        setProjectID,
        setPage,
        setDate1,
        setDate2,
        setCurStation,
        setStationData,
        setStationID,
        setFeatureCollection
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
