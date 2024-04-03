import { useEffect, useState } from 'react';
import { useGlobalState } from './Context';
import {
  Button,
  Image,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';

import Animated, { measure, runOnUI, useAnimatedRef, useSharedValue, withSpring } from 'react-native-reanimated';
import DropDownPicker from 'react-native-dropdown-picker';
import { gridArea } from './layoutHelpers';
import { useUniversalState } from '../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';

import EcoLeave from './assets/icons/EcoLeave.svg';
import EcoSnapDropDownPin from './assets/icons/EcoSnapDropDownPin.svg';
import EcoSnapEmptyPic from './assets/icons/EcoSnapEmptyPic.svg';
import EcoSnapBluePencil from './assets/icons/EcoSnapBluePencil.svg';
import EcoEmptyCloud from './assets/icons/EcoEmptyCloud.svg';
import EcoSnapDropDownArrow from './assets/icons/EcoSnapDropDownArrow.svg';

import Picker from '../Picker';
import Config from '../Config';
import ImageLoader from '../ImageLoader';
// import { LinearGradient } from 'react-native-svg';

const Gallery = () => {
  const [dir, setDir] = useState('N');
  const [dateDropdown, setDateDropdown] = useState([]);
  const [dropdown1, setDropdown1] = useState(false);
  const [dropdown2, setDropdown2] = useState(false);
  const [directionDropdown, setDirectionDropdown] = useState(false);
  const [photoStationDropdown, setPhotoStationDropdown] = useState(false);
  const [photoStationName, setPhotoStationName] = useState('');
  const [editing, setEditing] = useState(false);
  const [newStationName, setNewStationName] = useState(null);
  const [newImage1, setNewImage1] = useState(null);
  const [newImage2, setNewImage2] = useState(null);
  const [newCaption1, setNewCaption1] = useState(null);
  const [newCaption2, setNewCaption2] = useState(null);
  const [stationInputWidth, setStationInputWidth] = useState(null);
  const [canceling, setCanceling] = useState(false);
  const {
    projectName,
    setShowMainNav,
    setStationData,
    stationData,
    getStations,
    date1,
    setDate1,
    date2,
    setDate2,
    curStation,
    setLeaving,
    setCurStation
  } = useGlobalState();
  const { stationID, setStationID, projectID, deviceWidth, deviceHeight, setPopupMsgState, setClearPopupState, projects, userEmail, isConnected, images, setImages } =
    useUniversalState();

  const translateX = useSharedValue(0);
  const stationInputRef = useAnimatedRef();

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

  const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;


  useEffect(() => {
    if (Object.keys(curStation).length === 0) return;
    const dates = Object.keys(curStation.stationData);
    const info = dates.map((date) => {
      return { label: date, value: date };
    }).filter((date) => date.value !== 'undefined');
    setDateDropdown(info);
    setDate1(dates[0]);
    setDate2('')
  }, [JSON.stringify(curStation)]);

  useEffect(() => {
    setCurStation(stationData.find((station) => station.stationID === stationID));
  }, [JSON.stringify(stationData)]);

  useEffect(() => {
    runOnUI(() => {
      setStationInputWidth(measure(stationInputRef).width);
      console.log(measure.width);
    });
  }, []);

  const handleStationPickerChange = (item) => {
    setDate1('');
    setDate2('');
    setStationID(item)
  }

  const startEditing = () => {
    setEditing(true);
    setNewStationName(curStation.stationName);

    if (Object.keys(curStation.stationData).length && date1 && date1.length && curStation.stationData[date1][dir]) {
      setNewImage1({uri: curStation.stationData[date1][dir].fileData});

      if (curStation.stationData[date1][dir].caption !== undefined) {
        setNewCaption1(curStation.stationData[date1][dir].caption);
      }
    }

    if (Object.keys(curStation.stationData).length && date2 && date2.length && curStation.stationData[date2][dir]) {
      setNewImage2({uri: curStation.stationData[date2][dir].fileData});

      if (curStation.stationData[date2][dir].caption !== undefined) {
        setNewCaption2(curStation.stationData[date2][dir].caption);
      }
    }

    setShowMainNav(false);

    // setNewCaption1(curStation.stationData[date1][dir].caption)
    // setNewImage1(curStation.stationData[date1][dir].fileData)
    // setNewCaption2(curStation.stationData[date2][dir].caption)
    // setNewImage2(curStation.stationData[date2][dir].fileData)
  };

  useEffect(() => {
    if (editing) {
      startEditing();
    }
  }, [dir, date1, date2])

  const stopEditing = () => {
    setEditing(false);
    setShowMainNav(true);
  };

  const handleStationNameChange = (name) => {
    runOnUI(() => {
      translateX.value = withSpring(stationInputWidth - measure(stationInputRef).width);
    });
    setNewStationName(name);
  };

  const fetchImageFromUri = async (uri) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
  };

  const handleSaveImage = async (date, image) => {
    let localUri = image.uri;
    let filename = localUri.split('/').pop();

    // Infer the type of the image
    let match = /\.(\w+)$/.exec(filename);
    let type = match ? `image/${match[1]}` : image;
    
    // Prepare the formData
    if (!isConnected) {

      const action = {
        action: "update-image",
        projectID: projectID,
        stationID: stationID,
        date: date,
        dir: dir,
        fileName: filename,
        image: { uri: localUri, name: filename, type },
        timestamp: Date.now(),
      }
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      let curImages = curData.stations[projectID].images || images
      curImages = curImages.filter((img) => img.stationID !== stationID && img.date !== date && img.dir !== dir);
      curImages = [...curImages, { stationID: stationID, date: date, dir: dir, image: localUri }];
      const curStations = curData.stations[projectID].projObj || stationData
      const currStation = curStations.find((station) => station.stationID === stationID);
      console.log("CURRSTATION", currStation)
      currStation.stationData[date][dir].fileData = localUri;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.stations[projectID].projObj = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setStationData(newStations);
      setImages(curImages);
      return
    }
    let formData = new FormData();
    formData.append('image', { uri: localUri, name: filename, type });
    formData.append('data', JSON.stringify({
      projectID: projectID,
      stationID: stationID,
      date: date,
      dir: dir,
      fileName: filename
    }));
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/update-image`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`
      },
      body: formData
    });
  };

  const handleSaveCaption = async (caption, date) => {
    if (!isConnected) {

      const action = {
        action: "update-caption",
        stationID: stationID,
        date: date,
        dir: dir,
        caption: caption,
        timestamp: Date.now(),
      }
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      const curStations = curData.stations[projectID].projObj || stationData
      const currStation = curStations.find((station) => station.stationID === stationID);
      console.log("CURRSTATION", currStation)
      currStation.stationData[date][dir].caption = caption;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.stations[projectID].projObj = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setStationData(newStations);
      return
    }
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/update-caption`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
        date: date,
        dir: dir,
        caption: caption,
      }),
    });
  };

  const handleSaveName = async () => {
    if (!isConnected) {
      const action = {
        action: "rename",
        stationID: stationID,
        newName: newStationName,
        timestamp: Date.now(),
      }
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
      console.log(curData)
      const curStations = curData.stations[projectID].projObj || stationData;
      const currStation = curStations.find((station) => station.stationID === stationID);
      console.log("CURRSTATION", currStation, curStations, curData, JSON.parse(await AsyncStorage.getItem('offlineData')))
      currStation.stationName = newStationName;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.stations[projectID].projObj = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setStationData(newStations);
      return
    }
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/rename`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
        newName: newStationName,
      }),
    });
  };

  const handleImageSelect = async (image) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'Images',
      allowsMultipleSelection: false,
    });
    if (image === 1) {
      setNewImage1(result.assets[0]);
    } else {
      setNewImage2(result.assets[0]);
    }
  };

  const handleSave = async () => {
    try {
      if (newImage1.uri !== curStation.stationData[date1][dir].fileData) {
        await handleSaveImage(date1, newImage1);
      }
      if (date2 && newImage2.uri !== curStation.stationData[date2][dir].fileData) {
        await handleSaveImage(date2, newImage2);
      }
      if (newCaption1 !== curStation.stationData[date1][dir].caption) {
        await handleSaveCaption(newCaption1, date1);
      }
      if (date2 && newCaption2 !== curStation.stationData[date2][dir].caption) {
        await handleSaveCaption(newCaption2, date2);
      }
      if (newStationName !== curStation.stationName) {
        await handleSaveName();
      }
      if (isConnected) {
        await getStations();
      }
      setEditing(false);
      setPopupMsgState({ message: `Success: Station updated`, success: true });
      setClearPopupState(true);
    } catch (err) {
      console.log(err)
      setPopupMsgState({ message: `Success: Please try again`, success: false });
      setClearPopupState(true);
    }
  };

  const handleCancelEdit = async () => {
    if (Object.keys(curStation.stationData).length && date1 && date1.length && curStation.stationData[date1][dir]) {
      setNewImage1({uri: curStation.stationData[date1][dir].fileData});

      if (curStation.stationData[date1][dir].caption !== undefined) {
        setNewCaption1(curStation.stationData[date1][dir].caption);
      }
    }

    if (Object.keys(curStation.stationData).length && date2 && date2.length && curStation.stationData[date2][dir]) {
      setNewImage2({uri: curStation.stationData[date2][dir].fileData});

      if (curStation.stationData[date2][dir].caption !== undefined) {
        setNewCaption2(curStation.stationData[date2][dir].caption);
      }
    }
    stopEditing();
    setCanceling(false);
  };

  const madeEdits = () => {
    let res = false;
    if (newStationName !== curStation.stationName) res = true;
    if (newImage1 && newImage1 !== curStation.stationData[date1][dir].fileData) res = true;
    if (date2 && newImage2 && newImage2 !== curStation.stationData[date2][dir].fileData) res = true;
    if ((curStation.stationData[date1][dir].caption || newCaption1) && newCaption1 !== curStation.stationData[date1][dir].caption) res = true;
    if (date2 && (curStation.stationData[date2][dir].caption || newCaption2) && newCaption2 !== curStation.stationData[date2][dir].caption) res = true;
    return res;
  };

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  return (
    <>
      <KeyboardAvoidingView
        behavior={'height'}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#222222' }}
      >
        <View style={{ ...gridArea(844, 9, [68, 1, 110, 8]) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {!editing ?
              <>
                <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                  <EcoLeave />
                </TouchableOpacity>
                <Text style={styles.headerText}>Gallery</Text>
              </>
            : <Animated.View ref={stationInputRef} style={{ alignItems: 'center', flexDirection: 'row', }}>
                <TextInput
                  placeholder={curStation.stationName}
                  value={newStationName}
                  onChangeText={handleStationNameChange}
                  numberOfLines={1}
                  style={{ ...styles.headerText, paddingRight: 40, maxWidth: deviceWidth * 0.95 }}
                />
                <Animated.View
                  style={{
                    width: 43,
                    position: 'absolute',
                    height: '100%',
                    right: 0,
                    top: 0,
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: -1,
                    transform: [{ translateX }],
                  }}
                >
                  <EcoSnapBluePencil />
                </Animated.View>
              </Animated.View>
            }
          </View>
        </View>
        {!editing ?
          <View
            style={{
              ...gridArea(844, 9, [118, 1, 142, 8]),
              flexDirection: 'row',
              justifyContent: 'flex-end',
              zIndex: 99,
            }}
          >
            <View
              style={{
                width: '100%',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                paddingLeft: 39,
              }}
            >
              <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center' }}
                onPress={() => setPhotoStationDropdown(true)}
              >
                <View style={{ marginRight: 8 }}>
                  <EcoSnapDropDownPin />
                </View>
                <Text numberOfLines={1} style={{ ...styles.subheaderText, maxWidth: 175 }}>
                  {stationData.filter((station) => station.stationID === stationID)[0].stationName}
                </Text>
                <View style={{ marginLeft: 22 }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
              {!editing && projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit ?
                <TouchableOpacity onPress={() => startEditing()}>
                  <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93DDFF', fontSize: 16 }}>Edit</Text>
                </TouchableOpacity>
              : null}
            </View>
          </View>
        : null}
        {!editing ?
          <View style={{ ...gridArea(844, 9, [158, 1, 159, 8]), ...styles.line }}></View>
        : <View style={{ ...gridArea(844, 9, [126, 1, 127, 8]), ...styles.line }}></View>}
        <View
          style={
            !editing ?
              { ...gridArea(844, 9, [183, 1, 212, 8]), zIndex: 9, width: 'fit-content' }
            : { ...gridArea(844, 9, [150, 1, 300, 8]), zIndex: 9, width: 'fit-content' }
          }
        >
          {/* <Button title="show favorites" onPress={() => setShowFavorites(prev => !prev)} /> */}
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => setDirectionDropdown(true)}
          >
            <Text style={{ ...styles.directionText }}>{dirMap.filter((i) => i.value === dir)[0].label}</Text>
            <View style={{ marginLeft: 10 }}>
              <EcoSnapDropDownArrow />
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={
            !editing ?
              { ...gridArea(844, 9, [248, 1, 844, 8]) }
            : { ...gridArea(844, 9, [215, 1, 844, 8]), zIndex: 100 }
          }
        >
          {!editing ?
            <ScrollView>
              <Pressable>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: 12 }}
                  onPress={() => setDropdown1(true)}
                >
                  {date1 ?
                    <Text style={{ ...styles.dateText }}>{date1}</Text>
                  : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                  <View style={{ marginLeft: 10 }}>
                    <EcoSnapDropDownArrow />
                  </View>
                </TouchableOpacity>
                {curStation !== undefined && Object.keys(curStation.stationData).length && date1 ?
                  <View>
                    <ImageLoader
                      style={{ height: 159, width: deviceWidth - 32, borderRadius: 7 }}
                      img={curStation.stationData[date1][dir].fileData}
                    />
                    {curStation.stationData[date1][dir].caption ?
                      <Text style={{ ...styles.captionText, marginTop: 12 }}>{curStation.stationData[date1][dir].caption}</Text>
                    : null}
                  </View>
                : <View
                    style={{
                      ...styles.emptyPic,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: deviceWidth - 32,
                    }}
                  >
                    <EcoSnapEmptyPic />
                  </View>
                }
                <View style={{ ...styles.line, marginTop: 24, marginBottom: 24 }}></View>
                <View style={{ marginBottom: 12 }}>
                  <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' }}
                    onPress={() => setDropdown2(true)}
                  >
                    {date2 ?
                      <Text style={{ ...styles.dateText }}>{date2}</Text>
                    : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                    <View style={{ marginLeft: 10 }}>
                      <EcoSnapDropDownArrow />
                    </View>
                  </TouchableOpacity>
                </View>
                {curStation !== undefined && Object.keys(curStation.stationData).length && date2 ?
                  <View>
                    <ImageLoader
                      style={{ height: 159, width: deviceWidth - 32, borderRadius: 7 }}
                      img={curStation.stationData[date2][dir].fileData }
                    />
                    {curStation.stationData[date2][dir].caption ?
                      <Text style={{ ...styles.captionText, marginTop: 12 }}>{curStation.stationData[date2][dir].caption}</Text>
                    : null}
                  </View>
                : <View
                    style={{
                      ...styles.emptyPic,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: deviceWidth - 32,
                    }}
                  >
                    <EcoSnapEmptyPic />
                  </View>
                }
                <View style={{ height: getPixelsFromRow(120) }}></View>
              </Pressable>
            </ScrollView>
          : <ScrollView>
              <Pressable>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, alignSelf: 'flex-start' }}
                  onPress={() => setDropdown1(true)}
                >
                  {date1 ?
                    <Text style={{ ...styles.dateText }}>{date1}</Text>
                  : <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>}
                  <View style={{ marginLeft: 10 }}>
                    <EcoSnapDropDownArrow />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity disabled={!date1} onPress={() => handleImageSelect(1)}>
                  {newImage1 && newImage1 !== undefined ?
                    <ImageLoader
                      style={{ height: 159, width: deviceWidth - 32, borderRadius: 7 }}
                      img={newImage1.uri}
                    />
                  : <View
                      style={{
                        ...styles.emptyPic,
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: deviceWidth - 32,
                      }}
                    >
                      <EcoSnapEmptyPic />
                    </View>
                  }
                </TouchableOpacity>
                {newImage1 && newImage1 !== undefined ?
                  <TouchableOpacity style={{ alignSelf: 'flex-start' }} onPress={() => handleImageSelect(1)}>
                    <Text style={{ justifyContent: 'flex-end', ...styles.replaceText, marginTop: 12 }}>Replace</Text>
                  </TouchableOpacity>
                : null}
                {/* <Button title="replace" onPress={() => handleImageSelect(1)} /> */}
                <View style={{ marginTop: 28 }}>
                  <Text style={{ ...styles.captionHeader, marginBottom: 8 }}>CAPTION</Text>
                  <TextInput
                    placeholder='Add caption (optional)'
                    multiline={true}
                    value={newCaption1}
                    editable={date1}
                    onChangeText={setNewCaption1}
                    // style={{ ...styles.captionBox, color: '#f1f1f1' }}
                    // placeholderTextColor='#cccccc'
                    // placeholderStyle={{ ...styles.captionPlaceHolderText }}
                    style={{ ...styles.captionBox, ...styles.inputText }}
                    placeholderTextColor={styles.captionPlaceHolderText.color}
                    placeholderStyle={styles.captionPlaceHolderText.fontFamily }

                  />
                </View>
                <View style={{ paddingVertical: 32 }}>
                  <View style={{ ...styles.line }}></View>
                </View>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, alignSelf: 'flex-start' }}
                  onPress={() => setDropdown2(true)}
                >
                  {date2 ?
                    <Text style={{ ...styles.dateText }}>{date2}</Text>
                  : <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>}
                  <View style={{ marginLeft: 10 }}>
                    <EcoSnapDropDownArrow />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity disabled={!date2} onPress={() => handleImageSelect(2)}>
                  {newImage2 && newImage2 !== undefined ?
                    <ImageLoader
                      style={{ height: 159, width: deviceWidth - 32, borderRadius: 7 }}
                      img={newImage2.uri}
                    />
                  : <View
                      style={{
                        ...styles.emptyPic,
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: deviceWidth - 32,
                      }}
                    >
                      <EcoEmptyCloud />
                      <Text style={{ marginTop: 20, ...styles.subheaderText, color: '#ededed' }}>
                        Select to upload a photo
                      </Text>
                    </View>
                  }
                </TouchableOpacity>
                {newImage2 && newImage2 !== undefined ?
                  <TouchableOpacity onPress={() => handleImageSelect(2)}>
                    <Text style={{ justifyContent: 'flex-end', ...styles.replaceText, marginTop: 12 }}>Replace</Text>
                  </TouchableOpacity>
                : null}
                {/* <Button title="replace" onPress={() => handleImageSelect(2)} />  */}
                <View style={{ marginTop: 28 }}>
                  <Text style={{ ...styles.captionHeader, marginBottom: 8 }}>CAPTION</Text>
                  <TextInput
                    placeholder='Add caption (optional)'
                    multiline={true}
                    value={newCaption2}
                    editable={date2}
                    onChangeText={setNewCaption2}
                    // style={{ ...styles.captionBox, color: '#f1f1f1' }}
                    // placeholderTextColor='#cccccc'
                    // placeholderStyle={styles.captionPlaceHolderText.fontFamily}
                    style={{ ...styles.captionBox, ...styles.inputText }}
                    placeholderTextColor={styles.captionPlaceHolderText.color}
                    placeholderStyle={styles.captionPlaceHolderText.fontFamily }

                  />
                </View>
                <View style={{ height: getPixelsFromRow(120) }}></View>
              </Pressable>
            </ScrollView>
          }
        </View>
      </KeyboardAvoidingView>
      {canceling && (
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)' }}>
          <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
            <View
              style={{
                zIndex: 100,
                borderRadius: 7,
                backgroundColor: '#1e1e1e',
                paddingHorizontal: 16,
                paddingVertical: 24,
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Stop Editing</Text>
              <Text style={{ fontSize: 13, fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: 16 }}>
                You have unsaved progress. Leaving edit mode will result in the loss of your progress and return you to
                the gallery.
              </Text>
              <View
                style={{
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 52,
                  flexDirection: 'row',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    setCanceling(false);
                  }}
                  style={{
                    width: deviceWidth / 2 - 40,
                    borderColor: '#5d5d5d',
                    borderWidth: 1.5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 13,
                  }}
                >
                  <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    handleCancelEdit();
                  }}
                  style={{
                    width: deviceWidth / 2 - 40,
                    backgroundColor: '#cf6679',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 13,
                  }}
                >
                  <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Leave</Text>
                </TouchableOpacity>
              </View>
              {/* <Button
                title='Cancel'
                onPress={() => {
                  setClearing(false);
                  setClearing(false);
                }}
              />
              <Button
                title='Delete'
                onPress={() => {
                  clearPhotos();
                  setClearing(false);
                }}
              /> */}
            </View>
          </View>
        </View>
      )}
      {editing && !canceling ?
        <LinearGradient
          start={[0, 0]}
          end={[0, 1]}
          colors={['transparent', '#222222']}
          style={{ ...gridArea(844, 9, [736, 0, 844, 9]) }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              ...gridArea(844, 9, [0, 1, 844, 8]),
              paddingTop: 20,
              paddingBottom: 40,
            }}
          >
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                width: deviceWidth / 2 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => (madeEdits() ? setCanceling(true) : stopEditing())}
            >
              <Text style={{ ...styles.buttonText }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                backgroundColor: madeEdits() ? '#76b1cc' : '#3f3f3f',
                width: deviceWidth / 2 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              disabled={!madeEdits()}
              onPress={() => {handleSave(); setShowMainNav(true);}}
            >
              <Text style={{ ...styles.buttonText, color: madeEdits() ? '#f1f1f1' : '#818181' }}>Save</Text>
            </TouchableOpacity>
          </View>
          {/* // <Button title="Save" onPress={() => handleSave()} />
                      // <Button title='Cancel' onPress={() => stopEditing()} /> */}
        </LinearGradient>
      : null}
      {dropdown1 ?
        <Picker
          selected={date1}
          set={setDate1}
          items={dateDropdown}
          toggler={setDropdown1}
          name={date1.length ? 'Change Date' : 'Select a Date'}
        />
      : null}
      {dropdown2 ?
        <Picker
          selected={date2}
          set={setDate2}
          items={dateDropdown}
          toggler={setDropdown2}
          name={date2.length ? 'Change Date' : 'Select Date'}
        />
      : null}
      {photoStationDropdown ?
        <Picker
          selected={stationID}
          set={handleStationPickerChange}
          items={stationData.map((station) => {
            return { label: station.stationName, value: station.stationID };
          })}
          toggler={setPhotoStationDropdown}
          name='Change Photo Station'
        />
      : null}
      {directionDropdown ?
        <Picker
          selected={dir}
          set={setDir}
          items={dirMap}
          toggler={setDirectionDropdown}
          name='Change Cardinal Direction'
        />
      : null}
    </>
  );
};

const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: 26,
    fontFamily: 'Poppins-SemiBold',
  },

  directionText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 19,
    color: '#ededed',
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#f1f1f1',
  },

  subheaderText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
  },

  line: {
    borderBottomColor: '#5a5a5a',
    borderBottomWidth: 1,
  },

  dateText: {
    color: '#ededed',
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
  },

  emptyDateText: {
    color: '#cccccc',
    fontSize: 15,
    fontFamily: 'Poppins-Italic',
  },

  emptyPic: {
    backgroundColor: 'rgba(90, 90, 90, 0.4)',
    borderRadius: 7,
    height: 159,
  },

  captionText: {
    color: '#ededed',
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },

  captionPlaceHolderText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Italic',
    fontSize: 13,
  },

  captionHeader: {
    color: '#cccccc',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
  },

  grayButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99,
    height: 48,
  },

  blueButton: {
    backgroundColor: '#76B1CC',
    borderRadius: 99,
    height: 48,
  },

  replaceText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#93ddff',
  },

  captionBox: {
    borderColor: 'rgba(204, 204, 204, 0.55)',
    borderWidth: 0.5,
    backgroundColor: '#2a2a2a',
    borderRadius: 9,
    width: '99%',
    paddingBottom: 15,
    paddingTop: 15,
    paddingHorizontal: 16,
  },

  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
  },

});

export default Gallery;
