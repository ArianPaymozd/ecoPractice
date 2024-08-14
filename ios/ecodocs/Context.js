import React, { useContext, useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../Context';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const [showLoading, setShowLoading] = useState(true);
  const [showLeaving, setShowLeaving] = useState(false);
  const [docInfo, setDocInfo] =  useState({});
  const [forms, setForms] = useState([]);


  return (
    <GlobalContext.Provider
      value={{
        showLoading, setShowLoading,
        showLeaving, setShowLeaving,
        docInfo, setDocInfo,
        forms, setForms,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
