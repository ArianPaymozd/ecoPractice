import React, { useContext, useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../Context';
import useFetchHelpers from './useFetchHelpers';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const {
    setForms,
    forms,
  } = useUniversalState();
  const {
    updateForm,
    getTemplates,
  } = useFetchHelpers();
  
  const [showLoading, setShowLoading] = useState(true);
  const [showLeaving, setShowLeaving] = useState(false);
  const [docInfo, setDocInfo] =  useState({});
  const [elements, setElements] = useState([]);
  const [tags, setTags] = useState([]);
  const [versions, setVersions] = useState([])
  const [surveyInfo, setSurveyInfo] = useState({});
  const [surveyElements, setSurveyElements] = useState([]);
  const [populateModal, setPopulateModal] = useState(false)
  const [mostUsedTags, setMostUsedTags] = useState(false)
  const [shownPages, setShownPages] = useState({})
  const [userState, setUserState] = useState(0)


  const handleFavoriteTemplate = async (formID, status) => {
    await updateForm(formID, 'favorite', !status)
    const templates = await getTemplates()
    setForms(templates)
    return templates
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
        elements, setElements,
        populateModal, setPopulateModal,
        surveyInfo, setSurveyInfo,
        surveyElements, setSurveyElements,
        userState, setUserState,
        tags, setTags,
        versions, setVersions,
        mostUsedTags, setMostUsedTags,
        shownPages, setShownPages,

        

        handleFavoriteTemplate,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
