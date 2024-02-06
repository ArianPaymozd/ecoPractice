import React, { useContext, useEffect, useRef, useState } from 'react';
import { Dimensions, Keyboard } from 'react-native';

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
    // const maxObservations = 30
    // const subscription = Location.watchPositionAsync({ accuracy: 6, distanceInterval: .1 }, (pos) => {
    //   const coords = pos.coords;
    //   const latLngQueue = locationQueue
    //   if (coords.accuracy <= 20) {
    //     latLngQueue.push({ latitude: coords.latitude, longitude: coords.longitude });
    //   }
    //   if (latLngQueue.length > maxObservations) {
    //     latLngQueue.shift();
    //   }
    //   setLocationQueue(latLngQueue)
    // });
    return () => subscription.clear();
  }, []);

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };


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
