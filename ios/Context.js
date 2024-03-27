import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions, Keyboard } from 'react-native';
import * as Linking from 'expo-linking';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const [isConnected, setIsConnected] = useState(false);
  const [stationData, setStationData] = useState([]);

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

  const handleSyncData = async () => {
    const offlineData = await AsyncStorage.getItem('offlineData');
    const offlineAction = await AsyncStorage.getItem('offlineAction');
    if (offlineAction.length) {
      for (const action of offlineAction) {
        const {action, projectID, stationID} = action
        
      }
    }
  
  }

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log("CONNECTION", state.isConnected);
      setIsConnected(false);
      if (appState === 1) {
        const data = {
          [projectID]: stationData
        }
        AsyncStorage.setItem('offlineData', JSON.stringify(data));
        console.log("OFFLINE DATA SAVED", data);
      } else {
        AsyncStorage.setItem('offlineData', JSON.stringify({}));
      }
      AsyncStorage.setItem('offlineAction', JSON.stringify([]));
    });
    return () => {
      unsubscribe();
    } 
  }, [])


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
