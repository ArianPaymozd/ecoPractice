import React, { useRef, useState } from 'react';
import CircleButton from 'circle-button';
import MenuButtons from 'menu-buttons';
import TextField from 'text-field';
import back from './assets/back.svg';
import deleteIcon from './assets/deleteIcon.svg';
import calendar from './assets/calendar.svg';
import upload from './assets/upload.svg';
import './sass/styles.js';
import { useSpring, a } from 'react-spring';
import MapComponent from './MapComponent';
import exifr from 'exifr';
import { useGlobalState } from './Context';
import { point } from '@turf/helpers';
import bearing from '@turf/bearing';
import distance from '@turf/distance';
import DateButton from './DateButton';
import AWS from 'aws-sdk';
import Dropdown from './Dropdown';
import exportPDF from './pdfMake';
import MainNav from 'main-nav';
import SecondaryNav from 'secondary-nav';
import { IoMdPhotos } from 'react-icons/io';
import { FaCog, FaFileDownload, FaFileUpload, FaMapMarkedAlt } from 'react-icons/fa';
import { FileUploader } from 'react-drag-drop-files';
import 'react-circular-progressbar/dist/styles.css';
import { CircularProgressbarWithChildren } from 'react-circular-progressbar';
import ImagePreview from './ImagePreview';
import User from './User';
import { About, PrivacyPolicy, TOS } from './TextBlocks';
import Button2 from 'button2';
import ProgressBar from './ProgressBar';
import { useUniversalState } from '../Context';

AWS.config.update({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
});

const myBucket = new AWS.S3({
  params: { Bucket: process.env.REACT_APP_BUCKET },
  region: process.env.REACT_APP_REGION,
});

function Project() {
  const {
    omnibarSelectionState,
    setOmnibarSelectionState,
    projectName,
    images,
    setRelocating,
    map,
    setMap,
    selectedCoord,
    setSelectingCoord,
    setSelectedCoord,
    selectingCoord,
    setFeatureCollection,
    setStationData,
    stationData,
    curStation,
    date1,
    setDate1,
    date2,
    setDate2,
    getStations,
    setCurStation,
  } = useGlobalState();
  const { projectID, stationID, setStationID } = useUniversalState();
  const autoUploadInput = useRef(null);
  const updateImageOne = useRef(null);
  const updateImageTwo = useRef(null);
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
  const S = useRef(null);
  const N = useRef(null);
  const W = useRef(null);
  const E = useRef(null);
  const SW = useRef(null);
  const SE = useRef(null);
  const NW = useRef(null);
  const NE = useRef(null);
  const [caption1, setCaption1] = useState('');
  const [pdfPreview, setPdfPreview] = useState('');
  const [caption2, setCaption2] = useState('');
  const [secondaryNavSelectionState, setSecondaryNavSelectionState] = useState('');
  const [files, setFiles] = useState('');
  const [create, setCreate] = useState(0);
  const [parse, setParse] = useState(true);
  const [showExport, setShowExport] = useState(false);
  const [manualStationObj, setManualStationObj] = useState({});
  const [manualImageObj, setManualImageObj] = useState({
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [0, 0],
    },
  });
  const [newStationName, setNewStationName] = useState('');
  const [newDate, setNewDate] = useState('');
  const [dir, setDir] = useState(0);
  const [stations, setStations] = useState({});
  const [createMode, setCreateMode] = useState(0);
  const [omnibarHoverState, setOmnibarHoverState] = useState(null);
  const [exportMapPogress, setExportMapProgress] = useState(0);
  const [exportImagePogress, setExportImageProgress] = useState(0);
  const [exportProgress, setExportProgress] = useState(0);
  const [exporting, setExporting] = useState(false);
  const mapStyles = useSpring({
    width: `${map ? window.innerWidth * 0.4 : window.innerWidth * 0.25}px`,
  });
  const menuStyles = useSpring({
    width: `${map ? window.innerWidth * 0.4 : window.innerWidth * 0.7}px`,
  });

  const mapStylesM = useSpring({
    width: `${map ? window.innerWidth : 0}px`,
  });
  const menuStylesM = useSpring({
    width: `${map ? 0 : window.innerWidth}px`,
  });

  const createStyles = useSpring({
    height: `${create - 18}px`,
    opacity: create > 0 ? 1 : 0,
  });

  const screenControllStyles = useSpring({
    left: `${map ? window.innerWidth / 16 - 2.3 : 0.7}em`,
    transform: map ? 'rotate(-180deg)' : 'rotate(0deg)',
  });

  const directions = ['N', 'S', 'E', 'W', 'NE', 'NW', 'SE', 'SW'];

  const handleAuto = () => {
    if (window.innerWidth < 1000) {
      setCreate(112);
    } else {
      setCreate(96);
    }
    setCreateMode(0);
  };

  const getDirection = (getBearing) => {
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

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const findDirection = async (file, stationObject, centroidFeature, passedDate = '', passedDir = '') => {
    try {
      //getting the center point of all coordinates
      //getting direction between center and first image
      const coordinates = await exifr.gps(file);
      const createdPointFromFirstFileCoordinates = point([coordinates.longitude, coordinates.latitude]);

      const getBearing = bearing(createdPointFromFirstFileCoordinates, centroidFeature);

      const getDistance = distance(createdPointFromFirstFileCoordinates, centroidFeature);

      const getCreatedTime = async () => {
        const exA = await exifr.parse(file);
        const dateA = new Date(exA.CreateDate);
        const year = dateA.getFullYear();
        const month = dateA.getMonth();
        const day = dateA.getDate();
        return `${year}-${month + 1 < 10 ? 0 : ''}${month + 1}-${day < 10 ? 0 : ''}${day}`;
      };
      const datURL = await toBase64(file);
      const dir = passedDir.length === 0 ? getDirection(Number(getBearing)) : passedDir;
      const date = passedDate.length === 0 ? await getCreatedTime() : passedDate;
      const tempObject = {
        fileData: file,
        createdAt: date,
        bearingAngle: getBearing,
        distance: getDistance,
        bearingDirection: dir,
        coordinates: coordinates,
        caption: '',
      };
      if (!stationObject[date]) {
        stationObject[date] = {};
      }

      if (FileReader && file) {
        var fr = new FileReader();
        fr.onload = function () {
          setProgress((prev) => ({
            ...prev,
            [dir]: {
              ...prev[dir],
              image: fr.result,
            },
          }));
        };
        fr.readAsDataURL(file);
      }

      stationObject[date][dir] = tempObject;
    } catch (error) {
      //check for duplicates in directions inside the results array
      // resultsArray.sort(function (a, b) {
      //   return a.createdAt - b.createdAt;
      // });
      // console.log(resultsArray);
    }
  };

  const parseImage = async (file, imagesObject) => {
    try {
      await exifr.gps(file).then(async (coordinates) => {
        imagesObject.geometry.coordinates[0] += coordinates.longitude;
        imagesObject.geometry.coordinates[1] += coordinates.latitude;
      });
    } catch (err) {
      console.log(err);
      setParse(false);
      setSelectingCoord(true);
    }
  };

  const createPredefinedPathsOnAWs = async (stationID, date) => {
    const bucketName = process.env.REACT_APP_BUCKET;
    createPaths(bucketName, stationID, date, 'N/');
    createPaths(bucketName, stationID, date, 'S/');
    createPaths(bucketName, stationID, date, 'E/');
    createPaths(bucketName, stationID, date, 'W/');
    createPaths(bucketName, stationID, date, 'NE/');
    createPaths(bucketName, stationID, date, 'NW/');
    createPaths(bucketName, stationID, date, 'SE/');
    createPaths(bucketName, stationID, date, 'SW/');
  };

  const createPaths = (bucketName, stationID, date, pathString) => {
    AWS.config.update({ region: process.env.REACT_APP_REGION });
    const path = `${projectID}/${stationID}/${date}/${pathString}`;
    const objectParams = { Bucket: bucketName, Key: path };
    const uploadPromise = new AWS.S3({ apiVersion: '2006-03-01' })
      .putObject(objectParams)
      .on('httpUploadProgress', function (progresss) {})
      .promise();

    uploadPromise.then(function (data) {
      console.log('Successfully created path ' + path);
    });
  };

  const fetchFromAWS = (prefix) => {
    AWS.config.update({ region: process.env.REACT_APP_REGION });
    const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
    let link;
    let bucketParams = {
      Bucket: process.env.REACT_APP_BUCKET,
      Prefix: prefix,
    };

    let p = new Promise(function (resolve, reject) {
      s3.listObjects(bucketParams, function (err, data) {
        if (err) {
          console.log('Error', err);
          return reject(err);
        } else {
          const bucket = process.env.REACT_APP_BUCKET;
          const region = process.env.REACT_APP_REGION;
          const key = data.Contents[0]?.Key.replaceAll(' ', '+');

          link = `https://${bucket}.s3.${region}.amazonaws.com/${key}`;

          resolve(link);
        }
      });
    });
    return p;
  };

  const handleAutoSelect = async (files) => {
    setFiles(files);

    for (const file of files) {
      await parseImage(file, imageObjectRef.current);
    }
    imageObjectRef.current.geometry.coordinates[0] /= 8;
    imageObjectRef.current.geometry.coordinates[1] /= 8;
    for (const file of files) {
      await findDirection(file, stationObjectRef.current, imageObjectRef.current);
    }
  };
  const handleImages = async (e) => {
    if (files.length <= 0 || files === undefined) return;
    const imageArray = [];
    const bucketName = process.env.REACT_APP_BUCKET;
    const newStationID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const imageObject = imageObjectRef.current;
    const stationObject = stationObjectRef.current;
    if (stationID.length === 0) {
      let stationNum = 0;
      for (const station of stationData) {
        if (station.stationNumber && station.stationNumber > stationNum) stationNum = station.stationNumber;
      }
      const newProjectID = {
        projectID: projectID,
        stationName: newStationName,
        coordinates: imageObject.geometry.coordinates,
        stationID: newStationID,
        projectName: projectName,
        stationNumber: stationNum + 1,
      };
      // await createPredefinedPathsOnAWs(newProjectID.stationID, Object.keys(stationObject)[0])
      // console.log(stationObject)
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        const image = stationObject[Object.keys(stationObject)[0]][dir].fileData;
        const params = {
          Body: image,
          Bucket: bucketName,
          Key: `${newProjectID.projectID}/${newProjectID.stationID}/${Object.keys(stationObject)[0]}/${dir}/${
            stationObject[Object.keys(stationObject)[0]][dir].fileData.name
          }`,
        };
        const upload = new AWS.S3({ apiVersion: '2006-03-01' })
          .putObject(params)
          .on('httpUploadProgress', (evt) => {
            setProgress((prev) => ({
              ...prev,
              [dir]: {
                ...prev[dir],
                progress: Math.round((evt.loaded / evt.total) * 100),
              },
            }));
          })
          .promise();
        await upload;
        const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
        const url = myBucket.getSignedUrl('getObject', signedParams);
        const imageLink = url;
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
        imageArray.push({
          stationID: newStationID,
          date: Object.keys(stationObject)[0],
          dir: dir,
          image: imageLink,
        });
      }
      newProjectID.stationData = stationObject;
      newProjectID.images = imageArray;
      await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          projectID: projectID,
          projObj: newProjectID,
        }),
      });
      imageObject.properties = {
        name: newProjectID.stationName,
        id: newProjectID.stationID,
      };
      setFeatureCollection((prev) => ({
        ...prev,
        features: [...prev.features, imageObject],
      }));
      setStationData((prev) => [...prev, newProjectID]);
    } else {
      // setStationData(prev => ({
      //   ...prev,
      //   [stationID]: {
      //     ...prev[stationID],
      //     [(stationObject)]: stationObject
      //   }
      // }))
      const newStationData = {
        ...stationData,
        [stationID]: {
          ...stationObject,
          ...stationData[stationID],
        },
      };
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        const image = stationObject[Object.keys(stationObject)[0]][dir].fileData;
        const params = {
          Body: image,
          Bucket: bucketName,
          Key: `${projectID}/${stationID}/${Object.keys(stationObject)[0]}/${dir}/${
            stationObject[Object.keys(stationObject)[0]][dir].fileData.name
          }`,
        };
        const upload = myBucket
          .putObject(params)
          .on('httpUploadProgress', (evt) => {
            setProgress((prev) => ({
              ...prev,
              [dir]: {
                ...prev[dir],
                progress: Math.round((evt.loaded / evt.total) * 100),
              },
            }));
          })
          .promise();
        await upload;
        const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
        const url = myBucket.getSignedUrl('getObject', signedParams);
        const imageLink = url;
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
        imageArray.push({
          stationID: stationID,
          date: Object.keys(stationObject)[0],
          dir: dir,
          image: imageLink,
        });
      }
      const data = await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/projects`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          date: Object.keys(stationObject)[0],
          stationID: stationID,
          stationObject: stationObject,
          images: imageArray,
        }),
      });
      const dataJson = await data.json();
      setStationData(newStationData);
    }
    await getStations();
    setNewStationName('');
    setCreate(0);
  };

  const handleDeleteStation = async () => {
    AWS.config.update({ region: process.env.REACT_APP_REGION });
    const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
    let bucketParams = {
      Bucket: process.env.REACT_APP_BUCKET,
      Prefix: `${projectID}/${stationID}/`,
    };
    const deleteParams = {
      Bucket: process.env.REACT_APP_BUCKET,
      Delete: { Objects: [] },
    };
    s3.listObjects(bucketParams, function (err, listedObjects) {
      listedObjects.Contents.forEach(({ Key }) => {
        deleteParams.Delete.Objects.push({ Key });
      });

      s3.deleteObjects(deleteParams, function (err, data) {
        if (err) console.log(err, err.stack); // an error occurred
      });
    });
    await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
      }),
    });
    setCurStation({});
    setDate1('');
    setDate2('');
    setStationID('');
    getStations();
  };

  const parseManualPic = async (file, direction) => {
    if (!file || file === undefined) return;
    setFiles((prev) => [...prev, file]);
    const imageObject = manualImageObj;
    const stationObject = manualStationObj;
    if (parse && selectedCoord.length === 0) {
      try {
        await parseImage(file, imageObject);
      } catch (error) {
        console.log(error);
        return;
      }
    } else {
      imageObject.geometry.coordinates = selectedCoord;
    }
    if (FileReader && file) {
      var fr = new FileReader();
      fr.onload = function () {
        setProgress((prev) => ({
          ...prev,
          [direction]: {
            ...prev[direction],
            image: fr.result,
          },
        }));
      };
      fr.readAsDataURL(file);
    }
    const dateA = new Date();
    const year = dateA.getFullYear();
    const month = dateA.getMonth();
    const day = dateA.getDate();
    const date = `${year}-${month + 1 < 10 ? 0 : ''}${month + 1}-${day < 10 ? 0 : ''}${day}`;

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
    const bucketName = process.env.REACT_APP_BUCKET;
    const newStationID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const stationObject = manualStationObj;
    const imageObject = manualImageObj;
    if (stationID.length === 0) {
      const newProjectID = {
        projectID: projectID,
        stationName: newStationName,
        coordinates: imageObject.geometry.coordinates,
        stationID: newStationID,
      };
      await createPredefinedPathsOnAWs(newProjectID.stationID, Object.keys(stationObject)[0]);
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        const image = stationObject[Object.keys(stationObject)[0]][dir].fileData;
        const params = {
          Body: image,
          Bucket: bucketName,
          Key: `${newProjectID.projectID}/${newStationID}/${Object.keys(stationObject)[0]}/${dir}/${
            stationObject[Object.keys(stationObject)[0]][dir].fileData.name
          }`,
        };
        const upload = new AWS.S3({ apiVersion: '2006-03-01' })
          .putObject(params)
          .on('httpUploadProgress', (evt) => {
            // console.log(Math.round((evt.loaded / evt.total) * 100))
            setProgress((prev) => ({
              ...prev,
              [dir]: {
                ...prev[dir],
                progress: Math.round((evt.loaded / evt.total) * 100),
              },
            }));
          })
          .promise();
        await upload;
        const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
        const url = myBucket.getSignedUrl('getObject', signedParams);
        const imageLink = url;
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
      }
      newProjectID.stationData = stationObject;
      await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          projectID: projectID,
          projObj: newProjectID,
        }),
      });
      imageObject.properties = {
        name: newProjectID.stationName,
        id: newProjectID.stationID,
      };
      setFeatureCollection((prev) => ({
        ...prev,
        features: [...prev.features, imageObject],
      }));
      setStationData((prev) => [...prev, newProjectID]);
    } else {
      // setStationData(prev => ({
      //   ...prev,
      //   [stationID]: {
      //     ...prev[stationID],
      //     [(stationObject)]: stationObject
      //   }
      // }))
      for (const dir of Object.keys(stationObject[Object.keys(stationObject)[0]])) {
        const image = stationObject[Object.keys(stationObject)[0]][dir].fileData;
        const params = {
          Body: image,
          Bucket: bucketName,
          Key: `${projectID}/${stationID}/${Object.keys(stationObject)[0]}/${dir}/${
            stationObject[Object.keys(stationObject)[0]][dir].fileData.name
          }`,
        };
        const upload = new AWS.S3({ apiVersion: '2006-03-01' })
          .putObject(params)
          .on('httpUploadProgress', (evt) => {
            setProgress((prev) => ({
              ...prev,
              [dir]: {
                ...prev[dir],
                progress: Math.round((evt.loaded / evt.total) * 100),
              },
            }));
          })
          .promise();
        await upload;
        const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
        const url = myBucket.getSignedUrl('getObject', signedParams);
        const imageLink = url;
        stationObject[Object.keys(stationObject)[0]][dir].fileData = imageLink;
      }
      const newStationData = {
        ...stationData,
        [stationID]: {
          ...stationObject,
          ...stationData[stationID],
        },
      };
      const data = await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/projects`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          date: Object.keys(stationObject)[0],
          stationID: stationID,
          stationObject: stationObject,
          projectID,
          projectID,
        }),
      });
      const dataJson = await data.json();
      setStationData(newStationData);
    }
    await getStations();
    setNewStationName('');
    setCreate(0);
    setSelectedCoord([]);
  };

  const handleAutoUploadClick = (e) => {
    autoUploadInput.current.click();
  };

  const handleNClick = (e) => {
    N.current.click();
  };

  const handleSClick = (e) => {
    S.current.click();
  };

  const handleWClick = (e) => {
    W.current.click();
  };

  const handleEClick = (e) => {
    E.current.click();
  };

  const handleNWClick = (e) => {
    NW.current.click();
  };

  const handleNEClick = (e) => {
    NE.current.click();
  };

  const handleSWClick = (e) => {
    SW.current.click();
  };

  const handleSEClick = (e) => {
    SE.current.click();
  };

  const handleImageOneClick = (e) => {
    updateImageOne.current.click();
  };

  const handleImageTwoClick = (e) => {
    updateImageTwo.current.click();
  };

  const handleNewDate = () => {
    handleAuto();
    if (window.innerWidth < 1000) setMap(false);
  };

  const handleNewStation = () => {
    handleAuto();
    setStationID('');
    if (window.innerWidth < 1000) setMap(false);
  };

  const handleManual = () => {
    setCreate(window.innerHeight * 0.8);
    setCreateMode(1);
  };

  const handleCreateMenu = (i) => {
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
    setFiles([]);
    stationObjectRef.current = {};
    imageObjectRef.current = {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [0, 0],
      },
    };
    if (i === 0) {
      handleAuto();
    } else {
      handleManual();
    }
  };

  // const checkAWSImage = async (imageLink) => {
  //   let res
  //   const image = new Image()
  //   image.onload = async () => {
  //     if (image.naturalWidth === 0) {
  //       res = false
  //     } else {
  //       res = true
  //     }
  //   }
  //   image.src = imageLink
  //   await image.onload()
  //   image.src = ""
  //   return res
  // }

  const handleDeletePicture = async (date, dir, imageLink) => {
    // console.log(imageLink)
    // const testImage = await checkAWSImage(imageLink)
    // console.log(testImage)
    // if (!testImage) return
    // AWS.config.update({ region: process.env.REACT_APP_REGION });
    // const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
    // let bucketParams = {
    //   Bucket: process.env.REACT_APP_BUCKET,
    //   Prefix: `${projectID}/${stationID}/${date}/${dir}/`,
    // };
    // const deleteParams = {
    //   Bucket: process.env.REACT_APP_BUCKET,
    //   Delete: { Objects: [] },
    // };
    // s3.listObjects(bucketParams, function (err, listedObjects) {
    //   listedObjects.Contents.forEach(({ Key }) => {
    //     deleteParams.Delete.Objects.push({ Key });
    //   });

    //   s3.deleteObjects(deleteParams, function (err, data) {
    //     if (err) console.log(err, err.stack); // an error occurred
    //     else console.log(data); // successful response
    //   });
    // });
    await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/delete-image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
        date: date,
        dir: dir,
        imageLink: imageLink,
        projectID: projectID,
      }),
    });
    getStations();
  };

  const handleUpdatePicture = async (file, date, dir) => {
    if (!file || file === undefined) return;
    const imageObject = {
      // feature for Mapbox DC
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [0, 0],
      },
    };
    const stationObject = {};
    await parseImage(file, imageObject);
    imageObject.geometry.coordinates[0] /= 8;
    imageObject.geometry.coordinates[1] /= 8;
    await findDirection(file, stationObject, imageObject, date, dir);
    AWS.config.update({ region: process.env.REACT_APP_REGION });
    const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
    let bucketParams = {
      Bucket: process.env.REACT_APP_BUCKET,
      Prefix: `${projectID}/${stationID}/${date}/${dir}/`,
    };
    const deleteParams = {
      Bucket: process.env.REACT_APP_BUCKET,
      Delete: { Objects: [] },
    };
    s3.listObjects(bucketParams, function (err, listedObjects) {
      listedObjects.Contents.forEach(({ Key }) => {
        deleteParams.Delete.Objects.push({ Key });
      });

      s3.deleteObjects(deleteParams, function (err, data) {
        if (err) console.log(err, err.stack); // an error occurred
      });
    });
    const image = file;
    const params = {
      Body: image,
      Bucket: process.env.REACT_APP_BUCKET,
      Key: `${projectID}/${stationID}/${date}/${dir}/${file.name}`,
    };
    const upload = new AWS.S3({ apiVersion: '2006-03-01' })
      .putObject(params)
      .on('httpUploadProgress', (evt) => {
        console.log(Math.round((evt.loaded / evt.total) * 100));
      })
      .promise();
    await upload;
    const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
    const url = myBucket.getSignedUrl('getObject', signedParams);
    const imageLink = url;
    stationObject[date][dir].fileData = imageLink;
    await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/update-image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
        date: date,
        dir: dir,
        image: stationObject[date][dir],
      }),
    });
    getStations();
  };

  const handleSaveCaption = async (caption, date, dir) => {
    await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/update-caption`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
        date: date,
        dir: dir,
        caption: caption,
      }),
    });
    await getStations();
  };

  const getDataURL = async (link) => {
    return new Promise((resolve, reject) => {
      let imgElement = new Image();
      imgElement.crossOrigin = 'Anonymous';
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      // Draw the image
      imgElement.onload = function () {
        canvas.width = 400;
        canvas.height = 300;

        ctx.drawImage(imgElement, 0, 0, 400, 300);
        let dataURL = canvas.toDataURL('image/png', 1);
        resolve(dataURL);
      };

      imgElement.src = link;
    });
  };

  const getDataURLs = async (exports) => {
    let imageArray = [];
    for (const idx in exports) {
      const item = exports[idx];
      for (const image of images) {
        if (image.stationID === item.stationID && image.dir === item.dir && image.date === item.date) {
          const link = image.image;
          const newImage = image;
          newImage.image = await getDataURL(`${link}&dontcache=${Date.now()}`);
          imageArray = [...imageArray, newImage];
          setExportImageProgress((parseInt(idx) + 1) / exports.length);
          setExportProgress((parseInt(idx) + 1 + exports.length) / (exports.length * 2));
        }
      }
    }
    return imageArray;
  };

  const handleScreenshot = async (exports) => {
    setExporting(true);
    const finalExports = exports;
    const maps = {};
    try {
      for (const idx in finalExports) {
        setExportMapProgress((parseInt(idx) + 1) / finalExports.length);
        setExportProgress((parseInt(idx) + 1) / (finalExports.length * 2));
        if (maps[finalExports[idx].stationID]) {
          finalExports[idx].map = maps[finalExports[idx].stationID];
        } else {
          const data = await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/screenshot`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
            },
            body: JSON.stringify({
              stationID: finalExports[idx].stationID,
            }),
          });
          const res = await data.text();
          const mapImage = new Image();
          mapImage.onload = async () => {
            // const resizedMap = await resizeImage(mapImage, 300, 200)
            finalExports[idx].map = mapImage;
            maps[finalExports[idx].stationID] = mapImage;
          };
          mapImage.src = `data:image/png;base64,${res}`;
          await mapImage.onload();
        }
      }
      const imageArray = await getDataURLs(exports);
      const link = exportPDF(finalExports, imageArray, projectName, stationData);
      const fileURL = URL.createObjectURL(link);
      setPdfPreview(link);
      setExportImageProgress(0);
      setExportMapProgress(0);
      setExportProgress(0);
      return fileURL;
    } catch (err) {
      alert(err);
    }
    setExporting(false);
  };

  const ExportSettings = () => {
    const [exports, setExports] = useState([]);

    const handleCheck = (date, dir, idx) => {
      if (exports.length >= 500) return;
      let newExports = exports;
      if (
        exports.some(
          (station) => station.stationID === stationData[idx].stationID && station.dir === dir && station.date === date
        )
      ) {
        newExports = exports.filter(
          (station) => station.stationID !== stationData[idx].stationID || station.dir !== dir || station.date === date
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

    const downloadFile = async (exports) => {
      let fileURL = pdfPreview.length === 0 ? await handleScreenshot(exports) : URL.createObjectURL(pdfPreview);
      const link = document.createElement('a');
      link.href = fileURL;
      link.download = projectName;
      link.click();
    };

    const renderInputs = stationData.map((station, idx) => {
      return (
        <div className='export-setting'>
          <p className='export-setting-station'>{station.stationName}</p>

          <Dropdown
            height={window.innerWidth <= 1000 ? 60 : 25}
            title='Choose Dir'
            customClass='export-setting-direction'
          >
            {images.map((image) => {
              if (image.stationID === station.stationID) {
                return (
                  <div onClick={() => handleCheck(image.date, image.dir, idx)} className='export-image-option'>
                    <img style={{ width: '8em' }} src={image.image} />
                    <p>{image.date}</p>
                    <p>{image.dir}</p>
                    <input
                      type='checkbox'
                      checked={exports.some(
                        (item) =>
                          item.dir === image.dir && item.date === image.date && item.stationID === image.stationID
                      )}
                    />
                  </div>
                );
              }
            })}
          </Dropdown>
        </div>
      );
    });

    return (
      <div className='export-settings'>
        <Button2
          frontColor1='#37393d'
          frontColor2='#292b2e'
          backColor='#2d2f33'
          text='Preview'
          customClass='export-button'
          handler={() => handleScreenshot(exports)}
        />
        <Button2
          frontColor1='#37393d'
          frontColor2='#292b2e'
          backColor='#2d2f33'
          text='Download'
          customClass='export-button'
          handler={() => downloadFile(exports)}
        />
        {renderInputs}
      </div>
    );
  };

  const exibits = (
    <div className='exibits'>
      <div className='exibit'>
        <div className='photo-control'>
          <DateButton
            curDate={null}
            handler={setDate1}
            dates={
              Object.keys(curStation.stationData).length ? Object.keys(curStation.stationData) : ['No Dates Available']
            }
          />
          <CircleButton
            handler={() =>
              handleDeletePicture(date1, directions[dir], curStation.stationData[date1][directions[dir]].fileData)
            }
            customClass='upload-button'
            text={<img src={deleteIcon} alt='upload' />}
          />
          <input
            onChange={(e) => handleUpdatePicture(e.target.files[0], date1, directions[dir])}
            type='file'
            ref={updateImageOne}
            style={{ display: 'none' }}
          />
          <CircleButton
            handler={() => handleImageOneClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />
        </div>
        {date1 !== undefined &&
          date1.length > 0 &&
          curStation.stationData !== undefined &&
          curStation.stationData[date1] !== undefined && (
            <>
              <img
                onClick={() => setMap(false)}
                className='drone-picture'
                src={curStation.stationData[date1][directions[dir]].fileData}
                alt='pic 2'
              />
              <div className='caption'>
                <TextField
                  textarea={true}
                  stringHandler={setCaption1}
                  string={curStation.stationData[date1][directions[dir]].caption}
                  customClass='caption-input'
                  placeholder='Caption'
                />
                {curStation.stationData[date1][directions[dir]].caption === caption1 ? null : (
                  <CircleButton
                    handler={() => handleSaveCaption(caption1, date1, directions[dir])}
                    customClass='upload-button'
                    text={<img src={upload} alt='upload' />}
                  />
                )}
              </div>
            </>
          )}
        {/* <p>asd {date1.length > 0 && JSON.stringify(typeof curStation.stationData[date1])}</p> */}
      </div>
      <div className='exibit'>
        <div className='photo-control'>
          <DateButton
            curDate={null}
            handler={setDate2}
            dates={
              Object.keys(curStation.stationData).length ? Object.keys(curStation.stationData) : ['No Dates Available']
            }
          />
          <CircleButton
            handler={() =>
              handleDeletePicture(date2, directions[dir], curStation.stationData[date2][directions[dir]].fileData)
            }
            customClass='upload-button'
            text={<img src={deleteIcon} alt='upload' />}
          />
          <input
            onChange={(e) => handleUpdatePicture(e.target.files[0], date2, directions[dir])}
            type='file'
            ref={updateImageTwo}
            style={{ display: 'none' }}
            multiple
          />
          <CircleButton
            handler={() => handleImageTwoClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />
        </div>
        {date2 !== undefined &&
          date2.length > 0 &&
          curStation.stationData !== undefined &&
          curStation.stationData[date2] !== undefined && (
            <>
              <img
                onClick={() => setMap(false)}
                className='drone-picture'
                src={curStation.stationData[date2][directions[dir]].fileData}
                alt='pic 2'
              />
              <TextField
                textarea={true}
                stringHandler={setCaption2}
                string={curStation.stationData[date1][directions[dir]].caption}
                customClass='caption-input'
                placeholder='Caption'
              />
              {curStation.stationData[date2][directions[dir]].caption === caption2 ? null : (
                <CircleButton
                  handler={() => handleSaveCaption(caption2, date2, directions[dir])}
                  customClass='upload-button'
                  text={<img src={upload} alt='upload' />}
                />
              )}
            </>
          )}
      </div>
    </div>
  );

  const manualUpload = (
    <div className='manual-upload'>
      <div className='manual-date'>
        {selectingCoord ?
          <p>PLEASE SELECT COORDINATE ON MAP</p>
        : null}
        <h4>Select Date</h4>
        <div className='manual-date-container'>
          <span className='datepicker-toggle'>
            <span className='datepicker-toggle-button'>
              <CircleButton customClass='upload-button' text={<img src={calendar} alt='calendar' />} />{' '}
            </span>
            <input type='date' className='datepicker-input' />
          </span>
          <p>Date</p>
        </div>
      </div>
      <div className='manual-upload-directions'>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'N')}
            type='file'
            ref={N}
            style={{ display: 'none' }}
            multiple
          />
          {progress['N'].image.length ?
            <CircularProgressbarWithChildren value={progress['N'].progress}>
              <img src={progress['N'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleNClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>North</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'NE')}
            type='file'
            ref={NE}
            style={{ display: 'none' }}
            multiple
          />
          {progress['NE'].image.length ?
            <CircularProgressbarWithChildren value={progress['NE'].progress}>
              <img src={progress['NE'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleNEClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>North East</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'E')}
            type='file'
            ref={E}
            style={{ display: 'none' }}
            multiple
          />
          {progress['E'].image.length ?
            <CircularProgressbarWithChildren value={progress['E'].progress}>
              <img src={progress['E'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleEClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>East</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'SE')}
            type='file'
            ref={SE}
            style={{ display: 'none' }}
            multiple
          />
          {progress['SE'].image.length ?
            <CircularProgressbarWithChildren value={progress['SE'].progress}>
              <img src={progress['SE'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleSEClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>South East</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'S')}
            type='file'
            ref={S}
            style={{ display: 'none' }}
            multiple
          />
          {progress['S'].image.length ?
            <CircularProgressbarWithChildren value={progress['S'].progress}>
              <img src={progress['S'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleSClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>South</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'SW')}
            type='file'
            ref={SW}
            style={{ display: 'none' }}
            multiple
          />
          {progress['SW'].image.length ?
            <CircularProgressbarWithChildren value={progress['SW'].progress}>
              <img src={progress['SW'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleSWClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>South West</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'W')}
            type='file'
            ref={W}
            style={{ display: 'none' }}
            multiple
          />
          {progress['W'].image.length ?
            <CircularProgressbarWithChildren value={progress['W'].progress}>
              <img src={progress['W'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleWClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>West</span>
        </div>
        <div className='manual-direction'>
          <input
            onChange={(e) => parseManualPic(e.target.files[0], 'NW')}
            type='file'
            ref={NW}
            style={{ display: 'none' }}
            multiple
          />
          {progress['NW'].image.length ?
            <CircularProgressbarWithChildren value={progress['NW'].progress}>
              <img src={progress['NW'].image} style={{ height: '90%', width: '90%', borderRadius: '50%' }} />
            </CircularProgressbarWithChildren>
          : null}
          <CircleButton
            handler={() => handleNWClick()}
            customClass='upload-button'
            text={<img src={upload} alt='upload' />}
          />{' '}
          <span>North West</span>
        </div>
        {files.length === 8 ?
          <CircleButton
            handler={() => {
              handleManualUpload();
            }}
            customClass='upload-button'
            text={<img src={calendar} alt='calendar' />}
          />
        : <div>Please add {8 - files.length} photos</div>}
      </div>
    </div>
  );

  const autoUpload = (
    <div className='auto-upload'>
      {stationID.length === 0 ?
        <TextField stringHandler={setNewStationName} customClass='new-location-name' placeholder='Station Name' />
      : null}
      {files.length === 8 ?
        <CircleButton
          customClass='upload-button'
          handler={() => handleImages()}
          text={<img src={upload} alt='upload' />}
        />
      : null}
      {/* <input
          onChange={(e) => handleImages(e)}
          type="file"
          ref={autoUploadInput}
          style={{ display: 'none' }}
          multiple
        /> */}
      <FileUploader
        handleChange={handleAutoSelect}
        name='file'
        types={['JPG', 'PNG']}
        multiple={true}
        fileOrFiles={files.length ? files : null}
      />
      {Object.keys(progress).map((key) => {
        if (!progress[key].image.length) return;
        return <ImagePreview image={progress[key].image} progress={progress[key].progress} name={key} />;
      })}
      {files.length === 8 ?
        <CircleButton
          customClass='upload-button'
          handler={() => setFiles([])}
          text={<img src={deleteIcon} alt='upload' />}
        />
      : <div>Please add 8 photos at a time</div>}
    </div>
  );

  const createLocation = (
    <a.div className={'create-container'}>
      {/* <div className="upload-controll">
        <span onClick={() => handleAuto()} className={createMode === 0 ? 'create-active' : 'create-inactive'}>Auto</span>
        <span onClick={() => handleManual()} className={createMode === 1 ? 'create-active' : 'create-inactive'}>Manual</span>
      </div> */}
      <MenuButtons
        padding={5}
        active={createMode}
        textClass='create'
        customClass='upload-controll'
        color={'rgb(247, 105, 80)'}
        buttons={['Auto', 'Manual']}
        handler={handleCreateMenu}
      />
      {createMode === 0 ? autoUpload : manualUpload}
    </a.div>
  );

  const renderDirections = directions.map((direction, idx) => {
    return (
      <span onClick={() => setDir(idx)} className={dir === idx ? 'direction-active' : 'direction'}>
        {direction}
      </span>
    );
  });

  const handleOmnibarSelection = (selection) => {
    if (omnibarSelectionState === 'create') {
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
      setFiles([]);
      stationObjectRef.current = {};
      imageObjectRef.current = {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [0, 0],
        },
      };
    }
    setOmnibarSelectionState(selection);
  };

  const SettingListItem = ({ idx, setting, selected, projectHandler = () => {} }) => {
    const [styles, api] = useSpring(() => ({
      // color: !selected ? "#707070" : "white"
    }));

    const handleSelectSetting = () => {
      // mainFadeApi.start({
      // to: async (next, cancel) => {
      //   await next({ opacity: 0 })
      setSecondaryNavSelectionState(setting);
      //     projectHandler()
      //     await next({ opacity: 1 })
      //   },
      // })
    };

    const handleMouseEnter = () => {
      api.start({
        color: selected ? 'white' : '#b6b6b6',
      });
    };

    const handleMouseLeave = () => {
      api.start({
        color: !selected ? '#707070' : 'white',
      });
    };
    return (
      <a.div
        style={styles}
        onMouseEnter={() => handleMouseEnter()}
        onMouseLeave={() => handleMouseLeave()}
        className='secondary-nav-item'
        onClick={() => {
          handleSelectSetting();
        }}
      >
        {setting}
      </a.div>
    );
  };

  const renderStations =
    stationData.length &&
    stationData.map((station, idx) => {
      const handleClick = () => {
        setStationID(station.stationID);
        setCurStation(station);
        setDate1(Object.keys(station.stationData)[0]);
        setDate2(Object.keys(station.stationData)[0]);
        setDir(0);
        setCaption1(station.stationData[Object.keys(station.stationData)[0]].N.caption);
        setCaption2(station.stationData[Object.keys(station.stationData)[0]].N.caption);
      };
      return (
        <div className='secondary-nav-item' onClick={() => handleClick()}>
          {station.stationName}
        </div>
      );
    });

  const settings = ['General', 'Terms of Service', 'Privacy Policy', 'Help/Feedback', 'About'];

  const renderSettings = settings.map((setting, idx) => {
    return <SettingListItem selected={setting === secondaryNavSelectionState} idx={idx} setting={setting} />;
  });

  const PhotosSecondaryNav = () => {
    return (
      <>
        {renderStations}
        {directions.map((dir, idx) => {
          return (
            <Button2
              frontColor1='#37393d'
              frontColor2='#292b2e'
              backColor='#2d2f33'
              text={dir}
              customClass='secondary-nav-item direction-button'
              handler={() => {
                setDir(idx);
              }}
            />
          );
        })}
      </>
    );
  };

  const renderSecondaryNav = () => {
    switch (omnibarSelectionState) {
      case 'export':
        return <ExportSettings />;
      case 'photos':
        return <PhotosSecondaryNav />;
      case 'settings':
        return renderSettings;
    }
  };

  const Delete = (
    <div className=''>
      <input className='reset-password-input' type='password' placeHolder='Confirm Password' />
      <Button2
        frontColor1='#37393d'
        frontColor2='#292b2e'
        backColor='#2d2f33'
        text='Delete'
        customClass='submit-password'
      />
      <p>{}</p>
    </div>
  );

  const General = (
    <div className='general-settings'>
      <span>
        <h2>Reset Password</h2>
      </span>
      <input className='login-password-input' type='password' placeHolder='New Password' />
      <input className='login-password-input' type='password' placeHolder='Confirm Password' />
      <Button2
        frontColor1='#37393d'
        frontColor2='#292b2e'
        backColor='#2d2f33'
        text='Submit'
        customClass='add-col-item'
      />
      <p>{}</p>
      {/* {Delete} */}
    </div>
  );

  const questions = ['Why'];

  const answers = ["I don't know"];

  const renderSubSetting = () => {
    switch (secondaryNavSelectionState) {
      case 'General':
        return General;
      case 'Terms of Service':
        return TOS;
      case 'Privacy Policy':
        return PrivacyPolicy;
      case 'About':
        return About;
      case 'Help/Feedback':
        return (
          <div className='coming-soon'>
            <span>
              <i>Coming Soon</i>
            </span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className='grid'>
      <MainNav
        options={[
          {
            name: 'create',
            icon: (
              <FaFileUpload
                className={omnibarSelectionState === 'create' ? 'omnibar-selected' : ''}
                color={omnibarSelectionState === 'create' ? 'white' : '#37393d'}
                style={{ transition: 'color 0.5s ease' }}
                size={32}
              />
            ),
          },
          {
            name: 'photos',
            icon: (
              <IoMdPhotos
                className={omnibarSelectionState === 'photos' ? 'omnibar-selected' : ''}
                color={omnibarSelectionState === 'photos' ? 'white' : '#37393d'}
                style={{ transition: 'color 0.5s ease' }}
                size={32}
              />
            ),
          },
          {
            name: 'map',
            icon: (
              <FaMapMarkedAlt
                className={omnibarSelectionState === 'map' ? 'omnibar-selected' : ''}
                color={omnibarSelectionState === 'map' ? 'white' : '#37393d'}
                style={{ transition: 'color 0.5s ease' }}
                size={32}
              />
            ),
          },
          {
            name: 'export',
            icon: (
              <FaFileDownload
                className={omnibarSelectionState === 'export' ? 'omnibar-selected' : ''}
                color={omnibarSelectionState === 'export' ? 'white' : '#37393d'}
                style={{ transition: 'color 0.5s ease' }}
                size={32}
              />
            ),
          },
          {
            name: 'settings',
            icon: (
              <FaCog
                className={omnibarSelectionState === 'settings' ? 'omnibar-selected' : ''}
                color={omnibarSelectionState === 'settings' ? 'white' : '#37393d'}
                style={{ transition: 'color 0.5s ease' }}
                size={32}
              />
            ),
          },
        ]}
        omnibarHoverState={omnibarHoverState}
        omnibarSelectionState={omnibarSelectionState}
        setOmnibarHoverState={setOmnibarHoverState}
        selectHandler={handleOmnibarSelection}
      />
      {/* <a.div style={window.innerWidth > 1000 ? mapStyles : mapStylesM} onClick={() => setMap(true)} className='map'>
        <MapComponent setDir={setDir} setCaption1={setCaption1} setCaption2={setCaption2} open={map} />
        <CircleButton customClass="add-point" text="+" handler={() => handleNewStation()} />
      </a.div> */}
      <div className='catalog-user-wrapper'>
        <User
          org={localStorage.getItem('projectName')}
          firstName={localStorage.getItem('firstName')}
          lastName={localStorage.getItem('lastName')}
        />
      </div>
      <SecondaryNav elements={renderSecondaryNav()} secondaryFade={{}} />
      {window.innerWidth < 1000 && (
        <a.div style={screenControllStyles} className='screen-controll'>
          <CircleButton
            customClass='upload-button'
            handler={() => setMap(!map)}
            text={<img src={back} alt='upload' />}
          />
        </a.div>
      )}
      <a.div className='catalog-main-wrapper'>
        {omnibarSelectionState === 'map' && (
          <MapComponent setDir={setDir} setCaption1={setCaption1} setCaption2={setCaption2} open={map} />
        )}
        {/* {stationID.length > 0 ? <><div className="add-new-date-container">
          <CircleButton customClass="add-new-date" text="+" handler={() => handleNewDate()} />
          <span className="add-new-date-text">New Date</span>
        </div>
        <div className='relocate-container'>
          <CircleButton customClass="relocate" text="+" handler={() => setRelocating(true)} />
          <span className="relocate-text">Relocate</span>
        </div>
        <div className="delete-station-container">
          <CircleButton customClass="delete-station" text={<img src={deleteIcon} alt="delete icon" />} handler={() => handleDeleteStation()} />
          <span className="delete-station-text">Delete Station</span>
        </div></> : null} */}
        {/* <div className="direction-controll">
          {renderDirections} */}
        {/* </div> */}
        {omnibarSelectionState === 'photos' && exibits}
        {omnibarSelectionState === 'create' && createLocation}
        {(omnibarSelectionState === 'export') & (pdfPreview.length !== 0) ?
          <iframe className='pdf-preview' src={URL.createObjectURL(pdfPreview)} name='page' />
        : null}
        {(omnibarSelectionState === 'export') & exporting ?
          <div>
            <ProgressBar progress={exportProgress} />
            <ProgressBar progress={exportMapPogress >= 1 ? exportImagePogress : exportMapPogress} />
          </div>
        : null}
        {omnibarSelectionState === 'settings' && renderSubSetting()}
      </a.div>
    </div>
  );
}

export default Project;
