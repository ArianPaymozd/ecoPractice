import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions, Keyboard, StatusBar } from 'react-native';
import * as Linking from 'expo-linking';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from './Config';
import { getProjects } from './ecosphere/helpers/fetchHelpers';
import { Gesture } from 'react-native-gesture-handler';
import * as Device from 'expo-device';
import { KeyboardEvent } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectAppState, selectOrientation, selectBuffering, selectBufferProgress, selectShowBufferProgress, selectPopupMsgState, selectKeyboardVisible, selectClearPopupState, selectShowJoinOrg, selectIsConnected, selectSyncing, selectCurSyncing, selectShowOfflineMessage, selectOfflinePopupClosed, selectNavBarHeight, replaceOrientation, showKeyboard, hideKeyboard, replacePopupMsg, triggerPopupMsgClear, openJoinOrg, disconnected, connected, startSync, displayOfflineMessage, hideOfflineMessage, openOfflinePopup, replaceNavBarHeight } from './slices/globalValuesSlice';
import { replaceInviteOrgCode, replaceInviteOrgName, replaceInviteRole, selectInviteOrgCode, selectInviteOrgName, selectInviteRole, selectLogo, selectOrg, selectOrgCode, selectOrgJoined, selectOrgName, selectOrgs, selectRoles } from './slices/orgDataSlice';
import { selectPermissions, selectUserPermissions } from './slices/permissionsSlice';

const GlobalContext = React.createContext();

export function useUniversalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  // const [org, setOrg] = useState({});
  const [userRole, setUserRole] = useState({});
  // const [roles, setRoles] = useState([]);
  const [userEmail, setUserEmail] = useState('');
  const userEmailRef = useRef(null);
  userEmailRef.current = userEmail;
  const [authState, setAuthState] = useState('');
  const [projectID, setProjectID] = useState('');
  const [projectClient, setProjectClient] = useState('');
  const [stationID, setStationID] = useState('');
  const [docID, setDocID] = useState('');
  const [aaID, setAAID] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [profilePicture, setProfilePicture] = useState('');
  // const [logo, setLogo] = useState('');
  const [projectName, setProjectName] = useState('');
  const [locationQueue, setLocationQueue] = useState([]);
  // const [inviteOrgCode, setInviteOrgCode] = useState(null);
  // const [inviteOrgName, setInviteOrgName] = useState('');
  // const [inviteRole, setInviteRole] = useState(null);
  // const [orgJoined, setOrgJoined] = useState(false);
  // const [orgCode, setOrgCode] = useState('');
  // const [orgName, setOrgName] = useState('');
  const [orgTier, setOrgTier] = useState(0);
  // const [orgs, setOrgs] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stationData, setStationData] = useState([]);
  const [images, setImages] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [transferRequests, setTransferRequests] = useState([]);
  const [forms, setForms] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [docUserState, setDocUserState] = useState("creator");
  const [docsSurveyVersion, setDocsSurveyVersion] = useState(null);
  const [isTablet, setIsTablet] = useState(Device.deviceType === 2);

  const appState = useSelector(selectAppState);
  const orientation = useSelector(selectOrientation);
  const buffering = useSelector(selectBuffering);
  const showBufferProgress = useSelector(selectShowBufferProgress);
  const bufferProgress = useSelector(selectBufferProgress);
  const keyboardVisible = useSelector(selectKeyboardVisible);
  const popupMsgState = useSelector(selectPopupMsgState);
  const clearPopupState = useSelector(selectClearPopupState);
  const showJoinOrg = useSelector(selectShowJoinOrg);
  const isConnected = useSelector(selectIsConnected);
  const syncing = useSelector(selectSyncing);
  const curSyncing = useSelector(selectCurSyncing);
  const showOfflineMessage = useSelector(selectShowOfflineMessage);
  const offlinePopupClosed = useSelector(selectOfflinePopupClosed);
  const navBarHeight = useSelector(selectNavBarHeight);

  const org = useSelector(selectOrg)
  const roles = useSelector(selectRoles)
  const logo = useSelector(selectLogo)
  const inviteOrgCode = useSelector(selectInviteOrgCode)
  const inviteOrgName = useSelector(selectInviteOrgName)
  const inviteRole = useSelector(selectInviteRole)
  const orgJoined = useSelector(selectOrgJoined)
  const orgCode = useSelector(selectOrgCode)
  const orgName = useSelector(selectOrgName)
  const orgs = useSelector(selectOrgs)

  const permissions = useSelector(selectPermissions)
  const userPermission = useSelector(selectUserPermissions)

  const dispatch = useDispatch();


  const refreshGestureRef = useRef(Gesture.Pan())

  const appMap = {
    0: "ecoSphere",
    1: "ecoSnap",
    2: "ecoDocs",
  }

  let deviceHeight = Dimensions.get('screen').height - (Dimensions.get('screen').height -( Dimensions.get('window').height + StatusBar.currentHeight));
  let deviceWidth = Dimensions.get('screen').width;

  const getResponsiveHeight = (height) => {
    const tabletScale = orientation === "landscape" 
    ? 768 / 390 
    : 1024 / 844;
    const percent = orientation === "landscape" 
    ? height / 390 
    : height / 844;

    let res = deviceHeight * percent;
    if (Device.deviceType === 2) {
      res = res * tabletScale;
    }
    return res;
  };

  const getResponsiveWidth = (width) => {
    const tabletScale = orientation === "portrait" 
    ? 768 / 390 
    : 1024 / 844;
    const percent = orientation === "portrait" 
    ? width / 390 
    : width / 844;


    let res = deviceHeight * percent;
    console.log('DEVICE TYPE', Device.deviceType)
    if (Device.deviceType === 2) {
      res = res * tabletScale;
    }
    return deviceWidth * percent;
  };

  const getResponsiveTabletHeight = (height) => {
    const percent = height / 1024;
    return deviceHeight * percent;
  }

  const getResponsiveTabletWidth = (width) => {
    const percent = width / 768;
    return deviceWidth * percent;
  }

  function timeConverter(timestamp) {
    const date = new Date(timestamp*1000);

    // Extract date components
    const year = date.getFullYear();
    const month = date.getMonth() + 1; // Month is zero-based, so we add 1
    const day = date.getDate();

    // Extract time components
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    // Format the date and time as needed
    const formattedDate = `${month}/${day}/${year}`;
    const formattedTime = `${hours > 12 ? hours - 12 : hours}:${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds} ${hours >= 12 ? 'PM' : 'AM'}`;

    // Return formatted date and time
    return { date: formattedDate, time: formattedTime };
  }

  useEffect(() => {
    if (appState === 0) return
    dispatch(replacePopupMsg({ message: `Switched app to ${appMap[appState]}`, success: true }));
    dispatch(triggerPopupMsgClear())
  }, [appState])

  useEffect(() => {
    const navBar = Dimensions.get('screen').height -( Dimensions.get('window').height + StatusBar.currentHeight)
    dispatch(replaceNavBarHeight(navBar))
    deviceHeight = Dimensions.get('screen').height - navBar
    const dim = Dimensions.addEventListener('change', () => {
      const dim = Dimensions.get('screen');
      dispatch(replaceOrientation(dim.width >= dim.height ? 'landscape' : 'portrait'));
      if (dim.width > dim.height) {
        const navBar = Dimensions.get('screen').width -( Dimensions.get('window').width + StatusBar.currentHeight)
        deviceHeight = Dimensions.get('screen').height;
        deviceWidth = Dimensions.get('screen').width - navBar;
      } else {
        const navBar = Dimensions.get('screen').height -( Dimensions.get('window').height + StatusBar.currentHeight)
        deviceHeight = Dimensions.get('screen').height - navBar;
        deviceWidth = Dimensions.get('screen').width;
      }
    });

    const keyboardShowListener = Keyboard.addListener('keyboardWillShow', () => {
      dispatch(showKeyboard());
    });
    const keyboardHideListener = Keyboard.addListener('keyboardWillHide', () => {
      dispatch(hideKeyboard());
    });
    return () => {
      dim.remove();
      keyboardShowListener.remove();
      keyboardHideListener.remove();
    };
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
      const { o, oN, u, r } = queryParams;
      if (!authState || !orgs.length || orgs.some((org) => org.orgCode === o)) return;
      if (u !== userEmailRef.current) return;
      dispatch(replaceInviteOrgName(oN));
      dispatch(replaceInviteOrgCode(o));
      dispatch(openJoinOrg());
      dispatch(replaceInviteRole(parseInt(r)));
    }

    // Listen for incoming links
    const unsubscribe = Linking.addEventListener('url', handleDeepLink);

    // Handle deep link if app was closed
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    // Cleanup
    return () => {
      unsubscribe.remove();
    };
  }, [authState, JSON.stringify()]);

  const removeDuplicates = async (arr) => {
    const used = {};
    const uniqueArray = [];
    for (const item of arr) {
      if (used[item.stationID] && used[item.stationID][item.date] && used[item.stationID][item.date][item.dir] === true)
        continue;
      used[item.stationID] = {
        ...used[item.stationID],
        [item.date]:
          used[item.stationID] ?
            {
              ...used[item.stationID][item.date],
              [item.dir]: true,
            }
          : {
              [item.dir]: true,
            },
      };
      uniqueArray.push(item);
    }
    return uniqueArray;
  };

  const updateStations = async (passedProjectID = projectID, renew = false, connected = isConnected) => {
    let data;
    let stationsJson;
    let stations = [];
    let images = [];
    if (connected) {
      data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/get-stations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify({
          projectID: passedProjectID,
        }),
      });
      stationsJson = await data.json();
      stations = stationsJson.stations.filter(i => i.archived !== true)
      images = stationsJson.images.filter((i) => i => i.archived !== true)
      if (renew) {
        for (const image of images) {
          const expiration = parseInt(image.imageLink.split('Expires=')[1].split('&')[0]);
          if (Date.now() / 1000 > expiration) {
            await fetch(`${Config.ECOSNAP_SERVER}/api/image/renew`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
              },
              body: JSON.stringify(image),
            });
          }
        }
        data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/get-stations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            projectID: passedProjectID,
          }),
        });
        stationsJson = await data.json();
        stations = stationsJson.stations.filter(i => i.archived !== true)
        images = stationsJson.images.filter((i) => i => i.archived !== true)
      }
    } else {
      const offlineData = await AsyncStorage.getItem('offlineData');

      data = JSON.parse(offlineData).assets[passedProjectID];
      stations = data ? data.stations.filter((i) => i.archived !== true) : [];
      images =
        data ?
          data.images.filter((i) => i.archived !== true)
        : [];
    }
    setStationData(stations);
    setImages(images);
    return {stations, images};
  };

  const handleOffline = async (state) => {
    if (!state.isConnected) {
      dispatch(disconnected());
      const offlineData = await AsyncStorage.getItem('offlineData');
      if (!offlineData && !offlinePopupClosed) {
        dispatch(displayOfflineMessage());
      }
      let data = {
        projects: [],
        assets: {},
        permissions: {},
      };
      if (appState === 1) {
        if (offlineData !== null) {
          data.projects = JSON.parse(offlineData).projects;
          data.assets = JSON.parse(offlineData).assets;
          if (!data.assets[projectID]) {
            data.assets[projectID] = {
              stations: stationData,
              images: images,
            };
          }
          if (!data.projects.some((i) => i.projectID === projectID)) {
            data.projects.push(projects.find((i) => i.projectID === projectID));
          }
        } else {
          data.projects = [projects.find((i) => i.projectID === projectID)];
          data.assets[projectID] = {
            stations: stationData,
            images: images,
          };
        }
      } else {
        if (offlineData !== null) {
          data.projects = JSON.parse(offlineData).projects;
          data.assets = JSON.parse(offlineData).assets;
          if (projectID && projectID.length) {
            if (!data.assets[projectID]) {
              data.assets[projectID] = {
                stations: stationData,
                images: images,
              };
            }
            if (!data.projects.some((i) => i.projectID === projectID)) {
              const curProject = projects.find((i) => i.projectID === projectID);
              data.projects.push(curProject);
            }
          }
        } else {
          if (projectID && projectID.length > 0) {
            data.projects = [projects.find((i) => i.projectID === projectID)];
            data.assets[projectID] = {
              stations: stationData,
              images: images,
            };
          }
        }
      }
      data.permissions = permissions;
      setProjects(data.projects);
      setFiltered(data.projects);
      await AsyncStorage.setItem('offlineData', JSON.stringify(data));
      (await AsyncStorage.getItem('offlineAction')) === null &&
        (await AsyncStorage.setItem('offlineAction', JSON.stringify([])));
    } else {
      dispatch(connected());
      const offlineAction = JSON.parse(await AsyncStorage.getItem('offlineAction'));
      if (offlineAction && offlineAction.length) {
        dispatch(startSync())
      } else {
        if (orgCode.length) {
          const projectsArr = await getProjects(orgCode);
          setProjects(projectsArr);
          setFiltered(projectsArr);
          projectID && projectID.length && (await updateStations(projectID, false, true));
        }
        (await AsyncStorage.getItem('offlineAction')) !== null && (await AsyncStorage.removeItem('offlineAction'));
        (await AsyncStorage.getItem('offlineData')) !== null && (await AsyncStorage.removeItem('offlineData'));
        dispatch(openOfflinePopup());
        dispatch(hideOfflineMessage());
      }
    }
  };

  const handleDeleteAssociatedRequests = async (id) => {
    try {
      let deleted = false
      for (const org of orgs) {
        const requestsData = await fetch(`${Config.ECOSPHERE_SERVER}/api/merge/org-requests`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ orgCode: org.orgCode }),
        });
        const requests = await requestsData.json();
        if (
          requests &&
          requests.length
        ) {
          for (const request of requests) {
            if (request.projectID === id || request.assetID === id || request.newAssetID === id || request.newProjectID === id) {
              await fetch(`${Config.ECOSPHERE_SERVER}/api/merge/remove-request`, {
                method: 'POST',
                headers: {
                  Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
              });
              deleted = true
            }
          }
        }
      }
      return deleted
    } catch (error) {
      console.error(error);
    }
  }


const useKeyboard = (respond = true) => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    function onKeyboardDidShow(e) { // Remove type here if not using TypeScript
      setKeyboardHeight(e.endCoordinates.height);
    }

    function onKeyboardDidHide() {
      setKeyboardHeight(0);
    }

    const showSubscription = Keyboard.addListener('keyboardWillShow', onKeyboardDidShow);
    const hideSubscription = Keyboard.addListener('keyboardWillHide', onKeyboardDidHide);
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return keyboardHeight;
};

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      handleOffline(state);
    });
    return () => {
      unsubscribe();
    };
  }, [appState, orgCode]);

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
        syncing,
        curSyncing,
        filtered,
        showOfflineMessage,
        refreshGestureRef,
        navBarHeight,
        permissions,
        roles,
        org,
        userRole,
        userPermission,
        transferRequests,
        docID,
        forms,
        surveys,
        docUserState,
        inviteRole,
        docsSurveyVersion,
        isTablet,
        setIsTablet,
        setDocsSurveyVersion,
        setDocUserState,
        setSurveys,
        setForms,
        setDocID,
        setTransferRequests,
        setUserRole,
        setFiltered,
        updateStations,
        setImages,
        setStationData,
        setProjects,
        setOrgTier,
        setProjectClient,
        setLocationQueue,
        setProjectName,
        setProfilePicture,
        setAAID,
        setStationID,
        setFirstName,
        setLastName,
        setProjectID,
        setAuthState,
        setUserEmail,
        getPixelsFromRow,
        getRowFromPixels,
        getResponsiveHeight,
        getResponsiveWidth,
        handleDeleteAssociatedRequests,
        timeConverter,
        useKeyboard,
        getResponsiveTabletHeight,
        getResponsiveTabletWidth,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
