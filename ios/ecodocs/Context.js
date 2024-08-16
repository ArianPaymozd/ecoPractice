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


  const handleFavoriteTemplate = async (formID, status) => {
    await updateForm(formID, 'favorite', !status)
    const templates = await getTemplates()
    setForms(templates)
  }

  useEffect(() => {
    if (docInfo.docID) {
      const form = forms.find(form => form.formID === docInfo.docID)
      setDocInfo(form)
    }
  }, [JSON.stringify(forms)]);


  return (
    <GlobalContext.Provider
      value={{
        showLoading, setShowLoading,
        showLeaving, setShowLeaving,
        docInfo, setDocInfo,
        forms, setForms,


        handleFavoriteTemplate,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
