import {
  Button,
  Image,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  StyleSheet,
  Touchable,
  Pressable,
} from 'react-native';
import * as Print from 'expo-print';
import { useUniversalState } from '../Context';
import { shareAsync } from 'expo-sharing';
import { WebView } from 'react-native-webview';
import { useGlobalState } from './Context';
import { gridArea } from '../layoutHelpers';
import { useRef, useState } from 'react';
import Canvas, { Image as CanvasImage, Path2D, ImageData } from 'react-native-canvas';
import CalendarPicker from 'react-native-calendar-picker';
import MapView, { Marker } from 'react-native-maps';

import EcoLeave from './assets/icons/EcoLeave.svg';
import EcoFilter from './assets/icons/EcoFilter.svg';
import EcoDownload from './assets/icons/EcoDownload.svg';
import EcoPreview from './assets/icons/EcoPreview.svg';
import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import EcoDownArrow from './assets/icons/EcoDownArrow.svg';

import Pdf from 'react-native-pdf';

const Export = () => {
  const { images, stationData, setShowMainNav, setLeaving } = useGlobalState();
  const { deviceHeight, deviceWidth, stationID, projectName } = useUniversalState();
  const [exports, setExports] = useState([]);
  const [pdfUri, setPdfUri] = useState('');
  const canvasRef = useRef(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterSize, setFilterSize] = useState([400, 1, 844, 8]);
  const [filterState, setFilterState] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDirs, setSelectedDirs] = useState([]);
  const [selectedStations, setSelectedStations] = useState([]);
  const [filteredImages, setFilteredImages] = useState(images);
  const [renderMap, setRenderMap] = useState(false);
  const [curMapCoord, setCurMapCoord] = useState(null);
  const [exportState, setExportState] = useState(false);
  const [showExportPopup, setShowExportPopup] = useState(false);
  const mapRef = useRef(null);

  const handleCheck = async (date, dir, idx) => {
    if (exports.length >= 500) return;
    let newExports = exports;
    if (
      exports.some((item) => item.dir === dir && item.date === date && item.stationID === stationData[idx].stationID)
    ) {
      newExports = exports.filter(
        (station) => station.stationID !== stationData[idx].stationID || station.dir !== dir || station.date !== date
      );
    } else {
      newExports = [
        ...newExports,
        {
          stationID: stationData[idx].stationID,
          stationName: stationData[idx].stationName,
          dir: dir,
          date: date,
          coords: stationData[idx].coordinates,
          data: stationData[idx].stationData,
        },
      ];
    }
    setExports(newExports);
  };

  const handleCheckAll = () => {
    let newExports = [];
    for (const image of filteredImages) {
      const idx = stationData.findIndex((station) => station.stationID === image.stationID);
      
    if (
      exports.length === filteredImages.length
    ) {
      newExports = []
    } else {
      newExports = [
        ...newExports,
        {
          stationID: stationData[idx].stationID,
          stationName: stationData[idx].stationName,
          dir: image.dir,
          date: image.date,
          coords: stationData[idx].coordinates,
          data: stationData[idx].stationData,
        },
      ];
    }
    }
    setExports(newExports);
    console.log(exports);
  };

  const getDataURL = async (link) => {
    const canvas = canvasRef.current;
    let imgElement = new CanvasImage(canvas, 300, 400);
    imgElement.crossOrigin = 'Anonymous';
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    // Draw the image
    let dataURL = '';
    imgElement.onload = async function () {
      canvas.width = 400;
      canvas.height = 300;

      await ctx.drawImage(imgElement, 0, 0, 400, 300);
      dataURL = await canvas.toDataURL();
      return dataURL;
    };
    imgElement.src = link;
    const res = await imgElement.onload();
    return res;
  };

  const print = async (preview = false) => {
    setRenderMap(true);
    function removeDuplicates(arr) {
      const jsonObject = arr.map((item) => JSON.stringify(item));
      const uniqueSet = new Set(jsonObject);
      console.log(uniqueSet);
      const uniqueArray = Array.from(uniqueSet).map(JSON.parse);

      return uniqueArray;
    }
    const createTable = (item, images, lastDate, idx) => {
      return `
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
          <style>
            table {
              border: 1px solid black;
              width: 100%;
              height: 100%;
              border-collapse: collapse
            }

            td {
              padding: 0;
              border: 1px solid black;
              position: relative;
            }

            tr {
              height: 40px
            }

            img {
              position: absolute;
              top: 3;
              left: 3;
              width: 337;
              height: 233
            }


          </style>
        </head>
        <body>
         <table cellpadding="0" cellspacing="0" id="mytable">
            <tbody>
              <tr>
                <td align="left" colspan="8">${projectName}</td>
                <td align="left" colspan="2">Station No. ${idx}</td>
                <td align="left" colspan="2">Direction: ${item.dir}</td>
              </tr>
              <tr>
                <td colspan=4 rowspan="3" align=center >2024 PHOTO TO BE ADDED<img src=${item.map} /></td>
                <td colspan=4 rowspan="3" align=center><img src="${images[0].image}"/></td>
                <td colspan=4 rowspan="3" align="center">${
                  images.length > 1 ? ` <img src="${images[1].image}"/>` : `${lastDate + 1} PHOTO TO BE ADDED`
                }</td>
              </tr>
              <tr></tr>
              <tr></tr>
              <tr>
                <td colspan="4" align="center">${item.stationName} <br/> (${item.coords[1].toFixed(
                  6
                )}, ${item.coords[0].toFixed(6)})</td>
                <td colspan="4" align="center" >Photo 1: ${images[0].date}. ${
                  images[0].caption ? images[0].caption : ''
                }</td>
                <td colspan="4" align="center" >${
                  images.length > 1 ?
                    `Photo 2: ${images[1].date}. ${images[1].caption ? images[1].caption : ''}`
                  : `Placeholder for ${lastDate + 1} photo`
                }</td>
              </tr>
              <tr>

                <td colspan="4" rowspan="3" align="center">
                ${
                  images.length >= 3 ?
                    ` <img src="${images[2].image}"/>`
                  : `${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 3))} PHOTO TO BE ADDED`
                }
                <td colspan="4" rowspan="3" align="center">
                ${
                  images.length >= 4 ?
                    ` <img src="${images[3].image}"/>`
                  : `${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 4))} PHOTO TO BE ADDED`
                }</td>
                <td colspan="4" rowspan="3" align="center">
                ${
                  images.length >= 5 ?
                    ` <img src="${images[4].image}"/>`
                  : `${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 5))} PHOTO TO BE ADDED`
                }</td>
              </tr>
              <tr></tr>
              <tr></tr>
              <tr>
                <td colspan="4" align="center">
                ${
                  images.length >= 3 ?
                    `Photo 3: ${images[2].date}. ${images[2].caption ? images[2].caption : ''}`
                  : `Placeholder for ${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 3))} photo`
                }
                </td>
                <td colspan="4" align="center">
                ${
                  images.length >= 4 ?
                    `Photo 4: ${images[3].date}. ${images[3].caption ? images[3].caption : ''}`
                  : `Placeholder for ${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 4))} photo`
                }</td>
                <td colspan="4" align="center">
                ${
                  images.length >= 5 ?
                    `Photo 5: ${images[4].date}. ${images[4].caption ? images[4].caption : ''}`
                  : `Placeholder for ${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 5))} photo`
                }</td>
              </tr>
            </tbody>
          </table>
          <div style='height: 16px'></div>
          </body>
          </html`;
    };
    const done = {};
    const tables = [];
    const maps = {};
    for (const index in exports) {
      const item = exports[index];
      if (done[item.stationID]) {
        if (done[item.stationID][item.dir]) {
          continue;
        } else {
          done[item.stationID][item.dir] = true;
        }
      } else {
        done[item.stationID] = { [item.dir]: true };
      }
      if (!maps[item.stationID]) {
        const station = stationData.filter((station) => station.stationID === item.stationID)[0];
        setCurMapCoord([station.coordinates[1], station.coordinates[0]]);
        mapRef.current.fitToCoordinates([[station.coordinates[1], station.coordinates[0]]], {
          // animated: true,
          edgePadding: {
            top: 240,
            right: 40,
            bottom: 140,
            left: 40,
          },
        });
        const screenshot = await mapRef.current.takeSnapshot({
          width: 300, // optional, when omitted the view-width is used
          height: 300, // optional, when omitted the view-height is used
          format: 'png', // image formats: 'png', 'jpg' (default: 'png')
          region: {
            latitude: station.coordinates[1],
            longitude: station.coordinates[0],
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          },
          quality: 0.8, // image quality: 0..1 (only relevant for jpg, default: 1)
          result: 'base64', // result types: 'file', 'base64' (default: 'file')
        });
        // console.log(screenshot)
        maps[item.stationID] = 'data:image/png;base64,' + screenshot;
        item.map = 'data:image/png;base64,' + screenshot;
      } else {
        item.map = maps[item.stationID];
      }
      let lastDate = 0;
      let curImages = removeDuplicates(
        images.filter((image) => image.stationID === item.stationID && image.dir === item.dir)
      );
      for (const image of curImages) {
        const maxYear = parseInt(image.date.replace(/-/g, '').substr(0, 4));
        if (maxYear > lastDate) lastDate = maxYear;
        //   const newImage = await getDataURL(`${image.image}&dontcache=${Date.now()}`)
        //   image.image = newImage
      }
      const stationNumber = stationData.filter((station) => station.stationID === item.stationID)[0].stationNumber;
      tables.push(createTable(item, curImages, lastDate, stationNumber === undefined ? 0 : stationNumber, maps));
    }
    const html = tables.join('');
    const { uri } = await Print.printToFileAsync({ html, width: 842, height: 595 });
    preview ? setPdfUri(uri) : await shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
  };

  const dirMap = [
    { label: 'North', value: 'N' },
    { label: 'Northeast', value: 'NE' },
    { label: 'East', value: 'E' },
    { label: 'Southeast', value: 'SE' },
    { label: 'South', value: 'S' },
    { label: 'Southwest', value: 'SW' },
    { label: 'West', value: 'W' },
    { label: 'Northwest', value: 'NW' },
  ];

  const filterPage = () => {
    //replace 400 with your initial start row in the variable below
    const defaultFilterArea = [414, 1, 844, 8];
    const defaultFilterHeight = Math.round(((844 - 400) / 844) * deviceHeight);
    const backButtonHeight = defaultFilterHeight * 0.15;
    const dateButtonHeight = defaultFilterHeight * 0.2;
    const directionButtonHeight = defaultFilterHeight * 0.25;
    const photoStationButtonHeight = defaultFilterHeight * 0.2;
    const dirButtonStyle = {
      height: 46,
      width: deviceWidth * 0.17,
      marginHorizontal: deviceWidth * 0.027,
      marginBottom: 24,
      borderRadius: 9999,
    };
    const totalWidth = deviceWidth * 0.92;
    const stationRowHeight = Math.ceil(10 / 3) * 56;
    const stationRowNumber = stationRowHeight / (deviceHeight / 844);
    const stationRowStart = 844 - stationRowNumber - 414;
    const stationButtonStyle = {
      height: 40,
      width: totalWidth / 3 - 20,
      // marginHorizontal: deviceWidth * 0.027,
      marginHorizontal: 10,
      marginBottom: 16,
      borderRadius: 5,
    };
    const directions = ['N', 'S', 'E', 'W', 'NE', 'SE', 'NW', 'SW'];
    const openDate = () => {
      if (filterState === 'date') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('date');
        setFilterSize([74, 1, 844, 8]);
      }
    };
    const openDir = () => {
      if (filterState === 'dir') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('dir');
        setFilterSize([218, 1, 844, 8]);
      }
    };
    const openStation = () => {
      if (filterState === 'station') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('station');
        setFilterSize([stationRowStart, 1, 844, 8]);
      }
    };

    const setDate = (date) => {
      setSelectedDate(JSON.stringify(date).substring(1, 11));
    };
    const setDirs = (dir) => {
      console.log(selectedDirs);
      if (selectedDirs.includes(dir)) {
        const newDirs = selectedDirs.filter((i) => i !== dir);
        setSelectedDirs(newDirs);
      } else {
        setSelectedDirs((prev) => [...prev, dir]);
      }
    };
    const setStations = (stationID) => {
      if (selectedStations.includes(stationID)) {
        const newStations = selectedStations.filter((i) => i !== stationID);
        setSelectedStations(newStations);
      } else {
        setSelectedStations((prev) => [...prev, stationID]);
      }
    };
    const clearFilters = () => {
      setSelectedDate(null);
      setSelectedDirs([]);
      setSelectedStations([]);
      setFilteredImages(images);
    };
    const applyFilters = () => {
      let newImages = images;
      if (selectedDate) {
        console.log('ASDASDAS');
        newImages = newImages.filter((img) => {
          return img.date === selectedDate;
        });
      }
      if (selectedStations.length) {
        newImages = newImages.filter((img) => {
          return selectedStations.includes(img.stationID);
        });
      }
      if (selectedDirs.length) {
        newImages = newImages.filter((img) => {
          return selectedDirs.includes(img.dir);
        });
      }
      setFilteredImages(newImages);
      setShowFilter(false);
      setShowMainNav(true);
    };
    return (
      <View style={{ ...gridArea(844, 9, filterSize), backgroundColor: 'black', ...styles.popup }}>
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: 28 }}>
          <TouchableOpacity
            onPress={() => {
              setShowFilter(false);
              setShowMainNav(true);
            }}
            style={{ width: 27 }}
          >
            <EcoBackArrow />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Filter</Text>
        </View>
        <View style={{ ...styles.line, paddingBottom: 20 }}></View>

        {filterState === 'date' ?
          <View style={{ paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#5a5a5a' }}>
            <TouchableOpacity
              onPress={() => openDate()}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Date</Text>
              <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>

            <View style={{ marginTop: 28 }}>
              <CalendarPicker
                onDateChange={setDate}
                textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
                selectedDayStyle={{ backgroundColor: '#76b1cc' }}
                selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}
                monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
                yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
                todayBackgroundColor='#1e1e1e'
                todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
              />
            </View>
          </View>
        : <View>
            <TouchableOpacity
              onPress={() => openDate()}
              style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Date</Text>
                <EcoDownArrow />
              </View>
              {/* {selectedDate.length === 0 ? null : <Text style={{...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12}}>Selected: {selectedDate}</Text>} */}
            </TouchableOpacity>
          </View>
        }

        {/* <TouchableOpacity
          onPress={() => {
            openDate();
          }}
        >
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20}}>
            <Text style={{ color:'#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Date</Text>
            {filterState === 'date' ? <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} /> : <EcoDownArrow />}
          </View>

        </TouchableOpacity>
        {filterState === 'date' ?
          <View style={{paddingVertical: 28}}>
            <CalendarPicker 
              onDateChange={setDate} 
              textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
              selectedDayStyle={{ backgroundColor: '#76b1cc' }}
              selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}
              monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
              yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
              todayBackgroundColor='#1e1e1e'
              todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }} />
            </View>
        : null} */}

        {filterState === 'dir' ?
          <View style={{ paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#5a5a5a' }}>
            <TouchableOpacity
              onPress={() => openDir()}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: selectedDirs.length === 0 ? 28 : 0,
              }}
            >
              <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Direction</Text>
              <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
            {selectedDirs.length === 0 ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 16, marginBottom: 28 }}>
                Selected: {selectedDirs.join(', ')}
              </Text>
            )}

            <View style={{ height: 130, flexWrap: 'wrap', flexDirection: 'row' }}>
              {directions.map((dir, idx) => {
                return (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setDirs(dir);
                    }}
                  >
                    <View
                      style={{
                        ...dirButtonStyle,
                        backgroundColor: selectedDirs.includes(dir) ? '#76b1cc' : '#3f3f3f',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text
                        style={{
                          ...styles.medium,
                          fontSize: 15,
                          color: selectedDirs.includes(dir) ? '#f1f1f1' : '#cccccc',
                        }}
                      >
                        {dir}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        : <View>
            <TouchableOpacity
              onPress={() => openDir()}
              style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Direction</Text>
                <EcoDownArrow />
              </View>
              {selectedDirs.length === 0 ? null : (
                <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12 }}>
                  Selected: {selectedDirs.join(', ')}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        }
        {/* 
        <TouchableOpacity onPress={() => openDir()}>
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20}}>
            <Text style={{ color:'#ededed', fontSize: 15, fontFamily: 'Poppins-Medium', marginBottom: filterState === 'dir' ? 28 : 0}}>Direction</Text>
            {filterState === 'dir' ? <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} /> : <EcoDownArrow />}
          </View>
          {selectedDirs.length === 0 ? null : <Text style={{...styles.italicText, color: '#cccccc', fontSize: 13}}>Selected: {selectedDirs}</Text>}
          {filterState === 'dir' ? null : <View style={{...styles.line}}></View>}
        </TouchableOpacity>
        {filterState === 'dir' ?
          <View style={{ height: 140, flexWrap: 'wrap', flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#5a5a5a' }}>
            {directions.map((dir, idx) => {
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => {
                    setDirs(dir);
                  }}
                >
                  <View style={{ ...dirButtonStyle, backgroundColor: selectedDirs.includes(dir) ? '#76b1cc' : '#3f3f3f', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ ...styles.medium, fontSize: 15, color: selectedDirs.includes(dir) ? "#f1f1f1" : "#cccccc" }}>{dir}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        : null} */}

        {filterState === 'station' ?
          <View>
            <View>
              <TouchableOpacity onPress={() => openStation()} style={{ paddingVertical: 20 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Photo Station(s)</Text>
                  <EcoDownArrow />
                </View>
                {/* {selectedStations.length === 0 ? null : <Text style={{...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12}}>Selected:{" "}
                  {stationData.map((station, idx) => {
                    if (selectedStations.includes(station.stationID)) return selectedStations[selectedStations.length - 1] === station.stationID ? station.stationName : `${station.stationName}, `
                    })}</Text>} */}
              </TouchableOpacity>
            </View>
            <ScrollView
              style={{
                width: deviceWidth,
                height: stationData.length > 15 ? Math.ceil(15 / 3) * 56 : Math.ceil(stationData.length / 3) * 56,
              }}
            >
              {selectedStations.length === 0 ? null : (
                <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13 }}>
                  Selected:{' '}
                  {stationData.map((station, idx) => {
                    if (selectedStations.includes(station.stationID))
                      return selectedStations[selectedStations.length - 1] === station.stationID ?
                          station.stationName
                        : `${station.stationName}, `;
                  })}
                </Text>
              )}
              <View
                style={{
                  width: totalWidth,
                  height: Math.ceil(stationData.length / 3) * 56,
                  flexWrap: 'wrap',
                  flexDirection: 'row',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    if (selectedStations.length === stationData.length) {
                      setSelectedStations([]);
                    } else {
                      const all = [];
                      for (const station of stationData) {
                        all.push(station.stationID);
                      }
                      console.log(all);
                      setSelectedStations(all);
                    }
                  }}
                >
                  <View
                    style={{
                      ...stationButtonStyle,
                      backgroundColor: selectedStations.length === stationData.length ? '#76b1cc' : '#3f3f3f',
                    }}
                  >
                    <Text style={{ color: 'white' }}>
                      {selectedStations.length === stationData.length ? 'Deselect' : 'All'}
                    </Text>
                  </View>
                </TouchableOpacity>
                {stationData.map((station, idx) => {
                  return (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => {
                        setStations(station.stationID);
                      }}
                    >
                      <View
                        style={{
                          ...stationButtonStyle,
                          backgroundColor: selectedStations.includes(station.stationID) ? '#76b1cc' : '#3f3f3f',
                        }}
                      >
                        <Text style={{ color: 'white' }}>{station.stationName}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        : <View>
            <TouchableOpacity onPress={() => openStation()} style={{ paddingVertical: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Photo Station(s)</Text>
                <EcoDownArrow />
              </View>
              {selectedStations.length === 0 ? null : (
                <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12 }}>
                  Selected:{' '}
                  {stationData.map((station, idx) => {
                    if (selectedStations.includes(station.stationID))
                      return selectedStations[selectedStations.length - 1] === station.stationID ?
                          station.stationName
                        : `${station.stationName}, `;
                  })}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        }

        {/* <TouchableOpacity onPress={() => openStation()}>
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20}}>
            <Text style={{ color:'#ededed', fontSize: 15, fontFamily: 'Poppins-Medium'}}>Photo Station(s)</Text>
            {filterState === 'station' ? <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} /> : <EcoDownArrow />}
          </View>
        </TouchableOpacity> */}
        {/* {filterState === 'station' ?
          <ScrollView style={{ width: deviceWidth }}>
            <View
              style={{
                width: deviceWidth,
                height: Math.ceil(stationData.length / 4) * 90,
                flexWrap: 'wrap',
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  const all = [];
                  for (const station of stationData) {
                    all.push(station.stationID);
                  }
                  console.log(all);
                  setSelectedStations(all);
                }}
              >
                <View
                  style={{
                    ...stationButtonStyle,
                    backgroundColor: selectedStations.length === stationData.length ? 'blue' : 'gray',
                  }}
                >
                  <Text style={{ color: 'white' }}>All</Text>
                </View>
              </TouchableOpacity>
              {stationData.map((station, idx) => {
                return (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setStations(station.stationID);
                    }}
                  >
                    <View
                      style={{
                        ...stationButtonStyle,
                        backgroundColor: selectedStations.includes(station.stationID) ? 'blue' : 'gray',
                      }}
                    >
                      <Text style={{ color: 'white' }}>{station.stationName}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        : null} */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 44 }}>
          <TouchableOpacity
            onPress={() => clearFilters()}
            style={{
              ...styles.grayButton,
              width: deviceWidth / 2 - 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...styles.buttonText }}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => applyFilters()}
            style={{
              ...styles.grayButton,
              width: deviceWidth / 2 - 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...styles.buttonText }}>Apply</Text>
          </TouchableOpacity>
          {/* <Button title='Clear' onPress={() => clearFilters()} />
          <Button title='Apply' onPress={() => applyFilters()} /> */}
        </View>
      </View>
    );
  };

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
      {!pdfUri.length ?
        <>
          {!showFilter ?
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View
                style={{ flexDirection: 'row', alignItems: 'center', marginTop: 68, justifyContent: 'space-between' }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                    <EcoLeave />
                  </TouchableOpacity>
                  <Text style={{ ...styles.headerText }}>Export</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => {
                      setShowExportPopup(true);
                      setShowMainNav(false);
                      setExportState(true);
                    }}
                    style={{ marginRight: 20 }}
                  >
                    <EcoPreview />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => {
                      setShowExportPopup(true);
                      setShowMainNav(false);
                      setExportState(false);
                    }}  
                  >
                    <EcoDownload />
                  </TouchableOpacity>
                </View>
              </View>

              <View>
                <Text style={{ ...styles.italicText, marginLeft: 39, marginTop: 12 }}>
                  Please select photos to export.
                </Text>
              </View>

              <View
                style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', marginTop: 20, marginBottom: 24 }}
              ></View>

              <View
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}
              >
                <TouchableOpacity onPress={() => handleCheckAll()}>
                  <Text style={{ ...styles.semiBold, color: '#93ddff' }}>Select All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => {
                    setShowFilter(true);
                    setShowMainNav(false);
                  }}
                >
                  <Text style={{ ...styles.semiBold, color: '#93ddff', marginRight: 8 }}>Filter</Text>
                  <EcoFilter />
                </TouchableOpacity>
              </View>

              {/* <Button title="Export" onPress={() => print()} />
              <Button title="Filter" onPress={() => {setShowFilter(true); setShowMainNav(false)}} /> */}
              <ScrollView>
                <Pressable>
                  {stationData.map((station, idx) => {
                    return filteredImages.map((image, imgIDX) => {
                      if (image.stationID === station.stationID) {
                        return (
                          <View
                            key={idx + imgIDX}
                            style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
                          >
                            {(
                              !exports.some(
                                (item) =>
                                  (item.dir === image.dir) &
                                  (item.date === image.date) &
                                  (item.stationID === image.stationID)
                              )
                            ) ?
                              <Pressable onPress={() => handleCheck(image.date, image.dir, idx)}>
                                <Image
                                  style={{ height: 159, width: deviceWidth - 32, borderRadius: 7, marginBottom: 12 }}
                                  source={{ uri: image.image }}
                                />
                                <View
                                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                                >
                                  <View>
                                    <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                                      {dirMap.find((i) => i.value === image.dir)?.label}
                                    </Text>
                                    <Text
                                      numberOfLines={1}
                                      style={{ ...styles.italicText, fontSize: 11, marginBottom: 4, maxWidth: 281 }}
                                    >
                                      {station.stationName}
                                    </Text>
                                    <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{image.date}</Text>
                                  </View>
                                  <View
                                    style={{
                                      width: 28,
                                      height: 28,
                                      borderRadius: 9999,
                                      borderColor: 'rgba(204,204,204,0.8)',
                                      borderWidth: 1.75,
                                      backgroundColor:
                                        (
                                          exports.some(
                                            (item) =>
                                              (item.dir === image.dir) &
                                              (item.date === image.date) &
                                              (item.stationID === image.stationID)
                                          )
                                        ) ?
                                          'green'
                                        : null,
                                    }}
                                  ></View>
                                  {/* <Text style={{color: 'white'}}>{exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "Selected" : "Not Selected"}</Text> */}
                                </View>
                              </Pressable>
                            : <Pressable onPress={() => handleCheck(image.date, image.dir, idx)}>
                                <Image
                                  style={{
                                    height: 159,
                                    width: deviceWidth - 32,
                                    borderRadius: 7,
                                    marginBottom: 12,
                                    borderColor: '#76B1CC',
                                    borderWidth: 2.75,
                                  }}
                                  source={{ uri: image.image }}
                                />
                                <View
                                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                                >
                                  <View>
                                    <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                                      {dirMap.find((i) => i.value === image.dir)?.label}
                                    </Text>
                                    <Text style={{ ...styles.italicText, fontSize: 11, marginBottom: 4 }}>
                                      {station.stationName}
                                    </Text>
                                    <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{image.date}</Text>
                                  </View>
                                  <View
                                    style={{
                                      width: 28,
                                      height: 28,
                                      borderRadius: 9999,
                                      borderColor: '#76B1CC',
                                      borderWidth: 2,
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    <View
                                      style={{ backgroundColor: '#76B1CC', borderRadius: 9999, width: 18, height: 18 }}
                                    ></View>
                                  </View>
                                  {/* <Text style={{color: 'white'}}>{exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "Selected" : "Not Selected"}</Text> */}
                                </View>
                              </Pressable>
                            }
                          </View>
                        );
                      }
                    });
                  })}
                </Pressable>
              </ScrollView>
              <Canvas ref={canvasRef} />
            </View>
          : filterPage()}
        </>
      : <>
          {
            <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
              <View style={{ ...gridArea(844, 9, [68, 1, 844, 8])}}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={() => {
                        setPdfUri('');
                        setShowMainNav(true);
                      }}
                      style={{ width: 32 }}
                    >
                      <EcoBackArrow />
                    </TouchableOpacity>
                    <Text style={{ ...styles.headerText }}>Preview</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={async () => await shareAsync(pdfUri, { UTI: '.pdf', mimeType: 'application/pdf' })}
                    >
                      <EcoDownload />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              
              <View style={{ ...gridArea(844, 9, [130, 0, 844, 9])}}>
                <Pdf
                  source={{ uri: pdfUri }}
                  // onLoadComplete={(numberOfPages,filePath) => {
                  //     console.log(`Number of pages: ${numberOfPages}`);
                  // }}
                  // onPageChanged={(page,numberOfPages) => {
                  //     console.log(`Current page: ${page}`);
                  // }}
                  // onError={(error) => {
                  //     console.log(error);
                  // }}
                  // onPressLink={(uri) => {
                  //     console.log(`Link pressed: ${uri}`);
                  // }}
                  style={{height: '100%'}}
                />
              </View>
            </View>
          }
        </>
      }
      {showExportPopup && 
        <>
          <Pressable onPress={() => {setShowExportPopup(false); setShowMainNav(true)}} style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 8 }}></Pressable>
          <View 
            style={{ 
              ...gridArea(844, 9, [497, 0, 844, 9]), 
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              backgroundColor: '#1e1e1e',
              zIndex: 10,
              paddingHorizontal: "4%",
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: "30%" }}>
              <TouchableOpacity onPress={() => setShowExportPopup(false)} style={{ width: 20 }}>
                <EcoBackArrow />
              </TouchableOpacity>
              <Text style={{ ...styles.headerText, fontSize: 18 }}>Export ({exports.length})</Text>
            </View>
            
            <ScrollView>
              <Pressable>
              {exports.map((item, idx) => {
                return filteredImages.map((image, imgIDX) => {
                  if (item.stationID === image.stationID && item.dir === image.dir && item.date === image.date) return (
                    <View key={idx} style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                          {dirMap.find((i) => i.value === item.dir)?.label}
                        </Text>
                        <Text style={{ ...styles.italicText, fontSize: 11, marginBottom: 4, maxWidth: 281 }}>
                          {stationData.filter((station) => station.stationID === item.stationID)[0].stationNumber}
                        </Text>
                        <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{item.date}</Text>
                      </View>
                      <Image
                        style={{ height: 159, width: deviceWidth - 32, borderRadius: 7, marginBottom: 12 }}
                        source={{ uri: image.image }}
                      />
                    </View>
                  );
                });
              })}
              </Pressable>
            </ScrollView>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 44 }}>
              <TouchableOpacity
                onPress={() => {
                  setShowExportPopup(false);
                  setExports([])
                  setShowMainNav(true);
                }}
                style={{
                  ...styles.grayButton,
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ ...styles.buttonText }}>Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={async () => {
                  await print(exportState);
                  setShowExportPopup(false);
                  setShowMainNav(true);
                }}
                style={{
                  ...styles.grayButton,
                  backgroundColor: "#76B1CC",
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ ...styles.buttonText }}>Export</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      }
      <View style={{ opacity: 0 }}>
        <MapView ref={(ref) => (mapRef.current = ref)}>
          <Marker coordinate={curMapCoord ? { latitude: curMapCoord[0], longitude: curMapCoord[1] } : null} />
        </MapView>
      </View>
    </View>
  );

};

const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: 28,
    fontFamily: 'Poppins-SemiBold',
  },

  popup: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  italicText: {
    fontSize: 12,
    fontFamily: 'Poppins-Italic',
    color: '#ededed',
  },

  semiBold: {
    fontSize: 14,
    color: '#ededed',
    fontFamily: 'Poppins-SemiBold',
  },

  medium: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: '#cccccc',
  },

  line: {
    borderBottomColor: '#5a5a5a',
    borderBottomWidth: 1,
  },

  grayButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99,
    height: 48,
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#f1f1f1',
  },
});

export default Export;
