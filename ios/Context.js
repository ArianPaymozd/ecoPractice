import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions, Keyboard, StatusBar } from 'react-native';
import * as Linking from 'expo-linking';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from './Config';
import { checkToken, getProjects } from './ecosphere/helpers/fetchHelpers';
import { Gesture } from 'react-native-gesture-handler';
import * as Device from 'expo-device';
import { KeyboardEvent } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectAppState, selectOrientation, selectBuffering, selectBufferProgress, selectShowBufferProgress, selectPopupMsgState, selectKeyboardVisible, selectClearPopupState, selectShowJoinOrg, selectIsConnected, selectSyncing, selectCurSyncing, selectShowOfflineMessage, selectOfflinePopupClosed, selectNavBarHeight, replaceOrientation, showKeyboard, hideKeyboard, replacePopupMsg, triggerPopupMsgClear, openJoinOrg, disconnected, connected, startSync, displayOfflineMessage, hideOfflineMessage, openOfflinePopup, replaceNavBarHeight, selectDocsCreateType } from './slices/globalValuesSlice';
import { replaceInviteOrgCode, replaceInviteOrgName, replaceInviteRole, selectInviteOrgCode, selectInviteOrgName, selectInviteRole, selectLogo, selectOrg, selectOrgCode, selectOrgJoined, selectOrgName, selectOrgs, selectRoles } from './slices/orgDataSlice';
import { selectPermissions, selectUserPermissions } from './slices/permissionsSlice';
import { replaceFiltered, replaceImages, replaceProjects, selectNotifications, replaceStationData, selectAaID, selectAuthState, selectDocID, selectDocsSurveyVersion, selectDocUserState, selectFiltered, selectFirstName, selectForms, selectImages, selectLastName, selectLocationQueue, selectOrgTier, selectProfilePicture, selectProjectClient, selectProjectID, selectProjectName, selectProjects, selectStationData, selectStationID, selectSurveys, selectTransferRequests, selectUserEmail, selectUserRole } from './slices/globalDataSlice';
import { replaceFoldersModel, replaceOrgsModel, replacePermissionModel, replaceProjectsModel, replaceRolesModel, replaceUserModel } from './ecosphere/LocalData/sphereSlice';
import { replaceImagesModel, replaceStationsModel } from './ecosnap/LocalData/snapSlice';
import { replaceElementsModel, replaceFormsModel, replaceMostUsedTagsModel, replaceSurveyElementsModel, replaceSurveysModel, replaceTagsModel, replaceVersionsModel } from './ecodocs/LocalData/docsSlice';
import { getStationsController } from './ecosnap/LocalData/controllers/stationController';


const GlobalContext = React.createContext();

export function useUniversalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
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
  const docsCreateType = useSelector(selectDocsCreateType)

  const userRole = useSelector(selectUserRole)
  const userEmail = useSelector(selectUserEmail)
  const userEmailRef = useRef(null)
  userEmailRef.current = userEmail
  const firstName = useSelector(selectFirstName)
  const lastName = useSelector(selectLastName)
  const profilePicture = useSelector(selectProfilePicture)
  const authState = useSelector(selectAuthState)
  const projectID = useSelector(selectProjectID)
  const projectClient = useSelector(selectProjectClient)
  const projectName = useSelector(selectProjectName)
  const stationID = useSelector(selectStationID)
  const docID = useSelector(selectDocID)
  const aaID = useSelector(selectAaID)
  const docUserState = useSelector(selectDocUserState)
  const docsSurveyVersion = useSelector(selectDocsSurveyVersion)
  const orgTier = useSelector(selectOrgTier)
  const locationQueue = useSelector(selectLocationQueue)
  const projects = useSelector(selectProjects)
  const stationData = useSelector(selectStationData)
  const images = useSelector(selectImages)
  const filtered = useSelector(selectFiltered)
  const transferRequests = useSelector(selectTransferRequests)
  const forms = useSelector(selectForms)
  const surveys = useSelector(selectSurveys)
  const notifications = useSelector(selectNotifications)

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

  const fillLocalData = async (userEmail, orgCode) => {
    const token = await AsyncStorage.getItem('token');
    await AsyncStorage.clear();
    await AsyncStorage.setItem('token', token);
    const dataJson = await fetch(`${Config.ECOSPHERE_SERVER}/api/org/local`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ orgCode, userEmail }),
    })
    const data = await dataJson.json();
    const { sphere, snap, docs } = data;
    const {
      user,
      orgs,
      roles,
      projects,
      folders,
      permissions
    } = sphere;
    const {
      stations,
      images
    } = snap;
    const {
      forms,
      elements,
      surveys,
      surveyElements,
      versions,
      tags,
      mostUsedTags,
    } = docs;
    dispatch(replaceUserModel(user));
    dispatch(replaceOrgsModel(orgs));
    dispatch(replaceRolesModel(roles));
    dispatch(replaceProjectsModel(projects));
    dispatch(replaceFoldersModel(folders));
    dispatch(replacePermissionModel(permissions));
    dispatch(replaceStationsModel(stations));
    dispatch(replaceImagesModel(images));
    dispatch(replaceFormsModel(forms));
    dispatch(replaceElementsModel(elements));
    dispatch(replaceSurveysModel(surveys));
    dispatch(replaceSurveyElementsModel(surveyElements));
    dispatch(replaceVersionsModel(versions.flat()));
    dispatch(replaceTagsModel(tags.flat()));
    dispatch(replaceMostUsedTagsModel(mostUsedTags));
  }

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
    const formattedTime = `${hours === 0 ? 12 : hours > 12 ? hours - 12 : hours}:${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds} ${hours >= 12 ? 'PM' : 'AM'}`;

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
    // let data;
    // let stationsJson;
    // let stations = [];
    // let images = [];
    // if (connected) {
    //   data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/get-stations`, {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     },
    //     body: JSON.stringify({
    //       projectID: passedProjectID,
    //     }),
    //   });
    //   stationsJson = await data.json();
    //   stations = stationsJson.stations.filter(i => i.archived !== true)
    //   images = stationsJson.images.filter((i) => i => i.archived !== true)
    //   if (renew) {
    //     for (const image of images) {
    //       const expiration = parseInt(image.imageLink.split('Expires=')[1].split('&')[0]);
    //       if (Date.now() / 1000 > expiration) {
    //         await fetch(`${Config.ECOSNAP_SERVER}/api/image/renew`, {
    //           method: 'POST',
    //           headers: {
    //             'Content-Type': 'application/json',
    //             Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //           },
    //           body: JSON.stringify(image),
    //         });
    //       }
    //     }
    //     data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/get-stations`, {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json',
    //         Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //       },
    //       body: JSON.stringify({
    //         projectID: passedProjectID,
    //       }),
    //     });
    //     stationsJson = await data.json();
    //     stations = stationsJson.stations.filter(i => i.archived !== true)
    //     images = stationsJson.images.filter((i) => i => i.archived !== true)
    //   }
    // } else {
    //   const offlineData = await AsyncStorage.getItem('offlineData');

    //   data = JSON.parse(offlineData).assets[passedProjectID];
    //   stations = data ? data.stations.filter((i) => i.archived !== true) : [];
    //   images =
    //     data ?
    //       data.images.filter((i) => i.archived !== true)
    //     : [];
    // }
    const {stations, images} = await getStationsController({projectID: passedProjectID});
    const res = {stations: [], images: []}
    const projectStations = stations?.filter((i) => i.projectID === passedProjectID && i.archived !== true);
    const projectImages = images?.filter((i) => i.projectID === passedProjectID && i.archived !== true);
    if (stations && stations.length) res.stations = stations
    if (images && images.length) res.images = images
    dispatch(replaceStationData(projectStations));
    dispatch(replaceImages(projectImages));
    return res;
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
      dispatch(replaceProjects(data.projects));
      dispatch(replaceFiltered(data.projects));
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
          dispatch(replaceProjects(projectsArr));
          dispatch(replaceFiltered(projectsArr));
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

  const syncLocalData = async () => {
    const Roles = JSON.parse(await AsyncStorage.getItem('Roles'))
    const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
    const Folders = JSON.parse(await AsyncStorage.getItem('Folders'))
    const Permissions = JSON.parse(await AsyncStorage.getItem('Permissions'))
    const Stations = JSON.parse(await AsyncStorage.getItem('Stations'))
    const Images = JSON.parse(await AsyncStorage.getItem('Images'))
    const Forms = JSON.parse(await AsyncStorage.getItem('Forms'))
    const Elements = JSON.parse(await AsyncStorage.getItem('Elements'))
    const Surveys = JSON.parse(await AsyncStorage.getItem('Surveys'))
    const SurveyElements = JSON.parse(await AsyncStorage.getItem('SurveyElements'))
    const Versions = JSON.parse(await AsyncStorage.getItem('Versions'))
    const Tags = JSON.parse(await AsyncStorage.getItem('Tags'))

    const imageUris = []
    const elementUris = []
    const surveyElementUris = []
    const versionUris = []

    const roles = Roles.filter((i) => i.offlineEdited || i._id === undefined);
    const projects = Projects.filter((i) => i.offlineEdited || i._id === undefined);
    const folders = Folders.filter((i) => i.offlineEdited || i._id === undefined);
    const permissions = Permissions.filter((i) => i.offlineEdited || i._id === undefined);
    const stations = Stations.filter((i) => i.offlineEdited || i._id === undefined);
    const images = Images.filter((i) => {
      if ((i.offlineEdited || i._id === undefined) && i.imageLink !== undefined && !i.imageLink?.startsWith('https://')) {
        imageUris.push(i);
      }
      return i.offlineEdited || i._id === undefined
    });
    const forms = Forms.filter((i) => {
      return i.offlineEdited || i._id === undefined
    });
    const elements = Elements.filter((i) => {
      if ((i.offlineEdited || i._id === undefined) && i.image !== undefined && !i.image?.startsWith('https://')) {
        elementUris.push(i);
      }
      return i.offlineEdited || i._id === undefined
    });
    const surveys = Surveys.filter((i) => i.offlineEdited || i._id === undefined);
    const surveyElements = SurveyElements.filter((i) => {
      if ((i.offlineEdited || i._id === undefined) && i.answer_image !== undefined && !i.answer_image?.startsWith('https://')) {
        surveyElementUris.push(i);
      }
      return i.offlineEdited || i._id === undefined
    });
    const versions = Versions.filter((i) => {
      if ((i.offlineEdited || i._id === undefined) && i.image !== undefined && !i.image?.startsWith('https://')) {
        versionUris.push(i);
      }
      return i.offlineEdited || i._id === undefined
    });
    const tags = Tags.filter((i) => i.offlineEdited || i._id === undefined);

    const reqBody = {
      roles,
      projects,
      folders,
      permissions,
      stations,
      images,
      forms,
      elements,
      surveys,
      surveyElements,
      versions,
      tags,
      orgCode: orgCode,
      syncVersion: org.syncVersion
    }

    await fetch(`${Config.ECOSPHERE_SERVER}/api/org/sync-local`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reqBody),
    })
    for (const image of imageUris) {
      let localUri = image.imageLink;
      let filename = localUri.split('/').pop();

      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : image;

      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append(
        'data',
        JSON.stringify({
          projectID: image.projectID,
          stationID: image.stationID,
          date: image.date,
          dir: image.dir,
        })
      );
      await fetch(`${Config.ECOSNAP_SERVER}/api/image/update-image`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData,
      });
    }
    for (const element of elementUris) {
      console.log("SYNC ELEMENTS", element)
      let localUri = element.image;
      let filename = localUri.split('/').pop();

      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : element;

      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append(
        'data',
        JSON.stringify({
          element: element,
          key: "image",
          updateSurvey: true
        })
      );
      await fetch(`${Config.ECODOCS_SERVER}/api/elements/image`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData,
      });
    }
    for (const surveyElement of surveyElementUris) {
      console.log("SYNC SURVEY ELEMENTS", surveyElement)
      let localUri = surveyElement.answer_image;
      let filename = localUri.split('/').pop();

      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : surveyElement;

      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append(
        'data',
        JSON.stringify({
          element: surveyElement,
          key: "answer_image",
        })
      );
      await fetch(`${Config.ECODOCS_SERVER}/api/surveys/image`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData,
      });
    }
    for (const version of versionUris) {
      let localUri = version.image;
      let filename = localUri.split('/').pop();

      // Infer the type of the image
      let match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1]}` : version;

      // Prepare the formData
      let formData = new FormData();
      formData.append('image', { uri: localUri, name: filename, type });
      formData.append(
        'data',
        JSON.stringify({
          version: version,
        })
      );
      await fetch(`${Config.ECODOCS_SERVER}/api/versions/update-image`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: formData,
      });
    }
    await fillLocalData(userEmail, orgCode);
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
        docsCreateType,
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
        updateStations,
        getPixelsFromRow,
        getRowFromPixels,
        getResponsiveHeight,
        getResponsiveWidth,
        handleDeleteAssociatedRequests,
        timeConverter,
        useKeyboard,
        getResponsiveTabletHeight,
        getResponsiveTabletWidth,
        fillLocalData,
        syncLocalData,
        notifications,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
