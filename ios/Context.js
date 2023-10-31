import React, { useContext, useRef, useState } from 'react';
import { Dimensions } from 'react-native';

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
  const [projectID, setProjectID] = useState('')
  const [stationID, setStationID] = useState('')
  const [aaID, setAAID] = useState('')
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;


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
        setAAID,
        setStationID,
        setAppState,
        setFirstName,
        setLastName,
        setProjectID,
        setAuthState,
        setUserEmail,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
