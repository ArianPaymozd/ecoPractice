import { useEffect, useRef, useState } from "react";
import { useUniversalState } from "../../Context";
import { useGlobalState } from "../Context";
import {
  Alert, PermissionsAndroid, Platform, StyleSheet,
} from 'react-native';
import { point } from '@turf/helpers';
import bearing from '@turf/bearing';
import distance from '@turf/distance';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DeviceMotion } from 'expo-sensors';
import * as Location from 'expo-location';
import  {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {Camera} from 'expo-camera';
import Config from '../../Config';
import * as MediaLibrary from 'expo-media-library';
import { useDispatch } from "react-redux";
import { displayBufferProgress, editBufferProgress, hideBufferProgress, replacePopupMsg, startBuffering, stopBuffering, triggerPopupMsgClear } from "../../slices/globalValuesSlice";
import { replaceImages, replaceStationData, replaceProjectName, replaceProjects, replaceFiltered, replaceProjectID, } from "../../slices/globalDataSlice";
import { uploadPhotoSetController } from "../LocalData/controllers/imageController";
import { addNewStationController, assignUnsortedStationController, deleteStationController, markManualStationController, relocateStationController, renameStationController } from "../LocalData/controllers/stationController";
import Marker, { ImageFormat, Position, TextBackgroundType } from "react-native-image-marker"


const REACT_APP_ECOSNAP_PROXY = `${Config.ECOSNAP_SERVER}/api`;


const useUploadHelpers = () => {

// CONTEXT VALUES
  const {
    setOmnibarSelectionState,
    getStations,
    setUploadState,
    uploadState,
    uploadProjectID,
    setUploadProjectID,
    setShowMainNav,
    openingShowed,
    setDate1,
    setDate2,
  } = useGlobalState();

  const {
    images,
    stationData,
    projectName,
    projectID,
    firstName,
    lastName,
    projects,
    isConnected,
    getResponsiveHeight,
    getResponsiveWidth,
    bufferProgress,
    stationID,
    orgCode,
    updateStations,

  } = useUniversalState();

  const dispatch = useDispatch();


// STATE VALUES
  const [showUploadOptions, setShowUploadOptions] = useState(false);
  const [selectedStation, setSelectedStation] = useState({});
  const [selectedStationImages, setSelectedStationImages] = useState([]);
  const [deviceOrientation, setDeviceOrientation] = useState(null);
  const [deviceBearing, setDeviceBearing] = useState(0);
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
  const [dir, setDir] = useState('');
  const [subscription, setSubscription] = useState(null);
  const [files, setFiles] = useState([]);
  const [manualStationObj, setManualStationObj] = useState([]);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
  const [uploadNumber, setUploadNumber] = useState(8);
  const [singlePhotoDir, setSinglePhotoDir] = useState("N");
  const [showDirPicker, setShowDirPicker] = useState(false);
  const [showNameOneOff, setShowNameOneOff] = useState(false);
  const [showMissingInfoPopup, setShowMissingInfoPopup] = useState(false);
  const [showMissingDirectionPopup, setShowMissingDirectionPopup] = useState(false);
  const [showNamingUnsorted, setShowNamingUnsorted] = useState(false);
  const [showProjectPicker, setShowProjectPicker] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const [showUnsortedWarning, setShowUnsortedWarning] = useState(false);
  const [unsortedName, setUnsortedName] = useState('');
  const [location, setLocation] = useState({
    longitude: 0,
    latitude: 0,
    altitude: 0,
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
  const [manualImageObj, setManualImageObj] = useState({
    lat: 0,
    lng: 0
  });
  const [allProjectNames, setAllProjectNames] = useState([
    {label: '(Optional) Select Project Location', value: ''},
    ...projects.map(project => ({label: project.projectName, value: project.projectName})), 
  ]);




// REFS
  const camera = useRef(null);
  const deviceOrientationRef = useRef(null);
  const deviceBearingRef = useRef(null);
  const stationObjectRef = useRef([]);
  const imageObjectRef = useRef({
    lat: 0,
    lng: 0
  });

  deviceOrientationRef.current = deviceOrientation;
  deviceBearingRef.current = deviceBearing;




// CONSTANTS
  const uploadNumberInfo = {
    8: [
      { label: 'North', value: 'N' },
      { label: 'Northeast', value: 'NE' },
      { label: 'East', value: 'E' },
      { label: 'Southeast', value: 'SE' },
      { label: 'South', value: 'S' },
      { label: 'Southwest', value: 'SW' },
      { label: 'West', value: 'W' },
      { label: 'Northwest', value: 'NW' },
    ],
    4: [
      { label: 'North', value: 'N' },
      { label: 'East', value: 'E' },
      { label: 'South', value: 'S' },
      { label: 'West', value: 'W' },
    ],  
  }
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
  
  const alignmentMap = {
    8: {
      0: { name: 'North', value: 'N', bearing: 0 },
      1: { name: 'North East', value: 'NE', bearing: 45 },
      2: { name: 'East', value: 'E', bearing: 90 },
      3: { name: 'South East', value: 'SE', bearing: 135 },
      4: { name: 'South', value: 'S', bearing: 180 },
      5: { name: 'South West', value: 'SW', bearing: 225 },
      6: { name: 'West', value: 'W', bearing: 270 },
      7: { name: 'North West', value: 'NW', bearing: 315 },
    },
    4: {
      0: { name: 'North', value: 'N', bearing: 0 },
      1: { name: 'East', value: 'E', bearing: 90 },
      2: { name: 'South', value: 'S', bearing: 180 },
      3: { name: 'West', value: 'W', bearing: 270 },
    },
  }
  



// ANIMATIONs
  const sliderX = useSharedValue(0);
  const sliderWidth = useSharedValue(0);
  const animatedSliderStyles = useAnimatedStyle(() => ({
    left: withSpring(sliderX.value, { mass: 4, damping: 1000, stiffness: 2000 }),
    width: withSpring(sliderWidth.value, { mass: 4, damping: 1000, stiffness: 2000 }),
  }));

  const findSliderOptionLayout = (layout, option) => {
    const { x, y, width, height } = layout;
    setSliderOptions((prev) => ({
      ...prev,
      [option]: { x, y, width, height, middle: x + width / 2 },
    }));
    if (option === uploadState) {
      sliderWidth.value = width;
      sliderX.value = x;
    }
  };




// useEffects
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

  useEffect(() => {
    setDir(singlePhotoDir)
  }, [singlePhotoDir]);


  useEffect(() => {
    if (initialSlideTouch !== null && slideTouch !== null) {
      if (Math.abs(initialSlideTouch - slideTouch) > 0) {
        sliderX.value = slideTouch - sliderWidth.value / 2;
      }
    } 
  }, [slideTouch, uploadState]);

  useEffect(() => {
    if (uploadProjectID === '') {
      setShowMainNav(true);
    } else {
      const station = stationData.find((station) => station.stationID === uploadProjectID);
      const stationImages = images.filter((image) => image.stationID === uploadProjectID);
      if (station?.manual === true) {
        setUploadState('manual');
      }
      setSelectedStation(station);
      setSelectedStationImages(stationImages);
      setShowMainNav(false);
    }
  }, [uploadProjectID]);

  useEffect(() => {
    if (uploadProjectID === '') return
    const station = stationData.find((station) => station.stationID === uploadProjectID);
    const stationImages = images.filter((image) => image.stationID === uploadProjectID);
    setSelectedStation(station);
    setSelectedStationImages(stationImages);
    if (station?.manual === true) {
      setUploadState('manual');
    } else {
      setUploadState('camera');
      const station = stationData.find((station) => station.stationID === uploadProjectID);
      setCameraState(
        station.stationLat + station.stationLng !== 0 ? 'ar' : 'pam'
      );
      setShowMainNav(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (!openingShowed) setShowMainNav(true);
    };
  }, []);

  useEffect(() => {
    setClearing(false);
    setChanging(false);
  }, [uploadState, uploadProjectID]);

  const _unsubscribe = () => {
    subscription && subscription.remove();
    setSubscription(null);
  };

  useEffect(() => {
    DeviceMotion.setUpdateInterval(200)
    let deviceMotionSubscription
    if (Platform.OS === 'ios') {
      _subscribe();

    } else {
      deviceMotionSubscription = DeviceMotion.addListener(({ rotation }) => {
        // Extract rotation data
        const { alpha } = rotation ? rotation : { alpha: 0 };

        // Calculate heading
        let calculatedHeading = 360 - (alpha * 180 / Math.PI);
        if (calculatedHeading < 0) {
          calculatedHeading += 360;
        }
        if (calculatedHeading > 360) {
          calculatedHeading -= 360;
        }

        if (Math.abs(calculatedHeading - deviceBearingRef.current) > 1) {
          setDeviceBearing(calculatedHeading);
          setDir(getDroneDirection(calculatedHeading));
        }
      });
    }

    return () => {
      if (Platform.OS === 'ios') {
        _unsubscribe()
      } else {
        deviceMotionSubscription && deviceMotionSubscription.remove();
        
      }
    };
  }, []);


  const __startCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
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

  const getLocation = async () => {
    await Location.requestForegroundPermissionsAsync();
    if (Platform.OS === 'ios') {
      Location.watchHeadingAsync((value) => {
        const offset = Platform.OS === 'ios' ? 1 : 5;
        if (Math.abs(value.magHeading - deviceBearingRef.current) > offset) {
          setDeviceBearing(value.magHeading);
          setDir(getDroneDirection(value.magHeading));
        }
      });
    }
    Location.watchPositionAsync({ accuracy: 6, distanceInterval: 0 }, (value) => {
      if (
        Math.abs(value.coords.latitude - location.latitude) > 1 ||
        Math.abs(value.coords.longitude - location.longitude) > 1 ||
        Math.abs(value.coords.altitude - location.altitude) > 1
      )
        setLocation(value.coords);
    });
  };


  useEffect(() => {
    const values = [creatingStation, (uploadProjectID.length > 0), showUploadOptions];
    if (values.includes(true)) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [creatingStation, uploadProjectID, showUploadOptions]);




// FUNCTIONS
  const getDeviceDirection = (returnBearing = false) => {
    let bearing = deviceBearingRef.current;
    if (bearing > 360 && Platform.OS === "ios") bearing = bearing - 360;
    if (bearing < 0 && Platform.OS === "ios") bearing = bearing + 360;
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

  const getDroneDirection = (getBearing) => {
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
            setShowMissingInfoPopup(true);
          },
        },
      ],
      { cancelable: false }
    );
  });

  const AsyncWrongDirectionAlert = async () =>
  new Promise((resolve) => {
    Alert.alert(
      'This image is at an incorrect bearing for the station',
      'would you like to continue anyway?',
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
            resolve(false);
          },
        },
      ],
      { cancelable: false }
    );
  });


  const AsyncPhotoLengthAlert = async () =>
  new Promise((resolve) => {
    Alert.alert(
      `Please select ${selectedStation.numDirections} photos`,
      '',
      [
        {
          text: 'Ok',
          onPress: () => {
            resolve(true);
          },
        }
      ],
      { cancelable: false }
    );
  });

  const findDirection = async (file, stationObject, imgObj, isDrone = true) => {
    try {
      const coordinates = file.exif;
      const longRef = coordinates.GPSLongitudeRef === 'W' ? -1 : 1;
      const latRef = coordinates.GPSLatitudeRef === 'S' ? -1 : 1;
      const imgLat = coordinates.GPSLatitude * latRef
      const imgLng = coordinates.GPSLongitude * longRef
      const createdPointFromFirstFileCoordinates = point([
        imgLng,
        imgLat,
      ]);
      const centroidFeature = {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [imgObj.lng, imgObj.lat],
        },
      }

      const getBearing = bearing(createdPointFromFirstFileCoordinates, centroidFeature);

      const getDistance = distance(createdPointFromFirstFileCoordinates, centroidFeature);

      const getCreatedTime = () => {
        const dateA = coordinates.DateTimeOriginal;
        const year = dateA.substring(0, 4);
        const month = dateA.substring(5, 7);
        const day = dateA.substring(8, 10);

        return `${year}-${month}-${day}`;
      };
      const dir = isDrone ? getDroneDirection(Number(getBearing)) : getPhoneDirection(coordinates.GPSImgDirection);
      const date = new Date(`${getCreatedTime()} ${coordinates.DateTimeOriginal.split(" ")[1]}`).getTime() / 1000;
      const tempObject = {
        projectID: projectID,
        stationID: uploadProjectID,
        stationName: selectedStation.stationName,
        projectName: selectedStation.projectName,
        timeStamp: date,
        dir: dir,
        imgLink: file,
        archived: false,
        bearingAngle: isDrone ? Number(getBearing) : coordinates.GPSImgDirection,
        caption: '',
        imgLat: imgLat,
        imgLng: imgLng,
      };
      if (isDrone) {
        tempObject.distance = getDistance;
      }

      setProgress((prev) => ({
        ...prev,
        [dir]: {
          ...prev[dir],
          image: file.uri,
        },
      }));

      stationObject.push(tempObject);
      return tempObject
    } catch (error) {}
  };

  const parseImage = async (file, imagesObject) => {
    try {
      const longRef = file.exif.GPSLongitudeRef === 'W' ? -1 : 1;
      const latRef = file.exif.GPSLatitudeRef === 'S' ? -1 : 1;
      imagesObject.lng += (file.exif.GPSLongitude * longRef) / selectedStation.numDirections;
      imagesObject.lat += (file.exif.GPSLatitude * latRef) / selectedStation.numDirections;
    } catch (err) {
      console.log(err);
    }
  };

  const parseManualPic = async (direction, assisted = false, photo = null, passedDate = manualDate, add = true,) => {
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
    const coordinates = file.exif;
    let longRef = 1;
    let latRef = 1;
    let imgLat = 0
    let imgLng = 0
    if (coordinates && coordinates !== undefined) {
      longRef = coordinates.GPSLongitudeRef === 'W' ? -1 : 1;
      latRef = coordinates.GPSLatitudeRef === 'S' ? -1 : 1;
      imgLat = coordinates.GPSLatitude * latRef
      imgLng = coordinates.GPSLongitude * longRef

    }
    const newFiles = files.filter((file) => file.dir !== direction);
    setFiles(add ? [...newFiles, { dir: direction, file: file }] : [{ dir: direction, file: file }]);
    const imageObject = add ? manualImageObj : {
      lat: 0,
      lng: 0
    };
    const stationObject = add ? manualStationObj : [];
    try {
      await parseImage(file, imageObject);
    } catch (error) {
      console.log(error);
      return;
    }

    if (add) {
      setProgress((prev) => ({
        ...prev,
        [direction]: {
          ...prev[direction],
          image: file.uri,
        },
      }));
    } else {
      const progress = {
        N: { progress: 0, image: '' },
        NE: { progress: 0, image: '' },
        E: { progress: 0, image: '' },
        SE: { progress: 0, image: '' },
        S: { progress: 0, image: '' },
        SW: { progress: 0, image: '' },
        W: { progress: 0, image: '' },
        NW: { progress: 0, image: ''}
      }
      progress[direction].image = file.uri;
    }

    // const date =
    //   uploadState !== 'camera' && passedDate.length > 0 ?
    //     new Date(JSON.stringify(passedDate).substring(1, 11)).getTime() / 1000
    //   : Date.now() / 1000;
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const date =
    uploadState !== 'camera' && passedDate.length > 0
      ? new Date(`${JSON.stringify(passedDate).substring(1, 11)} ${hours}:${minutes}:${seconds}`).getTime() / 1000
      : Date.now() / 1000;

    const tempObject = {
      projectID: projectID,
      stationID: uploadProjectID,
      stationName: selectedStation.stationName,
      projectName: selectedStation.projectName,
      timeStamp: date,
      date: date,
      dir: direction,
      imageLink: file,
      archived: false,
      caption: '',
    };
    if (imgLat !== 0 && imgLng !== 0) {
      tempObject.imgLat = imgLat;
      tempObject.imgLng = imgLng;
    }
    if (uploadState === "camera") {
      tempObject.bearingAngle = getDeviceDirection(true);
    }
    stationObject.push(tempObject);
    setManualImageObj(imageObject);
    setManualStationObj(stationObject);
  };

  const setDate = (date) => {
    setManualDate(JSON.stringify(date).substring(1, 11));
  };

  const confirmManualDate = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const stnObj = manualStationObj;
    if (stnObj.length) {
      for (const img of stnObj) {
        if (!progress[img.dir].image.length) continue;
        const date = new Date(`${JSON.stringify(manualDate).substring(1, 11)} ${hours}:${minutes}:${seconds}`).getTime() / 1000;
        img.date = date;
      }
    }
    setManualStationObj(stnObj);
    setShowDatePicker(false);
  };


  const correctOrientation = (difference) => {
    if (difference > 0) {
      return -360 + difference;
    } else {
      return difference;
    }
  };

  const displayText = () => {
    if (files.length >= selectedStation.numDirections) return "You're all set! Select Upload to finish.";
    let singlePhoto = {}
    if (selectedStation.numDirections === 1) {
      if (selectedStationImages.length === 0) {
        return "Snap a photo!";
      }
      let lowestDate = Infinity
      for (const img of selectedStationImages) {
        const dateNum = parseInt(img.date.split("-").join(""))
        if (dateNum < lowestDate) {
          lowestDate = dateNum
          found = img
        }
      }
      singlePhoto = found
    }
    const info = selectedStation.numDirections > 1 ? alignmentMap[selectedStation.numDirections][files.length] : {bearing: singlePhoto.bearingAngle, name: `${Math.round(singlePhoto.bearingAngle)}˚`};
    const turnDirection = Math.abs(correctOrientation(Math.round(info.bearing - getDeviceDirection(true)))) > 180 ? 'right' : 'left';
    const degrees =
      turnDirection === 'left' ?
        Math.abs(Math.round(info.bearing - getDeviceDirection(true)))
      : 360 - Math.abs(correctOrientation(Math.round(info.bearing - getDeviceDirection(true))));
    if (Math.abs(getDeviceDirection(true) - info.bearing) <= 5) return 'Awesome work! Snap a photo!';
    return `Please turn ${degrees} degrees ${turnDirection} to face ${info.name}`;
  };


  const __takePicture = async () => {
    const photo = await camera.current.takePictureAsync({
      exif: true,
      additionalExif: {
        GPSLatitude: location.latitude,
        GPSLongitude: location.longitude,
        GPSAltitude: location.altitude,
        GPSImgDirection: getDeviceDirection(true),
      },
    });
    console.log(location.longitude, location.latitude);
    if (selectedStation.numDirections === 1) {
        await parseManualPic(getPhoneDirection(getDeviceDirection(true)), true, photo);
      return
    }
    
    await parseManualPic(alignmentMap[selectedStation.numDirections][files.length].value, true, photo);
  };




// HANDLERS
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
          selectedStation.stationLat + selectedStation.stationLng !== 0 ?
            setCameraState('ar')
          : setCameraState('pam');
          break;
      }
    }, 250);
    setInitialSlideTouch(null);
    setSlideTouch(null);
  };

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
    stationObjectRef.current = [];
    imageObjectRef.current = {
      lat: 0,
      lng: 0
    }
    setManualStationObj([]);
    setManualImageObj({
      lat: 0,
      lng: 0
    });
  };

  const handleUnsortedName = (name) => {
    setUnsortedName(name);
  }

  const handleAutoSelect = async (files) => {
    await ImagePicker.requestMediaLibraryPermissionsAsync()
    const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
    if (!allowed.granted) return alert('Please allow access to your photos in settings.');
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      exif: true,
      quantity: selectedStation.numDirections,
      allowsMultipleSelection: true,
    });
    if (result.assets.length !== selectedStation.numDirections) {
      await AsyncPhotoLengthAlert();
      return
    }
    if (Platform.OS === 'android') {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_MEDIA_LOCATION,
        {
          title: 'Access to Media Location',
          message:
            'let us access media location',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        {
          title: 'Read Media',
          message:
            'let us read media ',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (permissionResponse.status !== 'granted') {
        await requestPermission();
      }
      for (const asset of result.assets) {
        const imgInfo = await MediaLibrary.getAssetInfoAsync(asset.fileName.split('.')[0]);
        const longRef = imgInfo.location.longitude < 0 ? "W" : "E";
        const latRef = imgInfo.location.latitude < 0 ? "S" : "N";
        asset.exif.GPSLongitudeRef = longRef;
        asset.exif.GPSLatitudeRef = latRef;
        asset.exif.GPSLongitude = Math.abs(imgInfo.location.longitude);
        asset.exif.GPSLatitude = Math.abs(imgInfo.location.latitude);
      }
    }


    if (selectedStation.numDirections === 1) {
      const dir = selectedStationImages.length ? selectedStationImages[0].dir : 'N';
      const needed = [result.assets[0].exif.DateTimeOriginal, result.assets[0].exif.GPSImgDirection, result.assets[0].exif.GPSLatitude, result.assets[0].exif.GPSLongitude, result.assets[0].exif.GPSLatitudeRef, result.assets[0].exif.GPSLongitudeRef];
      if (needed.includes(undefined) || needed.includes(null)) {
        console.log(needed)
        let date = ""
        if (result.assets[0].exif.DateTimeOriginal && result.assets[0].exif.DateTimeOriginal !== undefined) {
          const dateA = result.assets[0].exif.DateTimeOriginal;
          const year = dateA.substring(0, 4);
          const month = dateA.substring(5, 7);
          const day = dateA.substring(8, 10);
          date = `${year}-${month}-${day}`;
          setManualDate(`${year}-${month}-${day}`);
        }
        setSinglePhotoDir(dir);
        await parseManualPic(dir, true, result.assets[0], date);
        if (selectedStationImages.length === 0 && selectedStation.oneOff !== true) {
          setShowMissingDirectionPopup(true);
        } else {
          setShowMissingInfoPopup(true);
          setUploadState('manual');
        }
        return
      } else {
        let found = {}
        let lowestDate = Infinity
        for (const img of selectedStationImages) {
          const dateNum = parseInt(img.date.split("-").join(""))
          if (dateNum < lowestDate) {
            lowestDate = dateNum
            found = img
          }
        }
        if (found.bearinAngle >= result.assets[0].exif.GPSImgDirection - 8 && found.bearinAngle <= result.assets[0].exif.GPSImgDirection + 8) {
          const answer = selectedStationImages.length > 0 ? await AsyncWrongDirectionAlert() : true;
          if (!answer) return;
        }
      }
    };
    let isDrone = false;
    if (result.canceled) return;
    if (!result.assets[0].exif || !result.assets[0].exif.GPSImgDirection) {
      const answer = await AsyncAlert();
      isDrone = answer;
      if (!isDrone) return;
      
    }
    for (const file of result.assets) {
      await parseImage(file, imageObjectRef.current);
    }
    for (const file of result.assets) {
      await findDirection(file, stationObjectRef.current, imageObjectRef.current, isDrone);
    }
    let lowest = Infinity
    for (const img of stationObjectRef.current) {
      if (img.timeStamp < lowest) {
        lowest = img.timeStamp
      }
    }
    for (const img of stationObjectRef.current) {
      img.date = lowest
    }
    const foundDirs = {}
    for (const img of stationObjectRef.current) {
      foundDirs[img.dir] = true;
    }
    if (selectedStation.numDirections === 8 && Object.keys(foundDirs).length !== 8) {
      clearPhotos();
      setShowMissingInfoPopup(true);
      setUploadState('manual')
      return
    }
    if (selectedStation.numDirections === 4 && (Object.keys(foundDirs).length !== 4 || !foundDirs['N'] || !foundDirs['E'] || !foundDirs['S'] || !foundDirs['W'])) {
      clearPhotos();
      setShowMissingInfoPopup(true);
      setUploadState('manual')
      return
    }
    console.log(stationObjectRef.current)
    setFiles(result.assets);
  };

  const handleImgUpload = async (imgObj, stnObj, mode, relocate) => {
    if (uploadState !== 'auto') {
      let lowest = Infinity
      for (const img of stnObj) {
        if (img.date < lowest) {
          lowest = img.date
        }
      }
      stnObj = stnObj.map((img) => {
        img.date = lowest
        return img
      })
    }
    setUploadState('');
    dispatch(displayBufferProgress());
    dispatch(startBuffering());
    const imageArray = [];
    const stationObject = stnObj;
    const imageObject = imgObj;
    if (!isConnected) {
      dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
      dispatch(triggerPopupMsgClear());
      const action = {
        action: "photo-set-upload",
        progress: progress,
        imageObject: imgObj,
        stationObject: stnObj,
        stationID: uploadProjectID,
        timestamp: Date.now(),
        relocate: relocate,
      };
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      for (const img of stationObject) {
        const imageLink = progress[img.dir].image;
        img.image = imageLink;
        imageArray.push(img);
        dispatch(editBufferProgress(bufferProgress + .125))
      }
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData')) || {};
      let curImages = curData.assets[projectID].images || images;
      const curStations = curData.assets[projectID].stations || stationData;
      const curStation = curStations.find((station) => station.stationID === uploadProjectID);
      curImages = [...curImages, ...imageArray];
      if (relocate) curStation.stationLat = imageObject.lat;
      if (relocate) curStation.stationLng = imageObject.lng;
      const newStations = curStations.filter((station) => station.stationID !== uploadProjectID);
      newStations.push(curStation);
      curData.assets[projectID].stations = newStations;
      curData.assets[projectID].images = curImages;
      dispatch(replaceStationData(newStations));
      dispatch(replaceImages(curImages));
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      setNewStationName('');
      dispatch(stopBuffering());
      dispatch(hideBufferProgress());
      dispatch(editBufferProgress(0));
      setShowMainNav(true);
      setOmnibarSelectionState('gallery');
      return;
    }
    for (const img of stnObj) {
      let formData = new FormData();
      const options = {
        // background image
        backgroundImage: {
          src: progress[img.dir].image,
          scale: 1,
        },
        watermarkTexts: [{
          text: 'text marker \n multiline text',
          position: {
            position: Position.topLeft,
          },
          style: {
            color: '#ff00ff',
            fontSize: 30,
            fontName: 'Arial',
            shadowStyle: {
              dx: 10,
              dy: 10,
              radius: 10,
              color: '#008F6D',
            },
          },
        }],
        scale: 1,
        quality: 100,
        filename: 'test',
        saveFormat: ImageFormat.png,
      };
      const newUri = await Marker.markText(options);
      console.log("MARKED", newUri)
      let localUri = progress[img.dir].image;
      let filename = localUri.split('/').pop();

      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : 'image';

      // formData.append('image', { uri: localUri, name: filename, type });
      // formData.append(
      //   'data',
      //   JSON.stringify({
      //     stationID: uploadProjectID,
      //     projectID: projectID,
      //     stationObject: stationObject,
      //     dir: img.dir,
      //   })
      // );
      // const imageLinkData = await fetch(`${REACT_APP_ECOSNAP_PROXY}/image/aws-upload`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //   },
      //   body: formData,
      // });
      // const imageLink = await imageLinkData.json();
      img.imageLink = localUri;
      img.projectName = selectedStation.projectName;
      img.stationName = selectedStation.stationName;
      img.stationID = uploadProjectID;
      dispatch(editBufferProgress(bufferProgress + (1 / selectedStation.numDirections)))
    }
    // await fetch(`${REACT_APP_ECOSNAP_PROXY}/image/upload`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: uploadProjectID,
    //     images: stationObject,
    //   }),
    // });
    await uploadPhotoSetController({
      images: stationObject,
    })
    if (relocate) {
      // await fetch(`${REACT_APP_ECOSNAP_PROXY}/station/relocate`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //   },
      //   body: JSON.stringify({
      //     lat: mode === "camera" ? location.latitude : imageObject.lat,
      //     lng: mode === "camera" ? location.longitude : imageObject.lng,
      //     stationID: uploadProjectID,
      //   }),
      // });
      await relocateStationController({
        lat: mode === "camera" ? location.latitude : imageObject.lat,
        lng: mode === "camera" ? location.longitude : imageObject.lng,
        stationID: uploadProjectID,
      })
    }
    if (uploadState === "manual" && selectedStationImages.length === 0) {
      // await fetch(`${REACT_APP_ECOSNAP_PROXY}/station/mark-manual`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //   },
      //   body: JSON.stringify({
      //     stationID: uploadProjectID,
      //   }),
      // });
      await markManualStationController({
        stationID: uploadProjectID,
      })
    }
    await getStations(uploadProjectID, true);
    setDate1(stationObject[0].date);
    setDate2("")

    const newStationCheck = images.filter((img) => img.stationID === selectedStation.stationID);
    if (selectedStation.projectName === 'Unsorted' && !newStationCheck.length) {
      dispatch(stopBuffering());
      dispatch(displayBufferProgress());
      dispatch(editBufferProgress(0));
      setShowNamingUnsorted(true)
    } else {
      setShowMainNav(true);
      dispatch(stopBuffering());
      dispatch(displayBufferProgress());
      dispatch(editBufferProgress(0));
      setOmnibarSelectionState('gallery');
      dispatch(replacePopupMsg({ message: `Success: Photos uploaded`, success: true }));
      dispatch(triggerPopupMsgClear());
    }

  };
  
  const handleClearPhotoInstance = async() => {
    const filteredPhotos = images.filter(i => manualStationObj.some(j => j.date === i.date && j.dir === i.dir && j.stationID === i.stationID))
    for (const item of filteredPhotos) {
      // await fetch(`${Config.ECOSNAP_SERVER}/api/image/delete`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     ...item, 
      //     deleteAWS: true
      //   }),
      // });
      await deletePhotoController({
        ...item,
        deleteAWS: true
      })
    }

    await updateStations(selectedStation.projectID);
    console.log('filtered', filteredPhotos)
  }

  const handleCreateStation = async () => {
    if (!isConnected) {
      dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
      dispatch(triggerPopupMsgClear());
      const newStation = {
        stationName: newStationName,
        stationID: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
        projectName: projectName,
        name: `${firstName} ${lastName}`,
        projectID: projectID,
        numDirections: uploadNumber,
      };
      const action = {
        action: 'create-station',
        uploadProjectID: projectID,
        station: newStation,
      };
      const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
      actionArray.push(action);
      const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
      curData.stations[projectID] = {
        projObj: [...curData.stations[projectID].projObj, newStation],
        images: [...curData.stations[projectID].images],
      };
      await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
      await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
      await getStations();
    } else {
      // const stationIDData = await fetch(`${REACT_APP_ECOSNAP_PROXY}/station/create`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     stationName: newStationName,
      //     projectName: projectName,
      //     creator: `${firstName} ${lastName}`,
      //     projectID: projectID,
      //     numDirections: uploadNumber,
      //   }),
      // });
      await addNewStationController({
        stationName: newStationName,
        projectName: projectName,
        creator: `${firstName} ${lastName}`,
        projectID: projectID,
        numDirections: uploadNumber,
      })
      dispatch(replacePopupMsg({ message: `Success: ${newStationName} created`, success: true }));
      dispatch(triggerPopupMsgClear());
      
      await getStations();
    }
    setCreatingStation(false);
    setNewStationName('');
  };

  const handleChangeSinglePhotoDir = async (direction) => {
    const file = files[0];
    setSinglePhotoDir(direction);
    setManualStationObj([]);
    setManualImageObj({
      lat: 0,
      lng: 0
    });
    await parseManualPic(direction, true, file, manualDate, false);
  }


  const handleCreateOneOffStation = async () => {
    try {
      if (!isConnected) {
        dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
        dispatch(triggerPopupMsgClear());
        const newStation = {
          stationName: "",
          stationID: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          projectName: projects.filter((project) => project.projectID === selectedProjectID)[0].projectName,
          name: `${firstName} ${lastName}`,
          projectID: projectID,
          numDirections: 1,
          oneOff: true,
        };
        const action = {
          action: 'create-station',
          uploadProjectID: selectedProjectID,
          station: newStation,
        };
        const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
        actionArray.push(action);
        const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
        curData.assets[selectedProjectID] = {
          stations: [...curData.assets[selectedProjectID].stations, newStation],
          images: [...curData.assets[selectedProjectID].images],
        };
        await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
        await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
        await getProjectStations(selectedProjectID);
      } else {
        const id = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
        // await fetch(`${Config.ECOSNAP_SERVER}/api/station/create`, {
        //   method: 'POST',
        //   headers: {
        //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify({
        //     projectName: projects.filter((project) => project.projectID === projectID)[0].projectName,
        //     creator: `${firstName} ${lastName}`,
        //     projectID: projectID,
        //     stationID: id,
        //     numDirections: 1,
        //     oneOff: true,
        //   }),
        // });
        await addNewStationController({
          projectName: projects.filter((project) => project.projectID === projectID)[0].projectName,
          creator: `${firstName} ${lastName}`,
          projectID: projectID,
          stationID: id,
          numDirections: 1,
          oneOff: true,
        })
        const stations = await getStations();
        setSelectedStation(stations.find((station) => station.stationID === id));
        setSelectedStationImages([]);
        setUploadState('auto');
        setUploadProjectID(id);
        setShowUploadOptions(false);
      }
    } catch (error) {
      console.log(error);
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }

  const handleNameOneOff = async () => {
    // await fetch(`${Config.ECOSNAP_SERVER}/api/station/rename`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: selectedStation.stationID,
    //     newName: newStationName,
    //   }),
    // });
    await renameStationController({
      stationID: selectedStation.stationID,
      newName: newStationName,
    })
    setShowNameOneOff(false);
  }

  const handleNameUnsorted = async () => {
    
    // await fetch(`${Config.ECOSNAP_SERVER}/api/station/rename`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: uploadProjectID,
    //     newName: unsortedName,
    //   }),
    // });
    await renameStationController({
      stationID: uploadProjectID,
      newName: unsortedName,
    })

    await updateStations(projectID);

  }

  const handleMoveUnsortedProject = async () => {

    // const projectInfo = projects.find((project) => project.projectName === selectedProject);
    // await fetch(`${Config.ECOSNAP_SERVER}/api/station/assign`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: selectedStation.stationID,
    //     projectID: projectInfo.projectID,
    //     projectName: projectInfo.projectName,
    //   }),
    // });
    await assignUnsortedStationController({
      stationID: selectedStation.stationID,
      projectID: projectInfo.projectID,
      projectName: projectInfo.projectName,
    })
    await updateStations(projectID);

  }

  const handleDeleteOneOff = async () => {
    // await fetch(`${Config.ECOSNAP_SERVER}/api/station/delete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     stationID: selectedStation.stationID,
    //   }),
    // });
    await deleteStationController({
      stationID: selectedStation.stationID,
    })
    await updateStations(selectedStation.projectID);

  }


const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: getResponsiveHeight(20),
    fontFamily: 'Poppins-SemiBold',
  },

  datePicker: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#171717',
    paddingVertical: getResponsiveHeight(28),
  },

  subHeaderContainer: {
    paddingTop: getResponsiveHeight(12),
    paddingBottom: getResponsiveHeight(20),
  },

  uploadChoiceUnselect: {
    color: '#cccccc',
    fontSize: getResponsiveHeight(16),
    fontFamily: 'Poppins-Medium',
    paddingHorizontal: getResponsiveWidth(8),
  },

  uploadChoiceSelect: {
    color: '#f1f1f1',
    fontSize: getResponsiveHeight(16),
    fontFamily: 'Poppins-Bold',
    paddingHorizontal: getResponsiveWidth(8),
  },

  uploadChoiceLine: {
    borderBottomWidth: 1.75,
    borderBottomColor: '#ededed',
    paddingBottom: getResponsiveHeight(4),
  },

  grayButton: {
    backgroundColor: '#5e5e5e',
    borderRadius: 99,
    height: getResponsiveHeight(48),
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(16),
    color: '#f1f1f1',
  },

  line: {
    borderColor: '#rgba(204,204,204,0.6)',
    borderWidth: 1,
  },

  subHeaderText: {
    color: '#cccccc',
    fontSize: getResponsiveHeight(13),
    fontFamily: 'Poppins-Medium',
  },
  selectImagesBtn: {
    height: getResponsiveHeight(60),
    width: getResponsiveWidth(60),
    aspectRatio: 1,
    backgroundColor: '#76B1CC',
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyDateText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Italic',
    fontSize: getResponsiveHeight(15),
  },

  manualPhotoSelect: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#282828',
    paddingVertical: getResponsiveHeight(15),
    paddingHorizontal: getResponsiveWidth(20),
    borderRadius: 9,
    borderColor: 'rgba(204,204,204,0.55)',
    borderWidth: 1,
  },

  directionText: {
    fontFamily: 'Poppins-Medium',
    fontSize: getResponsiveHeight(14),
    color: '#ededed',
  },

  header: {
    color: '#f1f1f1',
    fontSize: getResponsiveHeight(20),
    fontFamily: 'Poppins-SemiBold',
  },
  backButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 9999,
    paddingVertical: getResponsiveHeight(12),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  createButton: {
    backgroundColor: '#76b1cc',
    borderRadius: 9999,
    paddingVertical: getResponsiveHeight(12),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  slideUp: {
    backgroundColor: '#171717',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    zIndex: 100,
  },
  inputBox: {
    borderColor: 'rgba(204, 204, 204, 0.5)',
    borderRadius: 9,
    backgroundColor: '#282828',
    paddingBottom: getResponsiveHeight(15),
    paddingTop: getResponsiveHeight(15),
    paddingLeft: getResponsiveWidth(24),
    borderWidth: 1,
  },
  placeholderInputText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular',
    fontSize: getResponsiveHeight(14),
  },
  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Medium',
    fontSize: getResponsiveHeight(14),
  },
  container: {
    flex: 1,
    backgroundColor: '#171717',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

    return {
      showUploadOptions, setShowUploadOptions,
      selectedStation, setSelectedStation,
      selectedStationImages, setSelectedStationImages,
      clearing, setClearing,
      startCamera, setStartCamera,
      showDatePicker, setShowDatePicker,
      creatingStation, setCreatingStation,
      changing, setChanging,
      manualDate, setManualDate,
      newStationName, setNewStationName,
      dir, setDir,
      progress, setProgress,
      files, setFiles,
      cameraState, setCameraState,
      nextUploadState, setNextUploadState,
      initialSlideTouch, setInitialSlideTouch,
      slideTouch, setSlideTouch,
      sliderOptions, setSliderOptions,
      subscription, setSubscription,
      location, setLocation,
      deviceBearing, setDeviceBearing,
      deviceOrientation, setDeviceOrientation,
      manualStationObj, setManualStationObj,
      manualImageObj, setManualImageObj,
      uploadNumber, setUploadNumber,
      singlePhotoDir, setSinglePhotoDir,
      showDirPicker, setShowDirPicker,
      showNameOneOff, setShowNameOneOff,
      showMissingInfoPopup, setShowMissingInfoPopup,
      showMissingDirectionPopup, setShowMissingDirectionPopup,
      showProjectPicker, setShowProjectPicker,
      selectedProject, setSelectedProject,
      showNamingUnsorted, setShowNamingUnsorted,
      showUnsortedWarning, setShowUnsortedWarning,
      unsortedName, setUnsortedName,
      allProjectNames, setAllProjectNames,



      stationObjectRef,
      imageObjectRef,
      deviceOrientationRef,
      deviceBearingRef,


      dirs,
      uploadNumberInfo,
      alignmentMap,
      camera,


      animatedSliderStyles,
      

      findSliderOptionLayout,
      handleSlideEnd,
      _subscribe,
      getLocation,
      getDeviceDirection,
      clearPhotos,
      getDroneDirection,
      getPhoneDirection,
      AsyncAlert,
      findDirection,
      parseImage,
      handleAutoSelect,
      parseManualPic,
      handleImgUpload,
      setDate,
      confirmManualDate,
      handleCreateStation,
      correctOrientation,
      displayText,
      __takePicture,
      handleChangeSinglePhotoDir,
      handleCreateOneOffStation,
      handleNameOneOff,
      handleDeleteOneOff,
      handleUnsortedName,
      handleNameUnsorted,
      handleMoveUnsortedProject,
      handleClearPhotoInstance,



      styles
    }
}

export default useUploadHelpers;