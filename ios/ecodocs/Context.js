import React, { useContext, useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../Context';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {

  return (
    <GlobalContext.Provider
      value={{
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
