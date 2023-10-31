import React, { useEffect, useRef } from 'react'
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
import { useGlobalState } from './Context';
import bbox from '@turf/bbox';
import { useUniversalState } from '../Context';

mapboxgl.accessToken = 'pk.eyJ1IjoidmFycmVuLWVjbyIsImEiOiJja3JwZXA3N2wwaXN2Mm9tdzBsdGF5OW9pIn0.WEMuFGOXBc3Q8uKqBc7rGw';

const MapComponent = (props) => {
  const {relocatingRef, getStations, setRelocating, featureCollection, stationDataRef, setCurStation, setDate1, setDate2, selectingCoordRef, setSelectedCoord, setSelectingCoord, setMap, stationData} = useGlobalState()
  const {stationIDRef, setStationID} = useUniversalState()
  const {open, setDir, setCaption1, setCaption2} = props
  const map = useRef(null)
  const mapContainer = useRef(null)
  const [lng, setLng] = React.useState(-103.5917);
  const [lat, setLat] = React.useState(40.6699);
  const [zoom, setZoom] = React.useState(2);
    useEffect(() => {
        if (map.current) return; // initialize map only once
            map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v11',
            center: [lng, lat],
            zoom: zoom,
        });
            map.current.addControl(
            new MapboxGeocoder({
                accessToken: 'pk.eyJ1IjoidmFycmVuLWVjbyIsImEiOiJja3JwZXA3N2wwaXN2Mm9tdzBsdGF5OW9pIn0.WEMuFGOXBc3Q8uKqBc7rGw',
                mapboxgl: mapboxgl,
            })
        );
        updateBoundingBox();
    }, []);

    const updateBoundingBox = () => {
      try{
        if (featureCollection.features.length > 0) {
        const zoomBounds = bbox(featureCollection);
        map.current.fitBounds(zoomBounds, { padding: 100 });
        } else {
        map.current.fitBounds([-167.34375, 1.757537, -49.570313, 72.816074]);
        }
      } catch (error) {
        console.log(error)
      }
    };
  useEffect(() => {
    if (map.current && map.current.getSource('photos')){
      map.current.getSource('photos').setData(featureCollection)
      updateBoundingBox();
    }
  }, [featureCollection])
    
  useEffect(() => {
    if (!map.current) return;
    // wait for map to initialize
    map.current.on('idle',function(){
        map.current.resize()
    })
    map.current.on('load', () => {
      if (
        !map.current.getLayer('clusters') &&
        !map.current.getLayer('station_circle') &&
        !map.current.getLayer('station_label')
      ) {
        updateBoundingBox();

        map.current.addSource('photos', {
          type: 'geojson',

          data: featureCollection,
          // cluster: true,
          // clusterMaxZoom: 14, // Max zoom to cluster points on
          // clusterRadius: 50, // Radius of each cluster when clustering points (defaults to 50)
        });


        map.current.addLayer({
          id: 'station_circle',
          interactive: true,
          type: 'circle',
          source: 'photos',
          filter: ['!=', 'cluster', true],
          paint: {
            'circle-color': 'rgb(247, 105, 80)',
            'circle-opacity': 0.8,
            'circle-radius': 5,
          },
        });
        map.current.addLayer({
          id: 'station_label',
          type: 'symbol',
          source: 'photos',
          layout: {
            'text-field': ['get', 'name'],

            'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
            'text-size': 11,
            'text-variable-anchor': ['top', 'bottom', 'left', 'right'],
            'text-radial-offset': 0.8,
            'text-justify': 'auto',
          },
          paint: {
            'text-color': 'black',
          },
        });
        // map.current.doubleClickZoom.disable();

        // map.current.on('click', 'station_circle', (e) => {
        //   handleClusterClicked(e);
        // });

        // map.current.on('mouseenter', 'station_circle', () => {
        //   map.current.getCanvas().style.cursor = 'pointer';
        // });
        // map.current.on('mouseleave', 'station_circle', () => {
        //   map.current.getCanvas().style.cursor = '';
        // });

        // map.current.on('dblclick', (e) => {
        //   const randomNumber = [...Array(16)]
        //     .map(() => Math.floor(Math.random() * 16).toString(16))
        //     .join('');

        //   const tempArray = [e.lngLat.lng, e.lngLat.lat];

        //   let createPoint = point(tempArray);
        //   createPoint['properties'] = {};
        //   let pointProperties = createPoint['properties'];
        //   // const stationNumber = props.featureCollectionObject.features.length;
        //   console.log(props.featureCollectionObject.features);
        //   pointProperties['stationNumber'] = Number(stationNumber.current) + 1;
        //   console.log(Number(stationNumber.current) + 1);
        //   const todaysDate = new Date().toISOString().split('T')[0];
        //   pointProperties['dates'] = {
        //     [todaysDate]: {
        //       NW: {},
        //       N: {},
        //       NE: {},
        //       E: {},
        //       SE: {},
        //       S: {},
        //       SW: {},
        //       W: {},
        //     },
        //   };
        //   pointProperties['id'] = randomNumber;
        //   createPoint['id'] = randomNumber;

        //   props.setFeatureCollectionObject((prev) => {
        //     console.log('print inside mapcompoennt set state');
        //     const features = prev.features;
        //     features.push(createPoint);
        //     return {
        //       ...prev,
        //       features,
        //     };
        //   });

        //   props.setStationNumber((prev) => prev + 1);
        // });
        map.current.on('click', async (e) => {
          if (relocatingRef.current) {
            setMap(false)
            // let selected = {}
            // const filtered = stationDataRef.current.filter((station) => {
            //   if (station.stationID === stationIDRef.current) {selected = station}
            //   return station.stationID !== stationIDRef.current
            // })
            // selected.coordinates[0] = e.lngLat.lng
            // selected.coordinates[1] = e.lngLat.lat
            // console.log(selected)
            // filtered.push(selected)
            // console.log(filtered)
            const newStationsData = await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/relocate`, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
              },
              body: JSON.stringify({
                  coordinates: [e.lngLat.lng, e.lngLat.lat],
                  stationID: stationIDRef.current
              }),
            })
            const newStations = await newStationsData.json()
            await getStations()
            setRelocating(false)
            }
        });
        map.current.on('click', (e) => {
          if (selectingCoordRef.current) {
            setMap(false)
            setSelectedCoord([e.lngLat.lng, e.lngLat.lat])
            setSelectingCoord(false)
          }
        });
        map.current.on('click', 'station_circle', (e) => {
          const selected = stationDataRef.current.filter(station => {return station.stationID === e.features[0].properties.id})[0]
          setStationID(selected.stationID)
          setCurStation(selected)
          setDate1(Object.keys(selected.stationData)[0])
          setDate2(Object.keys(selected.stationData)[0])
          setDir(0)
          setCaption1(selected.stationData[Object.keys(selected.stationData)[0]].N.caption)
          setCaption2(selected.stationData[Object.keys(selected.stationData)[0]].N.caption)
        });
      }
    });
  }, []);

  return <div className="mapbox-map" ref={mapContainer}></div>;
};

export default MapComponent