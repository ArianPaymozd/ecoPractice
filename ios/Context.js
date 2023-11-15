import React, { useContext, useEffect, useRef, useState } from 'react';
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
  const [orientation, setOrientation] = useState("portrait")

  const deviceHeight = Dimensions.get('window').height;
  const deviceWidth = Dimensions.get('window').width;

  useEffect(() => {
    Dimensions.addEventListener("change", () => {
      const dim = Dimensions.get("window")
      setOrientation(dim.width >= dim.height ? "landscape" : "portrait") 
    })
  }, [])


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
