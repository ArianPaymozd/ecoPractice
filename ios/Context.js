import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions, Keyboard } from 'react-native';
import * as Linking from 'expo-linking';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from './Config';
import { lengthToRadians } from '@turf/helpers';
import { createProject, createStation, createStationObject, deleteProject, deleteStation } from './ecosphere/helpers/fetchHelpers';

const GlobalContext = React.createContext();

export function useUniversalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const [appState, setAppState] = useState(0);
  const [userEmail, setUserEmail] = useState('');
  const userEmailRef = useRef(null);
  userEmailRef.current = userEmail;
  const [authState, setAuthState] = useState('');
  const [projectID, setProjectID] = useState('');
  const [projectClient, setProjectClient] = useState('');
  const [stationID, setStationID] = useState('');
  const [aaID, setAAID] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [orientation, setOrientation] = useState('portrait');
  const [buffering, setBuffering] = useState(false);
  const [showBufferProgress, setShowBufferProgress] = useState(false);
  const [bufferProgress, setBufferProgress] = useState(0);
  const [profilePicture, setProfilePicture] = useState('');
  const [logo, setLogo] = useState('');
  const [projectName, setProjectName] = useState('');
  const [locationQueue, setLocationQueue] = useState([]);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [popupMsgState, setPopupMsgState] = useState({ message: '', success: null });
  const [clearPopupState, setClearPopupState] = useState(false);
  const [showJoinOrg, setShowJoinOrg] = useState(false);
  const [inviteOrgCode, setInviteOrgCode] = useState(null);
  const [inviteOrgName, setInviteOrgName] = useState("");
  const [orgJoined, setOrgJoined] = useState(false);
  const [orgCode, setOrgCode] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgTier, setOrgTier] = useState(0);
  const [orgs, setOrgs] = useState([]);
  const [projects, setProjects] = useState([]);
  const [isConnected, setIsConnected] = useState(true);
  const [stationData, setStationData] = useState([]);
  const [images, setImages] = useState([]);
  const [syncFinished, setSyncFinished] = useState(false);

  let deviceHeight = Dimensions.get('window').height;
  let deviceWidth = Dimensions.get('window').width;


  const getResponsiveHeight = (height) => {
    const percent = height / 844;
    return deviceHeight * percent;
  }

  const getResponsiveWidth = (width) => {
    const percent = width / 390;
    return deviceWidth * percent;
  }
  

  useEffect(() => {
    Dimensions.addEventListener('change', () => {
      const dim = Dimensions.get('screen');
      setOrientation(dim.width >= dim.height ? 'landscape' : 'portrait');
      deviceHeight = Dimensions.get('window').height;
      deviceWidth = Dimensions.get('window').width;
    });

    const keyboardShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });
    const keyboardHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });
  }, []);

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  useEffect(() => {
    async function handleDeepLink(event) {
      let { path, queryParams } = Linking.parse(event.url);
      // path: the path of the url
      // queryParams: an object containing the query parameters
      const { o, oN, u } = queryParams
      if (!authState || !orgs.length || orgs.some(org => org.orgCode === o)) return;
      if (u !== userEmailRef.current) return;
      console.log(o, oN, u, userEmailRef.current)
      setInviteOrgName(oN)
      setInviteOrgCode(o)
      setShowJoinOrg(true);
    }

    // Listen for incoming links
    const unsubscribe = Linking.addEventListener('url', handleDeepLink);

    // Handle deep link if app was closed
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    // Cleanup
    return () => {
      unsubscribe.remove()
    };
  }, [authState, JSON.stringify()]);

  const getTimestamps = async (id, time) => {
    const timestampData = await fetch(`${Config.ECOSPHERE_SERVER}/api/get-asset-timestamps`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        idType: "assetID",
        id: id,
        time: time
      })
    });
    const timestamps = await timestampData.json();
    return timestamps
  }

  const syncManualUpload = async (action, timestamps) => {
    const newChanges = timestamps.filter(i => i.action === "update" && i.key === `stationData.${action.date}`)
    if (!newChanges.length) {
      const imageArray = [];
      const stationObject = action.stationObject;
      const imageObject = action.imageObject;
      const progress = action.progress;
      const uploadProjectID = action.stationID;
      const projectID = action.projectID;
      const uploadState = action.uploadState;
      // setStationData(prev => ({
      //   ...prev,
      //   [stationID]: {
      //     ...prev[stationID],
      //     [(stationObject)]: stationObject
      //   }
      // }))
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
        const imageLinkData = await fetch(`${Config.ECOSNAP_SERVER}/project/initial`, {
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
        await fetch(`${Config.ECOSNAP_SERVER}/projects`, {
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
          await fetch(`${Config.ECOSNAP_SERVER}/project/relocate`, {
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
      }
    }
  }

  const syncAutoUpload = async (action, timestamps) => {
    const newChanges = timestamps.filter(i => i.action === "update" && i.key === `stationData.${action.date}`)
    if (!newChanges.length) {
      const imageArray = [];
      const stationObject = action.stationObject;
      const imageObject = action.imageObject;
      const progress = action.progress;
      const uploadProjectID = action.stationID;
      const projectID = action.projectID;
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
        const imageLinkData = await fetch(`${Config.ECOSNAP_SERVER}/api/project/initial`, {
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
      }
      const data = await fetch(`${Config.ECOSNAP_SERVER}/api/projects`, {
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
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/relocate`, {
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
  }

  const syncRename = async (action, timestamps) => {
    const newChanges = timestamps.filter(i => i.action === "rename" && i.key === `stationName`)
    if (!newChanges.length) {
      const {newName, stationID} = action;
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/rename`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          stationID: stationID,
          newName: newName,
        }),
      });
    }
  }

  const syncImageUpdate = async (action, timestamps) => {
    const newChanges = timestamps.filter(i => i.action === "update-image" && i.key === `stationData.${action.date}.${action.dir}.fileData`)
    const {image, projectID, stationID, date, dir} = action;
    if (!newChanges.length) {
      let localUri = image.uri;
      let filename = localUri.split('/').pop();
  
      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : image;
      
      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append('data', JSON.stringify({
        projectID: projectID,
        stationID: stationID,
        date: date,
        dir: dir,
        fileName: filename
      }));
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/update-image`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`
        },
        body: formData
      });
    }
  }

  const syncCaptionUpdate = async (action, timestamps) => {
    const newChanges = timestamps.filter(i => i.action === "update-caption" && i.key === `stationData.${action.date}.${action.dir}.caption`)
    if (!newChanges.length) {
      const {caption, stationID, date, dir} = action;
      await fetch(`${Config.ECOSNAP_SERVER}/api/project/update-caption`, {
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
    }
  }


  const syncProjectCreate = async (action) => {
    const {project} = action;
    delete project.users
    await createStationObject(project.projectID);
    await createProject(project, orgCode);
  }

  const syncStationCreate = async (action) => {
    const {station, uploadProjectID} = action;
    await createStation(uploadProjectID, station.stationID, station.stationName, station.projectName, station.creator);
  }


  const syncProjectArchive = async (action) => {
    const {deleteID} = action;
    await deleteProject(deleteID)
  }

  const syncStationArchive = async (action) => {
    const {deleteID} = action;
    await deleteStation(deleteID);
  }



  const removeDuplicates = async (arr) => {
    const used = {};
    const uniqueArray = [];
    for (const item of arr) {
      if (
        used[item.stationID] &&
        used[item.stationID][item.date] &&
        used[item.stationID][item.date][item.dir] === true
      )
        continue;
      used[item.stationID] = {
        ...used[item.stationID],
        [item.date]: used[item.stationID] ? {
          ...used[item.stationID][item.date],
          [item.dir]: true,
        } : {
          [item.dir]: true,
        },
      };
      uniqueArray.push(item);
    }
    return uniqueArray;
  }

  const updateStations = async (passedProjectID = projectID, renew = false, connected = isConnected) => {
    let data 
    let stationsJson
    let projObj = [];
    let images = []
    if (connected) {
      data = await fetch(`${Config.ECOSNAP_SERVER}/api/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          projectID: passedProjectID,
        }),
      })
      stationsJson = await data.json();
      projObj = stationsJson.length ? stationsJson[0].projObj : [];
      images = stationsJson.length ? await removeDuplicates(stationsJson[0].images.reverse()) : [];
      if (renew) {
        for (const image of images) {
          const expiration = parseInt(image.image.split('Expires=')[1].split('&')[0]);
          if (Date.now() / 1000 > expiration) {
            await fetch(`${Config.ECOSNAP_SERVER}/api/project/renew`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
              },
              body: JSON.stringify({ ...image, projectID: await AsyncStorage.getItem('projectID') }),
            });
          }
        }
        data = await fetch(`${Config.ECOSNAP_SERVER}/api/projects`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            projectID: await AsyncStorage.getItem('projectID'),
          }),
        });
        stationsJson = await data.json();
        projObj = stationsJson.length ? stationsJson[0].projObj : [];
        images = stationsJson.length ? stationsJson[0].images : [];
      }
    } else {
      const offlineData = await AsyncStorage.getItem('offlineData')

      console.log("PROJOBJ", (offlineData))
      data = JSON.parse(offlineData).stations[passedProjectID]
      projObj = data ? data.projObj : [];
      images = data ? await removeDuplicates(data.images.reverse()) : [];
    }
    setStationData(projObj);
    setImages(images)
    return projObj;
  };


  const handleSyncData = async () => {
    const offlineAction = JSON.parse(await AsyncStorage.getItem('offlineAction'));
    setBuffering(true);
    const parsed = {}
    let compressedActions = []
    if (offlineAction.length) {
      for (let i = offlineAction.length - 1; i >= 0; i--) {
        const curAction = offlineAction[i];
          const {action, stationID} = curAction
          if (action !== "manual-upload" || action !== "auto-upload" || action !== "rename") {
            if (!parsed[action] || !parsed[action][stationID] || !parsed[action][stationID][curAction.date] || !parsed[action][stationID][curAction.date][curAction.dir]) {
              //do shit
              compressedActions = [curAction, ...compressedActions]
              //add to parsed
              if (!parsed[action]) parsed[action] = {}
              if (!parsed[action][stationID]) parsed[action][stationID] = {}
              if (!parsed[action][stationID][curAction.date]) parsed[action][stationID][curAction.date] = {}
              if (!parsed[action][stationID][curAction.date][curAction.dir]) parsed[action][stationID][curAction.date][curAction.dir] = true
            }
          } else if (action === "rename") {
            if (!parsed[action] || !parsed[action][stationID]) {
              //do shit
              compressedActions = [curAction, ...compressedActions]
              //add to parsed
              if (!parsed[action]) parsed[action] = {}
              if (!parsed[action][stationID]) parsed[action][stationID] = true
            }
          } else if (action === "manual-upload" || action === "auto-upload") {
            if (!parsed[action] || !parsed[action][stationID] || !parsed[action][stationID][curAction.date]) {
              //do shit
              compressedActions = [curAction, ...compressedActions]
              //add to parsed
              if (!parsed[action]) parsed[action] = {}
              if (!parsed[action][stationID]) parsed[action][stationID] = {}
              if (!parsed[action][stationID][curAction.date]) parsed[action][stationID][curAction.date] = true
            }
          } else if (action === "create-project" || action === "create-station") {
              compressedActions = [curAction, ...compressedActions]
          }
      }
      console.log("ACTIONS C", compressedActions, compressedActions.length)
      const noTimestampActions = ['create-project', "create-station", "archive-project", "archive-station"]
      for (const curAction of compressedActions) {
        console.log("CUR ACTION", curAction)
        const {action} = curAction
        const timestamps = noTimestampActions.includes(action) ? [] : await getTimestamps(curAction.stationID, curAction.timestamp)
        console.log("TIMESTAMPS", timestamps)
        switch (action) {
          case "manual-upload":
            await syncManualUpload(curAction, timestamps)
            break;
          case "auto-upload":
            await syncAutoUpload(curAction, timestamps)
            break;
          case "rename":
            await syncRename(curAction, timestamps)
            break;
          case "update-image":
            await syncImageUpdate(curAction, timestamps)
            break;
          case "update-caption":
            await syncCaptionUpdate(curAction, timestamps)
            break;
          case "create-project":
            await syncProjectCreate(curAction)
            break;
          case "create-station":
            await syncStationCreate(curAction)
            break;
          case "archive-project":
            await syncProjectArchive(curAction)
            break;
          case "archive-station":
            await syncStationArchive(curAction)
            break;
        }
      }
    }
    await AsyncStorage.removeItem('offlineAction');
    await AsyncStorage.removeItem('offlineData');
    projectID && projectID.length && await updateStations(projectID, false, true);
    setBuffering(false);
  }

  

  const handleOffline = async (state) => {
    setIsConnected(state.isConnected);
    if (!state.isConnected) {
      setPopupMsgState({ message: 'No internet connection, you are now in offline mode', success: false });
      setClearPopupState(true);
      const offlineData = await AsyncStorage.getItem('offlineData')
      let data = {
        projects: [],
        stations: {},
      }
      if (appState === 1) {
        if (offlineData) {
          data.projects = JSON.parse(offlineData).projects
          data.stations = JSON.parse(offlineData).stations
          if (!data.stations[projectID]) {
            data.stations[projectID] = {
              projObj: stationData,
              images: images
            }
          }
          if (!data.projects.some(i => i.projectID === projectID)) {
            data.projects.push(projects.find(i => i.projectID === projectID))
          }
        } else {
          data.projects = [projects.find(i => i.projectID === projectID)]
          data.stations[projectID] = {
            projObj: stationData,
            images: images
          }
        }
      } else {
        if (offlineData) {
          data.projects = JSON.parse(offlineData).projects
          data.stations = JSON.parse(offlineData).stations
          if (projectID && projectID.length) {
            if (!data.stations[projectID]) {
              data.stations[projectID] = {
                projObj: stationData,
                images: images
              }
            }
            if (!data.projects.some(i => i.projectID === projectID)) {
              data.projects.push(projects.find(i => i.projectID === projectID))
            }
          }
        } else {
          if (projectID && projectID.length) {
            data.projects = [projects.find(i => i.projectID === projectID)]
            data.stations[projectID] = {
              projObj: stationData,
              images: images
            }
          }
        }
      }
      console.log("OFFLINE DATA", data)
      await AsyncStorage.setItem('offlineData', JSON.stringify(data));
      await AsyncStorage.getItem('offlineAction') === null && await AsyncStorage.setItem('offlineAction', JSON.stringify([]));
    } else {
      const offlineAction = JSON.parse(await AsyncStorage.getItem('offlineAction'));
      if (offlineAction && offlineAction.length) {
        await handleSyncData();
      }
      
    }
    console.log("APPSTATE", appState)
  }

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      handleOffline(state)
    });
    return () => {
      unsubscribe();
    } 
  }, [appState])


  const getRowFromPixels = (pixels) => {
    const oneRow = deviceHeight / 844;
    return Math.round(pixels * oneRow);
  };

  return (
    <GlobalContext.Provider
      value={{
        appState,
        authState,
        userEmail,
        userEmailRef,
        projectID,
        firstName,
        lastName,
        deviceHeight,
        deviceWidth,
        stationID,
        aaID,
        orientation,
        buffering,
        bufferProgress,
        profilePicture,
        logo,
        projectName,
        locationQueue,
        keyboardVisible,
        popupMsgState,
        clearPopupState,
        projectClient,
        showBufferProgress,
        showJoinOrg,
        inviteOrgCode,
        inviteOrgName,
        orgJoined,
        orgCode,
        orgName,
        orgTier,
        orgs,
        projects,
        isConnected,
        stationData,
        images,
        updateStations,
        setImages,
        setStationData,
        setProjects,
        setOrgs,
        setOrgTier,
        setOrgName,
        setOrgCode,
        setOrgJoined,
        setInviteOrgCode,
        setInviteOrgName,
        setShowJoinOrg,
        setShowBufferProgress,
        setProjectClient,
        setClearPopupState,
        setPopupMsgState,
        setKeyboardVisible,
        setLocationQueue,
        setProjectName,
        setLogo,
        setProfilePicture,
        setBufferProgress,
        setBuffering,
        setAAID,
        setStationID,
        setAppState,
        setFirstName,
        setLastName,
        setProjectID,
        setAuthState,
        setUserEmail,
        getPixelsFromRow,
        getRowFromPixels,
        getResponsiveHeight,
        getResponsiveWidth
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
