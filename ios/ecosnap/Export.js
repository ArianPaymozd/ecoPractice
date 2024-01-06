import { Button, Image, Text, TouchableOpacity, View, ScrollView, StyleSheet, Touchable } from 'react-native';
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

import Pdf from 'react-native-pdf';

const Export = () => {
  const { images, stationData, setShowMainNav } = useGlobalState();
  const { deviceHeight, deviceWidth, stationID, projectName} = useUniversalState();
  const [exports, setExports] = useState([]);
  const [pdfUri, setPdfUri] = useState("")
  const canvasRef = useRef(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterSize, setFilterSize] = useState([400, 0, 844, 9]);
  const [filterState, setFilterState] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDirs, setSelectedDirs] = useState([]);
  const [selectedStations, setSelectedStations] = useState([]);
  const [filteredImages, setFilteredImages] = useState(images);
  const [renderMap, setRenderMap] = useState(false);
  const [curMapCoord, setCurMapCoord] = useState(null);
  const mapRef = useRef(null);

  const handleCheck = (date, dir, idx) => {
    if (exports.length >= 500) return;
    let newExports = exports;
    if (
      exports.some(
        (item) => (item.dir === dir) && (item.date === date) && (item.stationID === stationData[idx].stationID)
      )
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
      const jsonObject = arr.map(item => JSON.stringify(item));
      const uniqueSet = new Set(jsonObject);
      console.log(uniqueSet)
      const uniqueArray = Array.from(uniqueSet).map(JSON.parse);

      return uniqueArray;
    }
    const createTable = (item, images, lastDate, idx) => {
      console.log("LENGTH", images.length)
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
                <td colspan=4 rowspan="3" align=center >2024 PHOTO TO BE ADDED<img src=${
                  item.map
                } /></td>
                <td colspan=4 rowspan="3" align=center><img src="${images[0].image}"/></td>
                <td colspan=4 rowspan="3" align="center">${images.length > 1 ?` <img src="${images[1].image}"/>` : `${lastDate + 1} PHOTO TO BE ADDED`}</td>
              </tr>
              <tr></tr>
              <tr></tr>
              <tr>
                <td colspan="4" align="center">${item.stationName} <br/> (${item.coords[1].toFixed(
                  6
                )}, ${item.coords[0].toFixed(6)})</td>
                <td colspan="4" align="center" >Photo 1: ${images[0].date}. ${
                  images[0].caption ? images[0].caption : ""
                }</td>
                <td colspan="4" align="center" >${
                  images.length > 1 ?
                    `Photo 2: ${images[1].date}. ${images[1].caption ? images[1].caption : ""}`
                  : `Placeholder for ${lastDate + 1} photo`
                }</td>
              </tr>
              <tr>

                <td colspan="4" rowspan="3" align="center">
                ${images.length >= 3 ?` <img src="${images[2].image}"/>` : `${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 3))} PHOTO TO BE ADDED`}
                <td colspan="4" rowspan="3" align="center">
                ${images.length >= 4 ?` <img src="${images[3].image}"/>` : `${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 4))} PHOTO TO BE ADDED`}</td>
                <td colspan="4" rowspan="3" align="center">
                ${images.length >= 5 ?` <img src="${images[4].image}"/>` : `${lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 5))} PHOTO TO BE ADDED`}</td>
              </tr>
              <tr></tr>
              <tr></tr>
              <tr>
                <td colspan="4" align="center">
                ${images.length >= 3 ?`Photo 3: ${images[2].date}. ${
                  images[2].caption ? images[2].caption : ""
                }` : `Placeholder for ${
                  lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 3))
                } photo`}
                </td>
                <td colspan="4" align="center">
                ${images.length >= 4 ?`Photo 4: ${images[3].date}. ${
                  images[3].caption ? images[3].caption : ""
                }` : `Placeholder for ${
                  lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 4))
                } photo`}</td>
                <td colspan="4" align="center">
                ${images.length >= 5 ?`Photo 5: ${images[4].date}. ${
                  images[4].caption ? images[4].caption : ""
                }` : `Placeholder for ${
                  lastDate + (Math.abs(images.length % 3) + Math.abs(images.length - 5))
                } photo`}</td>
              </tr>
            </tbody>
          </table>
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
    const html = tables.join(" ");
    const { uri } = await Print.printToFileAsync({ html, width: 842, height: 595});
    preview ? setPdfUri(uri) : await shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
  };

  const filterPage = () => {
    //replace 400 with your initial start row in the variable below
    const defaultFilterArea = [400, 0, 844, 9];
    const defaultFilterHeight = Math.round(((844 - 400) / 844) * deviceHeight);
    const backButtonHeight = defaultFilterHeight * 0.15;
    const dateButtonHeight = defaultFilterHeight * 0.2;
    const directionButtonHeight = defaultFilterHeight * 0.25;
    const photoStationButtonHeight = defaultFilterHeight * 0.2;
    const dirButtonStyle = {
      height: 90,
      width: deviceWidth * 0.19,
      marginHorizontal: deviceWidth * 0.027,
      marginVertical: 5,
    };
    const stationButtonStyle = {
      height: 90,
      width: deviceWidth * 0.19,
      backgroundColor: 'gray',
      marginHorizontal: deviceWidth * 0.027,
      marginVertical: 5,
    };
    const directions = ['N', 'S', 'E', 'W', 'NE', 'SE', 'NW', 'SW'];
    const openDate = () => {
      if (filterState === 'date') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('date');
        setFilterSize([74, 0, 844, 9]);
      }
    };
    const openDir = () => {
      if (filterState === 'dir') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('dir');
        setFilterSize([218, 0, 844, 9]);
      }
    };
    const openStation = () => {
      if (filterState === 'station') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('station');
        setFilterSize([218, 0, 844, 9]);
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
      <View style={{ ...gridArea(844, 9, filterSize), backgroundColor: 'black' }}>
        <TouchableOpacity
          onPress={() => {
            setShowFilter(false);
            setShowMainNav(true);
          }}
        >
          <View style={{ height: backButtonHeight }}>
            <Text style={{ color: 'white' }}>Back</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            openDate();
          }}
        >
          <View style={{ height: dateButtonHeight }}>
            <Text style={{ color: 'white' }}>Date</Text>
          </View>
        </TouchableOpacity>
        {filterState === 'date' ?
          <CalendarPicker onDateChange={setDate} textStyle={{ color: 'white' }} todayTextStyle={{ color: 'white' }} />
        : null}
        <TouchableOpacity onPress={() => openDir()}>
          <View style={{ height: directionButtonHeight }}>
            <Text style={{ color: 'white' }}>Directions</Text>
          </View>
        </TouchableOpacity>
        {filterState === 'dir' ?
          <View style={{ width: deviceWidth, height: 200, flexWrap: 'wrap', flexDirection: 'row' }}>
            {directions.map((dir, idx) => {
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => {
                    setDirs(dir);
                  }}
                >
                  <View style={{ ...dirButtonStyle, backgroundColor: selectedDirs.includes(dir) ? 'blue' : 'gray' }}>
                    <Text style={{ color: 'white' }}>{dir}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        : null}
        <TouchableOpacity onPress={() => openStation()}>
          <View style={{ height: photoStationButtonHeight }}>
            <Text style={{ color: 'white' }}>Photo Stations</Text>
          </View>
        </TouchableOpacity>
        {filterState === 'station' ?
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
        : null}
        <View style={{ flexDirection: 'row' }}>
          <Button title='Clear' onPress={() => clearFilters()} />
          <Button title='Apply' onPress={() => applyFilters()} />
        </View>
      </View>
    );
  };

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
      {!pdfUri.length ? <>{!showFilter ?
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 68, justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                <EcoLeave />
              </TouchableOpacity>
              <Text style={{ ...styles.headerText }}>Export</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => print(true)} style={{ marginRight: 20 }}>
                <EcoPreview />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => print()}>
                <EcoDownload />
              </TouchableOpacity>
            </View>
          </View>

          <View>
            <Text style={{ ...styles.italicText, marginLeft: 39, marginTop: 12 }}>Please select photos to export.</Text>
          </View>

          <View style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', marginTop: 20, marginBottom: 24 }}></View>

          <View
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}
          >
            <TouchableOpacity>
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
            {stationData.map((station, idx) => {
              return filteredImages.map((image, imgIDX) => {
                if (image.stationID === station.stationID) {
                  return (
                    <View
                      key={idx + imgIDX}
                      style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
                    >
                      <TouchableOpacity onPress={() => handleCheck(image.date, image.dir, idx)}>
                        <Image
                          style={{ height: 159, width: deviceWidth - 32, borderRadius: 7, marginBottom: 12 }}
                          source={{ uri: image.image }}
                        />
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                          <View>
                            <Text style={{ ...styles.semiBold, marginBottom: 16 }}>{image.dir}</Text>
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
                              borderColor: 'rgba(204,204,204,0.8)',
                              borderWidth: 1.75,
                              backgroundColor: exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "green" : null,
                            }}
                          ></View>
                          {/* <Text style={{color: 'white'}}>{exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "Selected" : "Not Selected"}</Text> */}
                        </View>
                      </TouchableOpacity>
                    </View>
                  );
                }
              });
            })}
          </ScrollView>
          <Canvas ref={canvasRef} />
        </View>
      : filterPage()}</>: 
      <>{
        <>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 68, justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
              <EcoLeave />
            </TouchableOpacity>
            <Text style={{ ...styles.headerText }}>Export</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={async () => await shareAsync(pdfUri, { UTI: '.pdf', mimeType: 'application/pdf' })}>
              <EcoDownload />
            </TouchableOpacity>
          </View>
        </View>
        
        <Pdf
          source={{uri: pdfUri}}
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
          style={{...gridArea(844, 9, [80, 0, 780, 9])}}
          />
        </>
        }</>}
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
});

export default Export;
