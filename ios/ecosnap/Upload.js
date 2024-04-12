import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useGlobalState } from './Context';
import { point } from '@turf/helpers';
import bearing from '@turf/bearing';
import distance from '@turf/distance';
import * as ImagePicker from 'expo-image-picker';
import { useUniversalState } from '../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GuidedCamera from './Camera';
import { Dimensions } from 'react-native';
import { Accelerometer, DeviceMotion, Magnetometer, MagnetometerMeasurement } from 'expo-sensors';
import * as Location from 'expo-location';
import { gridArea } from '../layoutHelpers';
import DateTimePicker from '@react-native-community/datetimepicker';
import ARCamera from './ARCamera';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import EcoManualDateEdit from './assets/icons/EcoManualDateEdit.svg';
import EcoForwardArrow from './assets/icons/EcoForwardArrow.svg';
import EcoLeave from './assets/icons/EcoLeave.svg';
import EcoUploadAdd from './assets/icons/EcoUploadAdd.svg';
import EcoCloudUpload from './assets/icons/EcoCloudUpload.svg';
import EcoCirclePlus from './assets/icons/EcoCirclePlus.svg';
import CalendarPicker from 'react-native-calendar-picker';
import { Camera } from 'expo-camera';
import Config from '../Config';
import SlideUp from '../SlideUp';

const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;


const Upload = () => {
  const {
    omnibarSelectionState,
    setOmnibarSelectionState,
    images,
    map,
    setMap,
    set,
    setStationData,
    stationData,
    curStation,
    date1,
    setDate1,
    date2,
    setDate2,
    getStations,
    setCurStation,
    setUploadState,
    selectUploadStation,
    setSelectUploadStation,
    uploadState,
    uploadProjectID,
    setUploadProjectID,
    setLeaving,
    setShowMainNav,
    openingShowed,
    setOpeningShowed,
  } = useGlobalState();

  const {
    projectName,
    projectID,
    setSelecting,
    deviceHeight,
    deviceWidth,
    orientation,
    setOrientation,
    stationID,
    setBuffering,
    setBufferProgress,
    getPixelsFromRow,
    firstName,
    lastName,
    setShowBufferProgress,
    setPopupMsgState,
    setClearPopupState,
    projects,
    userEmail,
    isConnected,
    setImages,
  } = useUniversalState();

  const [deviceOrientation, setDeviceOrientation] = useState(null);
  const deviceOrientationRef = useRef(null);
  deviceOrientationRef.current = deviceOrientation;
  const [deviceBearing, setDeviceBearing] = useState(0);
  const deviceBearingRef = useRef(null);
  const [assistedPhotos, setAssistedPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [manualDate, setManualDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [cameraState, setCameraState] = useState(null);
  const [creatingStation, setCreatingStation] = useState(false);
  const [newStationName, setNewStationName] = useState('');
  const [changing, setChanging] = useState(false);
  const [nextUploadState, setNextUploadState] = useState(false);
  const [initialSlideTouch, setInitialSlideTouch] = useState(null);
  const [slideTouch, setSlideTouch] = useState(null);
  const [sliderOptions, setSliderOptions] = useState({});
  const [startCamera, setStartCamera] = useState(false);
  deviceBearingRef.current = deviceBearing;
  const [location, setLocation] = useState({
    longitude: 0,
    latitude: 0,
    altitude: 0,
  });

  const sliderX = useSharedValue(0);
  const sliderWidth = useSharedValue(0);
  const animatedSliderStyles = useAnimatedStyle(() => ({
    left: withSpring(sliderX.value, { mass: 4, damping: 1000, stiffness: 2000 }),
    width: withSpring(sliderWidth.value, { mass: 4, damping: 1000, stiffness: 2000 }),
  }));

  const findSliderOptionLayout = (layout, option) => {
    const { x, y, width, height } = layout;
    console.log({ x, y, width, height });
    setSliderOptions((prev) => ({
      ...prev,
      [option]: { x, y, width, height, middle: x + width / 2 },
    }));
    if (option === uploadState) {
      sliderWidth.value = width;
      sliderX.value = x;
    }
  };

  useEffect(() => {
    if (initialSlideTouch !== null && slideTouch !== null) {
      if (Math.abs(initialSlideTouch - slideTouch) > 0) {
        sliderX.value = slideTouch - sliderWidth.value / 2;
      }
    } else {
      console.log('ELSE');
    }
  }, [slideTouch]);

  useEffect(() => {
    if (uploadProjectID === "") {
      setShowMainNav(true);
    }
  }, [uploadProjectID])

  const handleSlideEnd = (e) => {
    const x = e.nativeEvent.locationX;
    let closest = '';
    for (const option of Object.keys(sliderOptions)) {
      if (closest === '') {
        closest = option;
      } else if (Math.abs(x - sliderOptions[option].middle) < Math.abs(x - sliderOptions[closest].middle)) {
        closest = option;
      }
    }
    sliderWidth.value = sliderOptions[closest].width;
    sliderX.value = sliderOptions[closest].x;
    setTimeout(() => {
      switch (closest) {
        case 'auto':
          setNextUploadState('auto');
          if (uploadState !== 'auto' && files.length) {
            setChanging(true);
          } else if (!files.length && uploadState !== 'auto') {
            setUploadState('auto');
          }
          break;
        case 'manual':
          sliderWidth.value = sliderOptions.manual.width;
          sliderX.value = sliderOptions.manual.x;
          setNextUploadState('manual');
          if (uploadState !== 'manual' && files.length) {
            setChanging(true);
          } else if (!files.length && uploadState !== 'manual') {
            setUploadState('manual');
          }
          break;
        case 'camera':
          sliderWidth.value = sliderOptions.camera.width;
          sliderX.value = sliderOptions.camera.x;
          setNextUploadState('camera');
          if (uploadState !== 'camera' && files.length) {
            setChanging(true);
          } else if (!files.length && uploadState !== 'camera') {
            setUploadState('camera');
          }
          stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates.length ?
            setCameraState('ar')
          : setCameraState('pam');
          break;
      }
    }, 250);
    setInitialSlideTouch(null);
    setSlideTouch(null);
  };

  useEffect(() => {
    if (openingShowed && uploadState === 'auto' && Object.keys(stationData.find((station) => station.stationID === uploadProjectID).stationData).length === 0) {
      handleAutoSelect()
    }
    if (!uploadState.length) {
      setUploadState('auto');
    }
    if (uploadState === 'camera') {
      setCameraState(
        stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates.length ? 'ar' : 'pam'
      );
      setShowMainNav(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      setShowMainNav(true);
    };
  }, []);

  useEffect(() => {
    setClearing(false);
    setChanging(false);
  }, [uploadState, uploadProjectID]);

  const dirs = [
    { label: 'North', value: 'N' },
    { label: 'Northeast', value: 'NE' },
    { label: 'East', value: 'E' },
    { label: 'Southeast', value: 'SE' },
    { label: 'South', value: 'S' },
    { label: 'Southwest', value: 'SW' },
    { label: 'West', value: 'W' },
    { label: 'Northwest', value: 'NW' },
  ];

  // useEffect(() => {
  //   setManualDate(new Date())
  // }, [])

  const [dir, setDir] = useState('');
  const [subscription, setSubscription] = useState(null);

  const _slow = () => DeviceMotion.setUpdateInterval(1000);

  const _subscribe = () => {
    DeviceMotion.setUpdateInterval(1000);
    setSubscription(
      DeviceMotion.addListener((res) => {
        if (
          uploadState === 'camera' &&
          cameraState === 'pam' &&
          Math.abs(res.rotation.gamma * 60 - deviceOrientationRef.current) > 1
        )
          setDeviceOrientation(res.rotation.gamma * 60);
      })
    );
    DeviceMotion.setUpdateInterval(1000);
  };

  const _unsubscribe = () => {
    subscription && subscription.remove();
    setSubscription(null);
  };

  useEffect(() => {
    DeviceMotion.setUpdateInterval(1000);
    _subscribe();
    DeviceMotion.setUpdateInterval(1000);

    return () => _unsubscribe();
  }, []);

  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
    Location.watchHeadingAsync((value) => {
      if (Math.abs(value.magHeading - deviceBearingRef.current) > 1) {
        setDeviceBearing(value.magHeading);
        setDir(getDroneDirection(value.magHeading));
      }
    });
    Location.watchPositionAsync({}, (value) => {
      if (
        Math.abs(value.coords.latitude - location.latitude) > 1 ||
        Math.abs(value.coords.longitude - location.longitude) > 1 ||
        Math.abs(value.coords.altitude - location.altitude) > 1
      )
        setLocation(value.coords);
    });
  };

  const getDeviceDirection = (returnBearing = false) => {
    let bearing = deviceBearing - deviceOrientation;
    if (bearing > 360) bearing = bearing - 360;
    if (bearing < 0) bearing = bearing + 360;
    if (!returnBearing) {
      switch (true) {
        case bearing >= -3 && bearing <= 3:
          return 'N';
        case bearing >= 42 && bearing <= 48:
          return 'NE';
        case bearing >= 87 && bearing <= 93:
          return 'E';
        case bearing >= 132 && bearing <= 138:
          return 'SE';
        case bearing >= 177 && bearing <= 183:
          return 'S';
        case bearing >= 222 && bearing <= 228:
          return 'SW';
        case bearing >= 267 && bearing <= 273:
          return 'W';
        case bearing >= 312 && bearing <= 318:
          return 'NW';
        default:
          return bearing;
      }
    } else {
      return bearing;
    }
  };
  useEffect(() => {
    return () => {
      setUploadProjectID('');
    };
  }, []);

  const __startCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    console.log(status);
    if (status === 'granted') {
      setStartCamera(true);
    } else {
      Alert.alert('Access denied');
    }
  };


  useEffect(() => {
    if (uploadState === 'camera' && cameraState === 'pam') {
      getLocation();
      __startCamera();
    }
  }, [uploadState, cameraState]);

  const stationObjectRef = useRef({});
  const imageObjectRef = useRef({
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [0, 0],
    },
  });
  const [progress, setProgress] = useState({
    N: { progress: 0, image: '' },
    NE: { progress: 0, image: '' },
    E: { progress: 0, image: '' },
    SE: { progress: 0, image: '' },
    S: { progress: 0, image: '' },
    SW: { progress: 0, image: '' },
    W: { progress: 0, image: '' },
    NW: { progress: 0, image: '' },
  });
  const [files, setFiles] = useState([]);
  const [create, setCreate] = useState(0);
  const [parse, setParse] = useState(true);
  const [manualStationObj, setManualStationObj] = useState({});
  const [manualImageObj, setManualImageObj] = useState({
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [0, 0],
    },
  });

  const clearPhotos = () => {
    setFiles([]);
    setProgress({
      N: { progress: 0, image: '' },
      NE: { progress: 0, image: '' },
      E: { progress: 0, image: '' },
      SE: { progress: 0, image: '' },
      S: { progress: 0, image: '' },
      SW: { progress: 0, image: '' },
      W: { progress: 0, image: '' },
      NW: { progress: 0, image: '' },
    });
    stationObjectRef.current = {};
    imageObjectRef.current = {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [0, 0],
      },
    }
    setManualStationObj({});
    setManualImageObj({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [0, 0],
      },
    })
  };

  const getDroneDirection = (getBearing) => {
    console.log(getBearing);
    if (getBearing <= 22.5 && getBearing >= -22.5) {
      return 'N';
    } else if (getBearing <= 112.5 && getBearing >= 67.5) {
      return 'E';
    } else if ((getBearing <= 180 && getBearing >= 157.5) || (getBearing <= -157.5 && getBearing > -180)) {
      return 'S';
    } else if (getBearing >= -112.5 && getBearing <= -67.5) {
      return 'W';
    } else if (getBearing > 22.5 && getBearing < 67.5) {
      return 'NE';
    } else if (getBearing > 112.5 && getBearing < 157.5) {
      return 'SE';
    } else if (getBearing < -112.5 && getBearing > -157.5) {
      return 'SW';
    } else if (getBearing < -22.5 && getBearing > -67.5) {
      return 'NW';
    } else {
      return '';
    }
  };

  const getPhoneDirection = (bearing) => {
    switch (true) {
      case bearing > 338 || bearing <= 23:
        return 'N';
      case bearing > 23 && bearing <= 68:
        return 'NE';
      case bearing > 68 && bearing <= 113:
        return 'E';
      case bearing >= 114 && bearing <= 158:
        return 'SE';
      case bearing > 158 && bearing <= 203:
        return 'S';
      case bearing > 203 && bearing <= 248:
        return 'SW';
      case bearing > 248 && bearing <= 293:
        return 'W';
      case bearing > 293 && bearing <= 338:
        return 'NW';
      default:
        return bearing;
    }
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  const AsyncAlert = async () =>
    new Promise((resolve) => {
      Alert.alert(
        'Were these pictures taken with a drone?',
        'If not, please use manual upload.',
        [
          {
            text: 'Yes',
            onPress: () => {
              resolve(true);
            },
          },
          {
            text: 'No',
            onPress: () => {
              clearPhotos();
              setUploadState('manual');
              resolve(false);
            },
          },
        ],
        { cancelable: false }
      );
    });

  const findDirection = async (file, stationObject, centroidFeature, isDrone = true) => {
    try {
      //getting the center point of all coordinates
      //getting direction between center and first image
      const coordinates = file.exif;
      const longRef = coordinates.GPSLongitudeRef === 'W' ? -1 : 1;
      const latRef = coordinates.GPSLatitudeRef === 'S' ? -1 : 1;
      const createdPointFromFirstFileCoordinates = point([
        coordinates.GPSLongitude * longRef,
        coordinates.GPSLatitude * latRef,
      ]);

      const getBearing = bearing(createdPointFromFirstFileCoordinates, centroidFeature);

      const getDistance = distance(createdPointFromFirstFileCoordinates, centroidFeature);

      const getCreatedTime = () => {
        const dateA = coordinates.DateTimeOriginal;
        const year = dateA.substring(0, 4);
        const month = dateA.substring(5, 7);
        const day = dateA.substring(8, 10);
        return `${year}-${month}-${day}`;
      };

      // const datURL = await toBase64(file)
      const dir = isDrone ? getDroneDirection(Number(getBearing)) : getPhoneDirection(coordinates.GPSImgDirection);
      const date = getCreatedTime();
      const tempObject = {
        fileData: file,
        createdAt: date,
        bearingAngle: getBearing,
        distance: getDistance,
        bearingDirection: dir,
        coordinates: [
          coordinates.GPSLongitude * longRef,
          coordinates.GPSLatitude * latRef
        ],
        caption: '',
      };
      if (!stationObject[date]) {
        stationObject[date] = {};
      }
      console.log(dir);

      setProgress((prev) => ({
        ...prev,
        [dir]: {
          ...prev[dir],
          image: file.uri,
        },
      }));

      // if (FileReader && file) {
      //   var fr = new FileReader();
      //   fr.onload = function () {
      //     setProgress(prev => ({
      //       ...prev,
      //       [dir]: {
      //         ...prev[dir],
      //         image: fr.result
      //       }
      //     }))
      //   }
      //   fr.readAsDataURL(file);
      // }

      stationObject[date][dir] = tempObject;
      // check for duplicates in directions inside the results array
      // resultsArray.sort(function (a, b) {
      //   return a.createdAt - b.createdAt;
      // });
      // console.log(resultsArray);
    } catch (error) {}
  };

  const parseImage = async (file, imagesObject) => {
    try {
      const longRef = file.exif.GPSLongitudeRef === 'W' ? -1 : 1;
      const latRef = file.exif.GPSLatitudeRef === 'S' ? -1 : 1;
      // file.exif.GPSLongitude = file.exif.GPSLongitude * longRef
      // file.exif.GPSLatitude = file.exif.GPSLatitude * latRef
      imagesObject.geometry.coordinates[0] += (file.exif.GPSLongitude * longRef) / 8;
      imagesObject.geometry.coordinates[1] += (file.exif.GPSLatitude * latRef) / 8;
      console.log(imagesObject.geometry.coordinates)
    } catch (err) {
      console.log(err);
      setParse(false);
    }
  };


  const handleAutoSelect = async (files) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'Images',
      quality: 8,
      exif: true,
      allowsMultipleSelection: true,
    });
    let isDrone = false;
    if (!result.assets[0].exif || !result.assets[0].exif.GPSImgDirection) {
      const answer = await AsyncAlert();
      isDrone = answer;
      if (!isDrone) return
    }
    console.log(result.assets[0].exif)
    setFiles(result.assets);
    console.log(result.assets.length);
    for (const file of result.assets) {
      await parseImage(file, imageObjectRef.current);
    }
    for (const file of result.assets) {
      await findDirection(file, stationObjectRef.current, imageObjectRef.current, isDrone);
    }
  };

  const fetchImageFromUri = async (uri) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
  };

  const handleImages = async (e) => {
    setUploadState('');
    setShowBufferProgress(true);
    setBuffering(true);
    if (files.length <= 0 || files === undefined) return;
    const imageArray = [];
    const newStationID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const imageObject = imageObjectRef.current;
    const stationObject = stationObjectRef.current;
    if (!isConnected) {
      setPopupMsgState({ message: 'Changes saved locally', success: true });
      setClearPopupState(true);
      const action = {
        action: "auto-upload",
        progress: progress,
        imageObject: imageObjectRef.current,
        stationObject: stationObjectRef.current,
        stationID: uploadProjectID,
        timestamp: Date.now(),
      }
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        const imageLink = progress[dir].image;
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
        imageArray.push({
          stationID: uploadProjectID,
          date: Object.keys(stationObject)[0],
          dir: dir,
          image: imageLink,
        });
        setBufferProgress((prev) => prev + .125);
      }
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      console.log(curData)
      let curImages = curData.stations[projectID].images || images
      const curStations = curData.stations[projectID].projObj || stationData
      const curStation = curStations.find((station) => station.stationID === uploadProjectID);
      console.log(curStation)
      curImages = [...curImages, ...imageArray]
      !curStation.stationData && (curStation.stationData = {});
      curStation.stationData[Object.keys(stationObject)[0]] = stationObject[Object.keys(stationObject)[0]]
      curStation.coordinates = imageObject.geometry.coordinates;
      const newStations = curStations.filter((station) => station.stationID !== uploadProjectID);
      newStations.push(curStation);
      curData.stations[projectID].projObj = newStations;
      curData.stations[projectID].images = curImages;
      setStationData(newStations)
      setImages(curImages)
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      console.log(JSON.parse(await AsyncStorage.getItem('offlineData')))
      setNewStationName('');
      setCreate(0);
      setBuffering(false);
      setShowBufferProgress(false);
      setBufferProgress(0);
      setShowMainNav(true)
      setOmnibarSelectionState('gallery');
      return
    }
    // setStationData(prev => ({
    //   ...prev,
    //   [stationID]: {
    //     ...prev[stationID],
    //     [(stationObject)]: stationObject
    //   }
    // }))
    const newStationData = {
      ...stationData,
      [uploadProjectID]: {
        ...stationObject,
        ...stationData[uploadProjectID],
      },
    };
    for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
      let localUri = progress[dir].image;
      let filename = localUri.split('/').pop();
    
      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : 'image';
      
      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append('data', JSON.stringify({
        stationID: uploadProjectID,
        projectID: projectID,
        stationObject: stationObject,
        dir: dir
      }));
      const imageLinkData = await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/initial`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData
      });
      const imageLink = await imageLinkData.json();
      stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
      imageArray.push({
        stationID: uploadProjectID,
        date: Object.keys(stationObject)[0],
        dir: dir,
        image: imageLink,
      });
      setBufferProgress((prev) => prev + .125);
    }
    const data = await fetch(`${REACT_APP_ECOSNAP_PROXY}/projects`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        date: Object.keys(stationObject)[0],
        stationID: uploadProjectID,
        stationObject: stationObject,
        images: imageArray,
      }),
    });
    const dataJson = await data.json();
    console.log("COORDS", imageObject.geometry.coordinates);
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/relocate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        coordinates: imageObject.geometry.coordinates,
        stationID: uploadProjectID,
      }),
    });
    await getStations(false, uploadProjectID);
    setNewStationName('');
    setCreate(0);
    setBuffering(false);
    setShowBufferProgress(false);
    setBufferProgress(0);
    setShowMainNav(true)
    setOmnibarSelectionState('gallery');
    setPopupMsgState({ message: `Success: Photos uploaded`, success: true });
    setClearPopupState(true);
  };

  const parseManualPic = async (direction, assisted = false, photo = null) => {
    let file;
    if (!assisted) {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'Images',
        quality: 1,
        exif: true,
        allowsMultipleSelection: false,
      });
      if (!result.assets) return;
      file = result.assets[0];
    } else {
      file = photo;
    }
    const newFiles = files.filter((file) => file.dir !== direction);
    setFiles([...newFiles, { dir: direction, file: file }]);
    const imageObject = manualImageObj;
    const stationObject = manualStationObj;
    try {
      await parseImage(file, imageObject);
    } catch (error) {
      console.log(error);
      return;
    }
    
    setProgress((prev) => ({
      ...prev,
      [direction]: {
        ...prev[direction],
        image: file.uri,
      },
    }));

    // console.log(JSON.stringify(manualDate).substring(1,11))
    // const getCreatedTime = async () => {
    //   const dateA = file.exif.DateTimeOriginal
    //   const year = dateA.substring(0, 4);
    //   const month = dateA.substring(5, 7);
    //   const day = dateA.substring(8, 10);
    //   return `${year}-${month}-${day}`;
    // };
    const dateA = new Date();
    const year = dateA.getFullYear();
    const month = dateA.getMonth();
    const day = dateA.getDate();
    const date =
      uploadState !== 'camera' ?
        JSON.stringify(manualDate).substring(1, 11)
      : `${year}-${month + 1 < 10 ? 0 : ''}${month + 1}-${day < 10 ? 0 : ''}${day}`;

    console.log(imageObject.geometry.coordinates);
    const tempObject = {
      fileData: file,
      createdAt: date,
      bearingDirection: direction,
      coordinates: imageObject.geometry.coordinates,
    };

    if (!stationObject[tempObject.createdAt]) {
      stationObject[tempObject.createdAt] = {};
    }
    stationObject[tempObject.createdAt][tempObject.bearingDirection] = tempObject;
    setManualImageObj(imageObject);
    setManualStationObj(stationObject);
  };

  const handleManualUpload = async () => {
    setUploadState('');
    setShowBufferProgress(true)
    setBuffering(true);
    const imageArray = [];
    const newStationID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const stationObject = manualStationObj;
    const imageObject = manualImageObj;
    // setStationData(prev => ({
    //   ...prev,
    //   [stationID]: {
    //     ...prev[stationID],
    //     [(stationObject)]: stationObject
    //   }
    // }))
    if (!isConnected) {
      setPopupMsgState({ message: 'Changes saved locally', success: true });
      setClearPopupState(true);
      const action = {
        action: "manual-upload",
        progress: progress,
        imageObject: manualImageObj,
        stationObject: manualStationObj,
        stationID: uploadProjectID,
        timestamp: Date.now(),
      }
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        const imageLink = progress[dir].image;
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
        imageArray.push({
          stationID: uploadProjectID,
          date: Object.keys(stationObject)[0],
          dir: dir,
          image: imageLink,
        });
        setBufferProgress((prev) => prev + .125);
      }
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      console.log(curData)
      let curImages = curData.stations[projectID].images || images
      const curStations = curData.stations[projectID].projObj || stationData
      const curStation = curStations.find((station) => station.stationID === uploadProjectID);
      console.log(curStation)
      curImages = [...curImages, ...imageArray]
      !curStation.stationData && (curStation.stationData = {});
      curStation.stationData[Object.keys(stationObject)[0]] = stationObject[Object.keys(stationObject)[0]]
      curStation.coordinates = imageObject.geometry.coordinates;
      const newStations = curStations.filter((station) => station.stationID !== uploadProjectID);
      newStations.push(curStation);
      curData.stations[projectID].projObj = newStations;
      curData.stations[projectID].images = curImages;
      setStationData(newStations)
      setImages(curImages)
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      console.log(JSON.parse(await AsyncStorage.getItem('offlineData')))
      setNewStationName('');
      setCreate(0);
      setBuffering(false);
      setShowBufferProgress(false);
      setBufferProgress(0);
      setShowMainNav(true)
      setOmnibarSelectionState('gallery');
      return
    }
    let bufferProgress = 0;
    for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
      let formData = new FormData();
      let localUri = progress[dir].image;
      let filename = localUri.split('/').pop();
    
      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : 'image';
      
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append('data', JSON.stringify({
        stationID: uploadProjectID,
        projectID: projectID,
        stationObject: stationObject,
        dir: dir
      }));
      const imageLinkData = await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/initial`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData
      });
      const imageLink = await imageLinkData.json();
      stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
      imageArray.push({
        stationID: uploadProjectID,
        date: Object.keys(stationObject)[0],
        dir: dir,
        image: imageLink,
      });
      setBufferProgress((prev) => prev + .125);
      const newStationData = [
        ...stationData,
        {
          ...stationObject,
          ...stationData[stationID],
        },
      ];
    }
    await fetch(`${REACT_APP_ECOSNAP_PROXY}/projects`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        date: Object.keys(stationObject)[0],
        stationID: uploadProjectID,
        stationObject: stationObject,
        images: imageArray,
      }),
    });
    if (uploadState === 'camera') {
      console.log("COORDS", imageObject.geometry.coordinates);
      await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/relocate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          coordinates: imageObject.geometry.coordinates,
          stationID: uploadProjectID,
        }),
      });
    }
    await getStations(false, uploadProjectID);
    setShowMainNav(true)
    setBuffering(false);
    setShowBufferProgress(true)
    setBufferProgress(0)
    setOmnibarSelectionState('gallery');
    setPopupMsgState({ message: `Success: Photos uploaded`, success: true });
    setClearPopupState(true);
  };

  const setDate = (date) => {
    setManualDate(JSON.stringify(date).substring(1, 11));
  };

  const confirmManulaDate = () => {
    const curDate = Object.keys(manualStationObj)[0];
    const newStationObj = {
      [manualDate]: manualStationObj[curDate],
    };
    for (const dir of dirs) {
      if (!progress[dir.value].image.length) continue
      newStationObj[manualDate][dir.value].createdAt = manualDate;
    }
    setManualStationObj(newStationObj);
    setShowDatePicker(false);
  };

  const onDateSelect = (event, selectedDate) => {
    const currentDate = selectedDate;
    setManualDate(currentDate);
  };

  const handleCreateStation = async () => {
    if (!isConnected) {
      setPopupMsgState({ message: 'Changes saved locally', success: true });
      setClearPopupState(true);
      const newStation = {
        stationName: newStationName,
        stationID: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
        images: [],
        projectName: projects.filter((project) => project.projectID === projectID)[0].projectName,
        name: `${firstName} ${lastName}`, 
        stationData: {},
        coordinates: []
      }
      const action = {
        action: "create-station",
        uploadProjectID: projectID,
        station: newStation
      }
      console.log("STATION", newStation)
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData'))
      curData.stations[projectID] = { 
        projObj: [
          ...curData.stations[projectID].projObj,
          newStation
        ],
        images: [
          ...curData.stations[projectID].images
        ]
      };
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      await getStations();
    } else {
      const id = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
      const stationIDData = await fetch(`${REACT_APP_ECOSNAP_PROXY}/project`, {
        method: 'PUT',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projObj: { stationName: newStationName, stationID: id, images: [], projectName: projectName, name: `${firstName} ${lastName}`, stationData: {} },
          projectID: projectID,
        }),
      });
      if (stationIDData.ok) {
        setPopupMsgState({ message: `Success: ${newStationName} created`, success: true });
        setClearPopupState(true);
      }
      await getStations();

    }
    setCreatingStation(false);
    setNewStationName('');
  };

  const autoPage = (
    <View style={{ ...gridArea(844, 9, [180, 0, 844, 9]) }}>
      {files.length !== 8 ?
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
          <TouchableOpacity onPress={() => handleAutoSelect()} style={{ marginTop: 100 }}>
            <View
              style={{
                backgroundColor: 'rgba(90,90,90,0.4)',
                borderRadius: 20,
                height: 358,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {stationID.length === 0 ?
                <TextInput onChangeText={setNewStationName} placeholder='Station Name' />
              : null}
              {files.length === 8 ?
                <Button onPress={() => handleImages()} title='Upload' />
              : null}
              <View style={{ marginBottom: 36 }}>
                <EcoCloudUpload width={63} height={45} stroke={'#f1f1f1'} />
              </View>
              {files.length === 8 ?
                <Button onPress={() => setClearing(true)} title='Clear' />
              : <View style={{ paddingHorizontal: 16 }}>
                  <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 14, color: '#EDEDED', textAlign: 'center' }}>
                    Browse and select
                    <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: '#93DDFF' }}> 8 </Text>
                    photos you wish to upload
                  </Text>
                </View>
              }
              {/* <input
                  onChange={(e) => handleImages(e)}
                  type="file"
                  ref={autoUploadInput}
                  style={{ display: 'none' }}
                  multiple
              /> */}
              <View
                style={{
                  ...gridArea(360, 9, [330, 3, 390, 6]),
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <TouchableOpacity style={styles.selectImagesBtn} onPress={() => handleAutoSelect()}>
                  <EcoUploadAdd />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      : <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), marginTop: 20, height: deviceHeight * 0.77 }}>
          <Text style={{ ...styles.uploadChoiceUnselect, marginBottom: 12, paddingHorizontal: 0 }}>
            {Object.keys(stationObjectRef.current)[0]}
          </Text>
          <ScrollView>
            <Pressable>
              {/* <Text>{JSON.stringify(Object.values(progress).length)}</Text> */}
              {dirs.map(({ label, value }) => {
                if (!progress[value].image.length) return;
                return (
                  <View key={value}>
                    <Image
                      source={{ uri: progress[value].image }}
                      style={{ width: deviceWidth - 32, height: 159, borderRadius: 7 }}
                    />
                    <Text style={{ ...styles.directionText, marginTop: 8, marginBottom: 36 }}>{label}</Text>
                  </View>
                );
              })}
            </Pressable>
          </ScrollView>
          {/* {files.length === 8 ? <Button onPress={() => setClearing(true)} title="Clear" /> : null}
          {files.length === 8 ? <Button onPress={() => handleImages()} title="Upload" /> : null} */}
        </View>
      }
      {files.length === 8 ?
        <LinearGradient
          start={[0, 0]}
          end={[0, 1]}
          colors={['transparent', '#222222']}
          style={{ ...gridArea(844, 9, [736, 0, 844, 9]) }}
        >
          <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), flexDirection: 'row', justifyContent: 'space-between' }}>
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                width: deviceWidth / 2 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => setClearing(true)}
            >
              <Text style={{ ...styles.buttonText }}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                backgroundColor: '#76b1cc',
                width: deviceWidth / 2 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => handleImages()}
            >
              <Text style={{ ...styles.buttonText, color: '#f1f1f1' }}>Upload</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      : null}
    </View>
  );

  const manualPage = (
    <View style={showDatePicker ? { ...gridArea(844, 9, [0, 0, 844, 9]) } : { ...gridArea(844, 9, [170, 0, 844, 9]) }}>
      <View
        style={{
          ...(showDatePicker ? gridArea(844, 9, [212, 1, 844, 8]) : gridArea(844, 9, [42, 1, 844, 8])),
          height: deviceHeight * 0.74,
        }}
      >
        <TouchableOpacity
          style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, alignSelf: 'flex-start' }}
          onPress={() => setShowDatePicker(true)}
        >
          {manualDate.length ?
            <Text style={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>{manualDate}</Text>
          : <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>}
          <View style={{ marginLeft: 10 }}>
            <EcoManualDateEdit />
          </View>
        </TouchableOpacity>
        {/* <Button title="set date" onPress={() => setShowDatePicker(true)} /> */}
        <ScrollView>
          <Pressable>
            {/* {files.length ? <Button disabled={files.length !== 8} onPress={() => handleManualUpload()} title="Upload" /> : null}
              {files.length ? <Button onPress={() => setClearing(true)} title="Clear" /> : null} */}
            {dirs.map(({ label, value }, idx) => {
              return (
                <View key={idx}>
                  {progress[value].image.length ?
                    <View>
                      <Image
                        source={{ uri: progress[value].image }}
                        style={{ width: deviceWidth - 32, height: 159, borderRadius: 7 }}
                      />
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 40,
                          marginTop: 8,
                        }}
                      >
                        <Text style={{ ...styles.directionText }}>{label}</Text>
                        <TouchableOpacity onPress={() => parseManualPic(value)}>
                          <Text style={{ color: '#98c93c', fontFamily: 'Poppins-SemiBold', fontSize: 14 }}>
                            Replace
                          </Text>
                        </TouchableOpacity>
                        {/* <Button title="Replace" onPress={() => parseManualPic(value)} /> */}
                      </View>
                    </View>
                  : <TouchableOpacity onPress={() => parseManualPic(value)}>
                      <View style={{ ...styles.manualPhotoSelect, marginBottom: 16 }}>
                        <Text style={{ color: '#F1F1F1', fontSize: 14, fontFamily: 'Poppins-Regular' }}>{label}</Text>
                        <View>
                          <EcoCirclePlus />
                        </View>
                      </View>
                    </TouchableOpacity>
                  }
                </View>
              );
            })}
            {files.length ?
              <View style={{ height: getPixelsFromRow(108) }}></View>
            : null}
          </Pressable>
        </ScrollView>
      </View>

      <>
        {files.length > 0 ?
          <LinearGradient
            start={[0, 0]}
            end={[0, 1]}
            colors={['transparent', '#222222']}
            style={{ ...gridArea(844, 9, [736, 0, 844, 9]) }}
          >
            <View
              style={{
                ...gridArea(844, 9, [0, 1, 844, 8]),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <TouchableOpacity
                style={{
                  ...styles.grayButton,
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => setClearing(true)}
              >
                <Text style={{ ...styles.buttonText }}>Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  ...styles.grayButton,
                  backgroundColor: files.length === 8 && manualDate.length ? '#98c93c' : '#5e5e5e',
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                disabled={files.length !== 8 || !manualDate.length}
                onPress={() => handleManualUpload()}
              >
                <Text style={{ ...styles.buttonText, color: files.length === 8 && manualDate.length ? '#f1f1f1' : '#ABABAB' }}>Upload</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        : null}
      </>

      {showDatePicker ?
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)' }}
        >
          <Pressable
            style={{ width: '100%', height: '100%' }}
            onPress={() => {
              setManualDate('');
              setShowDatePicker(false);
            }}
          ></Pressable>

          <Animated.View
            entering={SlideInDown}
            exiting={SlideOutDown}
            style={{ ...gridArea(844, 9, [350, 0, 844, 9]), zIndex: 1000, ...styles.datePicker, height: deviceHeight }}
          >
            <CalendarPicker
              onDateChange={setDate}
              textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
              selectedDayStyle={{ backgroundColor: '#98c93c' }}
              selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}
              monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
              yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
              todayBackgroundColor='#1e1e1e'
              todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
            />
            {/* <Button title="Cancel"  onPress={() => {setManualDate(""); setShowDatePicker(false)}}/>
            <Button title="Confirm" onPress={() => confirmManulaDate()} /> */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 16,
                zIndex: 40,
                marginTop: 28,
              }}
            >
              <TouchableOpacity
                style={{
                  ...styles.grayButton,
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  setManualDate('');
                  setShowDatePicker(false);
                }}
              >
                <Text style={{ ...styles.buttonText }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  ...styles.grayButton,
                  backgroundColor: '#98c93c',
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => confirmManulaDate()}
              >
                <Text style={{ ...styles.buttonText, color: '#f1f1f1' }}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>
      : null}
    </View>
  );

  const turnPage = (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.7)' }}>
      <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
        <View style={{ backgroundColor: '#1e1e1e', borderRadius: 7, paddingVertical: 16, paddingHorizontal: 24 }}>
          <Text style={{ fontSize: 13, color: '#f1f1f1', fontFamily: 'Poppins-Medium' }}>
            Please turn your phone to landscape mode.
          </Text>
        </View>
      </View>
    </View>
  );

  const renderPage = () => {
    switch (uploadState) {
      case 'auto':
        return autoPage;
      case 'manual':
        return manualPage;
      case 'camera':
        switch (cameraState) {
          case 'ar':
            return orientation !== 'landscape' ?
                <ARCamera setCameraState={setCameraState} setUploadState={setUploadState} />
              : null;
          case 'pam':
            return (
              <GuidedCamera
                setStartCamera={setStartCamera}
                startCamera={startCamera}
                progress={progress}
                nextUploadState={nextUploadState}
                clearPhotos={clearPhotos}
                changing={changing}
                setChanging={setChanging}
                setNextUploadState={setNextUploadState}
                setUploadState={setUploadState}
                setCameraState={setCameraState}
                upload={handleManualUpload}
                capturedImage={files}
                setCapturedImage={setFiles}
                parse={parseManualPic}
                location={location}
                dir={getDeviceDirection()}
                orientation={getDeviceDirection(true)}
              />
            );
        }
    }
  };

  return (
    <>
      {uploadState !== 'camera' ?
        <>
          {uploadProjectID.length ?
            <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
              <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                {/* <View> */}
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 75,
                    paddingBottom: 20,
                    borderColor: '#rgba(204,204,204,0.6)',
                    borderBottomWidth: 1,
                    alignItems: 'center',
                  }}
                >
                  <TouchableOpacity
                    style={{ width: 30 }}
                    onPress={() => {
                      const station = stationData.filter((station) => station.stationID === uploadProjectID)[0];
                      if (!Object.keys(station.stationData).length && openingShowed) {
                        setOmnibarSelectionState('open');
                        setShowMainNav(false);
                      } else {
                        if (files.length) {
                          setChanging(true);
                          setNextUploadState("projects")
                        } else {
                          setUploadState('');
                          clearPhotos();
                          setUploadProjectID('');
                          setShowMainNav(true);
                        }
                      }
                    }}
                  >
                    <EcoBackArrow />
                  </TouchableOpacity>
                  <Text
                    numberOfLines={1}
                    style={{ fontSize: 18, color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', maxWidth: 331 }}
                  >
                    {stationData.length && stationData.filter((station) => station.stationID === uploadProjectID)[0].stationName}
                  </Text>
                </View>
                <View
                  onTouchStart={(e) => setInitialSlideTouch(e.nativeEvent.locationX)}
                  onTouchMove={(e) => setSlideTouch(e.nativeEvent.locationX)}
                  onTouchEnd={(e) => {
                    handleSlideEnd(e);
                  }}
                  style={{
                    height: 100,
                    width: deviceWidth * 0.92,
                    position: 'absolute',
                    zIndex: 100000,
                    top: 110,
                    left: 0,
                  }}
                ></View>
                <View
                  style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 24, position: 'relative' }}
                >
                  <Animated.View
                    style={[
                      sliderOptions.auto && {
                        height: sliderOptions.auto.height,
                        width: 100,
                        position: 'absolute',
                        top: 0,
                        borderBottomWidth: 1.75,
                        borderBottomColor: '#ededed',
                        paddingBottom: 4,
                      },
                      animatedSliderStyles,
                    ]}
                  ></Animated.View>
                  <TouchableOpacity
                    onLayout={(e) => {
                      findSliderOptionLayout(e.nativeEvent.layout, 'camera');
                    }}
                    onPress={() => {
                      setNextUploadState('camera');
                      if (uploadState !== 'camera' && files.length) {
                        setChanging(true);
                      } else if (!files.length && uploadState !== 'camera') {
                        setUploadState('camera');
                      }
                      stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates.length ?
                        setCameraState('ar')
                      : setCameraState('pam');
                    }}
                  >
                    <Text style={uploadState === 'camera' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                      Camera
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onLayout={(e) => {
                      findSliderOptionLayout(e.nativeEvent.layout, 'auto');
                    }}
                    onPress={() => {
                      setNextUploadState('auto');
                      if (uploadState !== 'auto' && files.length) {
                        setChanging(true);
                      } else if (!files.length && uploadState !== 'auto') {
                        setUploadState('auto');
                      }
                    }}
                  >
                    <Text style={uploadState === 'auto' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                      Auto
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onLayout={(e) => {
                      findSliderOptionLayout(e.nativeEvent.layout, 'manual');
                    }}
                    onPress={() => {
                      setNextUploadState('manual');
                      if (uploadState !== 'manual' && files.length) {
                        setChanging(true);
                      } else if (!files.length && uploadState !== 'manual') {
                        setUploadState('manual');
                      }
                    }}
                  >
                    <Text style={uploadState === 'manual' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                      Manual
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              {changing && (
                <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 99999999 }}>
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
                      <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Restart</Text>
                      <Text style={{ fontSize: 13, fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: 16 }}>
                        Are you sure you want to restart? This action is irreversible and will clear all of your
                        currently uploaded photos and restart your progress.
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
                            setChanging(false);
                            setNextUploadState('');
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
                            clearPhotos();
                            nextUploadState === "projects" ? setUploadProjectID("") : setUploadState(nextUploadState)
                            setChanging(false);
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
                          <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Restart</Text>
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
              {clearing ?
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
                      <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Clear All</Text>
                      <Text style={{ fontSize: 13, fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: 16 }}>
                        Are you sure you want to clear all your photos? This action is irreversible and will permanently
                        clear all of your currently uploaded photos.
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
                            setClearing(false);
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
                            clearPhotos();
                            setClearing(false);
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
                          <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Clear All</Text>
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
              : <>{changing ? null : renderPage()}</>}

              {/* {renderPage()} */}
            </View>
          : <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
              <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 68 }}>
                  <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                    <EcoLeave />
                  </TouchableOpacity>
                  <Text style={styles.headerText}>Upload</Text>
                </View>
                <View style={styles.subHeaderContainer}>
                  <Text style={{ ...styles.subHeaderText, paddingLeft: 39 }}>
                    Select a <Text style={{ fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>photo station</Text> to
                    upload photos to.
                  </Text>
                </View>
                <View style={{ marginBottom: 28 }}>
                  <View style={{ ...styles.line }}></View>
                </View>
                {projects.find(i => i.projectID === projectID).users.find(user => user.email === userEmail).create && <View style={{ marginBottom: 28 }}>
                  <TouchableOpacity onPress={() => setCreatingStation(true)}>
                    <Text style={{ color: '#93DDFF', fontWeight: 'bold', fontSize: 15 }}>New Photo Station +</Text>
                  </TouchableOpacity>
                </View>}
                <View style={{ height: 505 }}>
                  <ScrollView>
                    {stationData.filter(i => !i.archived || i.archived === undefined).map((station, idx) => {
                      // return <View style={{height: 51, backgroundColor: '#5A5A5A', borderRadius: 9, marginBottom: 16}}>
                      //   <Button key={idx} onPress={() => setUploadProjectID(station.stationID)} title={station.stationName} />
                      // </View>
                      return (
                        <TouchableOpacity
                          key={idx}
                          onPress={() => {
                            setUploadProjectID(station.stationID);
                            setUploadState('auto');
                            setShowMainNav(false);
                          }}
                        >
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              height: 51,
                              backgroundColor: 'rgba(90,90,90,0.4)',
                              borderRadius: 9,
                              marginBottom: 16,
                            }}
                          >
                            {/* <Button key={idx} onPress={() => setUploadProjectID(station.stationID)} title={station.stationName} /> */}
                            <Text
                              numberOfLines={1}
                              style={{
                                fontFamily: 'Poppins-SemiBold',
                                color: '#F1F1F1',
                                fontSize: 15,
                                marginLeft: 16,
                                maxWidth: '80%',
                              }}
                            >
                              {station.stationName}
                            </Text>
                            <View style={{ marginRight: 18 }}>
                              <EcoForwardArrow />
                            </View>
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>
              </View>
            </View>
          }
        </>
      : <>{renderPage()}</>}
      {creatingStation ?
        <>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 101, }}
        >
          <SlideUp toggler={setCreatingStation} padding={true}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 28 }}>
                <TouchableOpacity onPress={() => setCreatingStation(false)}>
                  <EcoBackArrow />
                </TouchableOpacity>
                <View style={{ marginLeft: 20 }}>
                  <Text style={{ ...styles.header }}>New Photo Station</Text>
                </View>
              </View>
              <View style={{}}>
                <View style={{ marginTop: 36 }}>
                  {/* <span className='col-item-aaName'>AA1</span> */}
                  <Text style={{ ...styles.directionText, marginBottom: 12 }}>Photo Station Name*</Text>
                  <TextInput
                    placeholder={`Photo Station Name`}
                    multiline={true}
                    value={newStationName}
                    onChangeText={setNewStationName}
                    style={{ ...styles.inputBox, ...styles.inputText }}
                    placeholderTextColor={styles.placeholderInputText.color}
                    placeholderStyle={styles.placeholderInputText.fontFamily}
                  />
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 52, marginBottom: 48 }}>
                  <TouchableOpacity
                    style={{ ...styles.backButton, width: deviceWidth / 2 - 24 }}
                    onPress={() => {
                      setCreatingStation(false);
                      setNewStationName('');
                    }}
                  >
                    <Text style={{ ...styles.buttonText }}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      handleCreateStation();
                    }}
                    disabled={!newStationName.length}
                    style={{ ...styles.createButton, width: deviceWidth / 2 - 24, backgroundColor: !newStationName.length ? '#3f3f3f' : '#76b1cc' }}
                  >
                    <Text style={{ ...styles.buttonText, color: !newStationName.length ? '#727272' : '#F1F1F1' }}>Create</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </SlideUp>
          </KeyboardAvoidingView>
        </>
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

  datePicker: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#1e1e1e',
    paddingVertical: 28,
  },

  subHeaderContainer: {
    paddingTop: 12,
    paddingBottom: 20,
  },

  uploadChoiceUnselect: {
    color: '#cccccc',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    paddingHorizontal: 8,
  },

  uploadChoiceSelect: {
    color: '#f1f1f1',
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    paddingHorizontal: 8,
  },

  uploadChoiceLine: {
    borderBottomWidth: 1.75,
    borderBottomColor: '#ededed',
    paddingBottom: 4,
  },

  grayButton: {
    backgroundColor: '#5e5e5e',
    borderRadius: 99,
    height: 48,
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#f1f1f1',
  },

  line: {
    borderColor: '#rgba(204,204,204,0.6)',
    borderWidth: 1,
  },

  subHeaderText: {
    color: '#cccccc',
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
  },
  selectImagesBtn: {
    height: 60,
    width: 60,
    aspectRatio: 1,
    backgroundColor: '#76B1CC',
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyDateText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Italic',
    fontSize: 15,
  },

  manualPhotoSelect: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 9,
    borderColor: 'rgba(204,204,204,0.55)',
    borderWidth: 1,
  },

  directionText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#ededed',
  },

  header: {
    color: '#f1f1f1',
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
  },
  backButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 9999,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  createButton: {
    backgroundColor: '#76b1cc',
    borderRadius: 9999,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  slideUp: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    zIndex: 100,
  },
  inputBox: {
    borderColor: 'rgba(204, 204, 204, 0.6)',
    borderRadius: 9,
    backgroundColor: '#2a2a2a',
    paddingBottom: 15,
    paddingTop: 15,
    paddingLeft: 24,
    borderWidth: 1,
  },
  placeholderInputText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
  },
});

export default Upload;
