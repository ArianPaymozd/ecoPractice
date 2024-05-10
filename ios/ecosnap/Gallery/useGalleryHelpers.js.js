
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import {
  StyleSheet,
} from 'react-native';

import { measure, runOnUI, useAnimatedRef, useSharedValue, withSpring } from 'react-native-reanimated';
import { useUniversalState } from '../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

import Config from '../../Config';

const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;

const useGalleryHelpers = () => {


// CONTEXT VALUES
  const { 
    setShowMainNav, 
    getStations, 
    date1, 
    setDate1, 
    date2, 
    setDate2, 
    curStation, 
    setLeaving, 
    setCurStation 
  } = useGlobalState();

  const {
    setStationData,
    stationData,
    stationID,
    setStationID,
    projectID,
    deviceWidth,
    deviceHeight,
    setPopupMsgState,
    setClearPopupState,
    projects,
    userEmail,
    isConnected,
    images,
    setImages,
    getResponsiveHeight,
    getResponsiveWidth
  } = useUniversalState();




// STATE VALUES
  const [dir, setDir] = useState('N');
  const [dateDropdown, setDateDropdown] = useState([]);
  const [dropdown1, setDropdown1] = useState(false);
  const [dropdown2, setDropdown2] = useState(false);
  const [directionDropdown, setDirectionDropdown] = useState(false);
  const [photoStationDropdown, setPhotoStationDropdown] = useState(false);
  const [editing, setEditing] = useState(false);
  const [newStationName, setNewStationName] = useState(null);
  const [newImage1, setNewImage1] = useState(null);
  const [newImage2, setNewImage2] = useState(null);
  const [newCaption1, setNewCaption1] = useState(null);
  const [newCaption2, setNewCaption2] = useState(null);
  const [stationInputWidth, setStationInputWidth] = useState(null);
  const [canceling, setCanceling] = useState(false);




// REFS




// CONSTANTS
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





// ANIMATIONs
  const translateX = useSharedValue(0);
  const stationInputRef = useAnimatedRef();





// useEffects
  useEffect(() => {
    if (Object.keys(curStation).length === 0) return;
    const dates = Object.keys(curStation.stationData);
    const info = dates
      .map((date) => {
        return { label: date, value: date };
      })
      .filter((date) => date.value !== 'undefined');
    setDateDropdown(info);
    setDate1(dates[0]);
    setDate2('');
  }, [JSON.stringify(curStation)]);

  useEffect(() => {
    setCurStation(stationData.find((station) => station.stationID === stationID));
  }, [JSON.stringify(stationData)]);

  useEffect(() => {
    runOnUI(() => {
      setStationInputWidth(measure(stationInputRef).width);
    });
  }, []);

  useEffect(() => {
    if (editing) {
      startEditing();
    }
  }, [dir,]);

  useEffect(() => {
    const values = [dropdown1, dropdown2, directionDropdown, photoStationDropdown, editing];
    if (values.includes(true)) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [dropdown1, dropdown2, directionDropdown, photoStationDropdown]);




// FUNCTIONS
  const startEditing = () => {
    setEditing(true);
    setNewStationName(curStation.stationName);

    if (Object.keys(curStation.stationData).length && date1 && date1.length && curStation.stationData[date1][dir]) {
      setNewImage1({ uri: curStation.stationData[date1][dir].fileData });

      if (curStation.stationData[date1][dir].caption !== undefined) {
        setNewCaption1(curStation.stationData[date1][dir].caption);
      }
    }

    if (Object.keys(curStation.stationData).length && date2 && date2.length && curStation.stationData[date2][dir]) {
      setNewImage2({ uri: curStation.stationData[date2][dir].fileData });

      if (curStation.stationData[date2][dir].caption !== undefined) {
        setNewCaption2(curStation.stationData[date2][dir].caption);
      }
    }

    setShowMainNav(false);
  };

  const stopEditing = () => {
    setEditing(false);
    setNewStationName(null);
    setNewImage1(null);
    setNewImage2(null);
    setNewCaption1(null);
    setNewCaption2(null);
    setShowMainNav(true);
  };

  const madeEdits = () => {
    let res = false;
    if (newStationName !== curStation.stationName) res = true;
    if (newImage1 && newImage1 !== curStation.stationData[date1][dir].fileData) res = true;
    if (date2 && newImage2 && newImage2 !== curStation.stationData[date2][dir].fileData) res = true;
    if (
      (curStation.stationData[date1][dir].caption || newCaption1) &&
      newCaption1 !== curStation.stationData[date1][dir].caption
    )
      res = true;
    if (
      date2 &&
      (curStation.stationData[date2][dir].caption || newCaption2) &&
      newCaption2 !== curStation.stationData[date2][dir].caption
    )
      res = true;
    return res;
  };

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };
  




// HANDLERS

  const handleSetDate1 = (date) => {
    if (Object.keys(curStation.stationData).length && curStation.stationData[date][dir]) {
      setNewImage1({ uri: curStation.stationData[date][dir].fileData });

      if (curStation.stationData[date][dir].caption !== undefined) {
        setNewCaption1(curStation.stationData[date][dir].caption);
      }
    }
    setDate1(date);
  }

  const handleSetDate2 = (date) => {
    if (Object.keys(curStation.stationData).length && curStation.stationData[date][dir]) {
      setNewImage2({ uri: curStation.stationData[date][dir].fileData });

      if (curStation.stationData[date][dir].caption !== undefined) {
        setNewCaption2(curStation.stationData[date][dir].caption);
      }
    }
    setDate2(date);
  }

  const handleStationPickerChange = (item) => {
    setDate1('');
    setDate2('');
    setStationID(item);
  };

  const handleStationNameChange = (name) => {
    runOnUI(() => {
      translateX.value = withSpring(stationInputWidth - measure(stationInputRef).width);
    });
    setNewStationName(name);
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
        action: 'update-image',
        projectID: projectID,
        stationID: stationID,
        date: date,
        dir: dir,
        fileName: filename,
        image: { uri: localUri, name: filename, type },
        timestamp: Date.now(),
      };
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      let curImages = curData.stations[projectID].images || images;
      curImages = curImages.filter((img) => img.stationID !== stationID && img.date !== date && img.dir !== dir);
      curImages = [...curImages, { stationID: stationID, date: date, dir: dir, image: localUri }];
      const curStations = curData.stations[projectID].projObj || stationData;
      const currStation = curStations.find((station) => station.stationID === stationID);
      currStation.stationData[date][dir].fileData = localUri;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.stations[projectID].projObj = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setStationData(newStations);
      setImages(curImages);
      return;
    }
    let formData = new FormData();
    formData.append('image', { uri: localUri, name: filename, type });
    formData.append(
      'data',
      JSON.stringify({
        projectID: projectID,
        stationID: stationID,
        date: date,
        dir: dir,
        fileName: filename,
      })
    );
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/update-image`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: formData,
    });
  };

  const handleSaveCaption = async (caption, date) => {
    if (!isConnected) {
      const action = {
        action: 'update-caption',
        stationID: stationID,
        date: date,
        dir: dir,
        caption: caption,
        timestamp: Date.now(),
      };
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      const curStations = curData.stations[projectID].projObj || stationData;
      const currStation = curStations.find((station) => station.stationID === stationID);
      currStation.stationData[date][dir].caption = caption;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.stations[projectID].projObj = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setStationData(newStations);
      return;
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
        action: 'rename',
        stationID: stationID,
        newName: newStationName,
        timestamp: Date.now(),
      };
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
      const curStations = curData.stations[projectID].projObj || stationData;
      const currStation = curStations.find((station) => station.stationID === stationID);
      currStation.stationName = newStationName;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.stations[projectID].projObj = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setStationData(newStations);
      return;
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
      stopEditing();
      setPopupMsgState({ message: `Success: Station updated`, success: true });
      setClearPopupState(true);
    } catch (err) {
      console.log(err);
      setPopupMsgState({ message: `Success: Please try again`, success: false });
      setClearPopupState(true);
    }
  };

  const handleCancelEdit = async () => {
    if (Object.keys(curStation.stationData).length && date1 && date1.length && curStation.stationData[date1][dir]) {
      setNewImage1({ uri: curStation.stationData[date1][dir].fileData });

      if (curStation.stationData[date1][dir].caption !== undefined) {
        setNewCaption1(curStation.stationData[date1][dir].caption);
      }
    }

    if (Object.keys(curStation.stationData).length && date2 && date2.length && curStation.stationData[date2][dir]) {
      setNewImage2({ uri: curStation.stationData[date2][dir].fileData });

      if (curStation.stationData[date2][dir].caption !== undefined) {
        setNewCaption2(curStation.stationData[date2][dir].caption);
      }
    }
    stopEditing();
    setCanceling(false);
  };




const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: getResponsiveHeight(24),
    fontFamily: 'Poppins-SemiBold',
  },

  directionText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(19),
    color: '#ededed',
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(16),
    color: '#f1f1f1',
  },

  subheaderText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Medium',
    fontSize: getResponsiveHeight(13),
  },

  line: {
    borderBottomColor: '#5a5a5a',
    borderBottomWidth: 1,
  },

  dateText: {
    color: '#ededed',
    fontFamily: 'Poppins-Medium',
    fontSize: getResponsiveHeight(15),
  },

  emptyDateText: {
    color: '#cccccc',
    fontSize: getResponsiveHeight(15),
    fontFamily: 'Poppins-Italic',
  },

  emptyPic: {
    backgroundColor: 'rgba(90, 90, 90, 0.4)',
    borderRadius: 7,
    height: getResponsiveHeight(159),
  },

  captionText: {
    color: '#ededed',
    fontFamily: 'Poppins-Regular',
    fontSize: getResponsiveHeight(12),
  },

  captionPlaceHolderText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Italic',
    fontSize: getResponsiveHeight(13),
  },

  captionHeader: {
    color: '#cccccc',
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(11),
  },

  grayButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99,
    height: getResponsiveHeight(48),
  },

  blueButton: {
    backgroundColor: '#76B1CC',
    borderRadius: 99,
    height: getResponsiveHeight(48),
  },

  replaceText: {
    fontSize: getResponsiveHeight(14),
    fontFamily: 'Poppins-SemiBold',
    color: '#93ddff',
  },

  captionBox: {
    borderColor: 'rgba(204, 204, 204, 0.55)',
    borderWidth: 0.5,
    backgroundColor: '#2a2a2a',
    borderRadius: 9,
    width: getResponsiveWidth(358),
    paddingBottom: getResponsiveHeight(15),
    paddingTop: getResponsiveHeight(15),
    paddingHorizontal: getResponsiveWidth(16),
  },

  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Medium',
    fontSize: getResponsiveHeight(13),
  },
});




  return {
    dir, setDir,
    dateDropdown, setDateDropdown,
    dropdown1, setDropdown1,
    dropdown2, setDropdown2,
    directionDropdown, setDirectionDropdown,
    photoStationDropdown, setPhotoStationDropdown,
    editing, setEditing,
    newStationName, setNewStationName,
    newImage1, setNewImage1,
    newImage2, setNewImage2,
    newCaption1, setNewCaption1,
    newCaption2, setNewCaption2,
    stationInputWidth, setStationInputWidth,
    canceling, setCanceling,



    dirMap,



    translateX,
    stationInputRef,



    startEditing,
    stopEditing,
    madeEdits,
    getPixelsFromRow,



    handleSetDate1,
    handleSetDate2,
    handleStationPickerChange,
    handleStationNameChange,
    handleSaveImage,
    handleSaveCaption,
    handleSaveName,
    handleImageSelect,
    handleSave,
    handleCancelEdit,



    styles
  }
}

export default useGalleryHelpers;