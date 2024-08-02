import React, { useContext, useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../Context';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const [showLoading, setShowLoading] = useState(true);


  return (
    <GlobalContext.Provider
      value={{
        showLoading, setShowLoading

      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
