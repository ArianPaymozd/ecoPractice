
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
import { useDispatch } from 'react-redux';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { replacePopupMsg, triggerPopupMsgClear } from '../../slices/globalValuesSlice';
import { replaceImages, replaceStationData, replaceStationID } from '../../slices/globalDataSlice';
import { updateCaptionController, updateImageController } from '../LocalData/controllers/imageController';
import { renameStationController } from '../LocalData/controllers/stationController';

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
    curImages,
    setLeaving, 
    setCurStation,
    setCurImages
  } = useGlobalState();

  const {
    stationData,
    stationID,
    projectID,
    deviceWidth,
    deviceHeight,
    projects,
    userEmail,
    isConnected,
    images,
    getResponsiveHeight,
    getResponsiveWidth,
    timeConverter,
  } = useUniversalState();

  const dispatch = useDispatch();




// STATE VALUES
  const [dir, setDir] = useState('N');
  const [dateDropdown, setDateDropdown] = useState([]);
  const [img1, setImg1] = useState(null);
  const [img2, setImg2] = useState(null);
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
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [showMore, setShowMore] = useState(0);
  const [uniqueDates, setUniqueDates] = useState([]);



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
    if (curImages.length === 0) return;
    const dates = curImages.map((image) => image.date);
    const done = {}
    const uniqueDates = []
    dates
      .forEach((date) => {
        if (done[date]) return;
        done[date] = true;
        uniqueDates.push({ label: `${timeConverter(date).date} ${timeConverter(date).time}`, value: date,});
      })
    
    uniqueDates.sort((a, b) => new Date(b.value) - new Date(a.value));
    setDateDropdown(uniqueDates);
    const d1 = !date1 ? dates[0] : date1;
    const d2 = !date2 ? "" : date2;
    setDate1(d1);
    setImg1(curImages.find((image) => image.date === d1 && image.dir === dir));
    setImg2(d2.length ? curImages.find((image) => image.date === d2 && image.dir === dir) :{});
    setDate2(d2);;
  }, [JSON.stringify(curImages)]);

  useEffect(() => {
    if (stationData.length === 0 || images.length === 0) return;
    setCurStation(stationData.find((station) => station.stationID === stationID));
    setCurImages(images.filter((image) => image.stationID === stationID));
  }, [JSON.stringify(stationData), JSON.stringify(images)]);

  useEffect(() => {
    runOnUI(() => {
      setStationInputWidth(measure(stationInputRef).width);
    });
  }, []);

  useEffect(() => {
    if (editing) {
      startEditing();
    }
  }, [dir]);

  useEffect(() => {
    const values = [dropdown1, dropdown2, directionDropdown, photoStationDropdown, editing];
    if (values.includes(true)) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [dropdown1, dropdown2, directionDropdown, photoStationDropdown]);

  useEffect(() => {
    if (date1 && date1.toString().length) handleSetDate1(date1);
    if (date2 && date2.toString().length) handleSetDate2(date2);
  }, [dir, JSON.stringify(curStation)]);

  useEffect(() => {
    if (curStation.numDirections === 1) {
      setDir(curImages[0].dir);
    }
  }, [JSON.stringify(curStation), JSON.stringify(curImages)]);
  
  useEffect(() => {
    const unique = filterUniqueDates();
    setUniqueDates(unique);

  }, [JSON.stringify(curImages)]);


// FUNCTIONS
  const filterUniqueDates = () => {
    let uDates = [];
    curImages.forEach(image => {
      if (!uDates.some(item => item.date === image.date)) {
        uDates.push(image);
      }
    });
    return uDates;
  }

  const startEditing = () => {
    setEditing(true);
    setNewStationName(curStation.stationName);
    if (img1) {
      setNewImage1({ uri: img1.imageLink });

      if (img1.caption) {
        setNewCaption1(img1.caption);
      }
    }

    if (img2) {
      setNewImage2({ uri: img2.imageLink });

      if (img2.caption) {
        setNewCaption2(img2.caption);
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
    if (img1 && newImage1.uri !== img1.imageLink) res = true;
    if (img2 && newImage2.uri !== img2.imageLink) res = true;
    if (
      (img1.caption || newCaption1) &&
      newCaption1 !== img1.caption
    )
      res = true;
    if (
      date2 &&
      (img2.caption || newCaption2) &&
      newCaption2 !== img2.caption
    )
      res = true;
    return res;
  };

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  const returnCoords = (img) => {
    if (curStation.oneoff === true) {
      if (curStation.stationLat + curStation.stationLng === 0) {
        console.log("UNDEFINED")
        return { lat: "Undefined", lng: "Undefined" };
      } else {
        return { lat: curStation.stationLat, lng: curStation.stationLng };
      }
    } else {
      if (!img || !img.imgLat || !img.imgLng || img.imgLat + img.imgLng === 0) {
        if (curStation.stationLat + curStation.stationLng !== 0) {
          return { lat: curStation.stationLat, lng: curStation.stationLng };
        }
        return { lat: "Undefined", lng: "Undefined" };
      } else {
        return { lat: img.imgLat, lng: img.imgLng };
      }
    }
  }
  




// HANDLERS

  const handleSetDate1 = (date) => {
    const img = curStation.numDirections > 1 ? curImages.find((image) => image.date === date && image.dir === dir) : curImages.find((image) => image.date === date);
    if (img) {
      setImg1(img);
      setNewImage1({ uri: img.imageLink });

      if (img.caption) {
        setNewCaption1(img.caption);
      } else {
        setNewCaption1('');
      }
    }
    setDate1(date);
  }

  const handleSetDate2 = (date) => {
    const img = curImages.find((image) => image.date === date && image.dir === dir);
    setImg2(img);
    if (img) {
      setNewImage2({ uri: img.imageLink});

      if (img.caption) {
        setNewCaption2(img.caption);
      } else {
        setNewCaption2('');
      }
    }
    setDate2(date);
  }

  const handleStationPickerChange = (item) => {
    setDate1('');
    setDate2('');
    dispatch(replaceStationID(item));
  };

  const handleStationNameChange = (name) => {
    runOnUI(() => {
      translateX.value = withSpring(stationInputWidth - measure(stationInputRef).width);
    });
    setNewStationName(name);
  };

  const handleSaveImage = async (date, image, data) => {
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
      let curImages = curData.assets[projectID].images || images;
      curImages = curImages.filter((img) => img.stationID !== stationID && img.date !== date && img.dir !== dir);
      curImages = [...curImages, { ...data, imageLink: localUri}];
      curData.assets[projectID].images = curImages;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      dispatch(replaceImages(curImages));
      return;
    }
    // let formData = new FormData();
    // formData.append('image', { uri: localUri, name: filename, type });
    // formData.append(
    //   'data',
    //   JSON.stringify({
    //     projectID: projectID,
    //     stationID: stationID,
    //     date: date,
    //     dir: dir,
    //   })
    // );
    // await fetch(`${REACT_APP_ECOSNAP_PROXY}/image/update-image`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: formData,
    // });
    await updateImageController({
      projectID: projectID,
      stationID: stationID,
      date: date,
      dir: dir,
    })
  };

  const handleSaveCaption = async (caption, date, data) => {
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
      let curImages = curData.assets[projectID].images || images;
      curImages = curImages.filter((img) => img.stationID !== stationID && img.date !== date && img.dir !== dir);
      curImages = [...curImages, { ...data, caption: caption}];
      curData.assets[projectID].images = curImages;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      dispatch(replaceImages(curImages));
      return;
    }
    // await fetch(`${REACT_APP_ECOSNAP_PROXY}/image/caption`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: stationID,
    //     date: date,
    //     dir: dir,
    //     caption: caption,
    //   }),
    // });
    await updateCaptionController({
      stationID: stationID,
      date: date,
      dir: dir,
      caption: caption,
    })
  };

  const handleSaveName = async () => {
    if (!isConnected) {
      const action = {
        action: 'rename-station',
        stationID: stationID,
        newName: newStationName,
        timestamp: Date.now(),
      };
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
      const curStations = curData.assets[projectID].stations || stationData;
      const currStation = curStations.find((station) => station.stationID === stationID);
      currStation.stationName = newStationName;
      const newStations = curStations.filter((station) => station.stationID !== stationID);
      newStations.push(currStation);
      curData.assets[projectID].stations = newStations;
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      dispatch(replaceStationData(newStations));
      return;
    }
    // await fetch(`${REACT_APP_ECOSNAP_PROXY}/station/rename`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: stationID,
    //     newName: newStationName,
    //   }),
    // });
    await renameStationController({
      stationID: stationID,
      newName: newStationName,
    })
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
    // try {
      if (img1 && newImage1.uri !== img1.imageLink) {
        await handleSaveImage(date1, newImage1, img1);
      }
      if (img2 && newImage2.uri !== img2.imageLink) {
        await handleSaveImage(date2, newImage2, img2);
      }
      if (img1 && newCaption1 !== img1.caption) {
        await handleSaveCaption(newCaption1, date1, img1);
      }
      if (img2 && newCaption2 !== img2.caption) {
        await handleSaveCaption(newCaption2, date2, img2);
      }
      if (newStationName !== curStation.stationName) {
        await handleSaveName();
      }
      if (isConnected) {
        await getStations(stationID, false);
      }
      stopEditing();
      dispatch(replacePopupMsg({ message: `Success: Station updated`, success: true }));
      dispatch(triggerPopupMsgClear());
    // } catch (err) {
    //   console.log(err);
    //   dispatch(replacePopupMsg({ message: `Success: Please try again`, success: false }));
    //   dispatch(triggerPopupMsgClear());
    // }
  };

  const handleCancelEdit = async () => {
    if (img1) {
      setNewImage1({ uri: img1.imageLink });

      if (img1.caption) {
        setNewCaption1(img1.caption);
      }
    }

    if (img2) {
      setNewImage2({ uri: img2.imageLink });

      if (img2.caption !== undefined) {
        setNewCaption2(img2.caption);
      }
    }
    stopEditing();
    setCanceling(false);
  };

  const handleDownloadImage = async () => {
    const fileName = lightboxImage.imageLink.split("/").pop().split("?")[0]
    const downloadResumable = FileSystem.createDownloadResumable(
      lightboxImage.imageLink,
      FileSystem.documentDirectory + fileName,
      {},
    );
    const { uri } = await downloadResumable.downloadAsync();
    console.log('Finished downloading to ', uri);
    MediaLibrary.saveToLibraryAsync(uri);
    dispatch(replacePopupMsg({ message: `Success: Image downloaded`, success: true }));
    dispatch(triggerPopupMsgClear());
  }




const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: getResponsiveHeight(20),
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
    img1, setImg1,
    img2, setImg2,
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
    showLightbox, setShowLightbox,
    lightboxImage, setLightboxImage,
    showMore, setShowMore,
    uniqueDates, setUniqueDates,


    dirMap,



    translateX,
    stationInputRef,



    startEditing,
    stopEditing,
    madeEdits,
    getPixelsFromRow,
    returnCoords,
    filterUniqueDates,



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
    handleDownloadImage,



    styles
  }
}

export default useGalleryHelpers;