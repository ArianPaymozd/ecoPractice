import React, { useContext, useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../Context';
import { createFetchHelpers } from './useFetchHelpers';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const {
    setForms,
    forms,
  } = useUniversalState();
  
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
  const [showPreviewMode, setShowPreviewMode] = useState(false)
  const [fromModal, setFromModal] = useState(false)
  const [previewElements, setPreviewElements] = useState(null)
  const [cameFromModal, setCameFromModal] = useState(false)
  const [clearElements, setClearElements] = useState(false)
  const [clearedElements, setClearedElements] = useState(null)
  const [replaceText, setReplaceText] = useState(false)
  const [replacedText, setReplacedText] = useState(null)

  const fetchHelpers = createFetchHelpers({
    setForms,
    forms
  });

  const handleFavoriteTemplate = async (formID, status) => {
    await fetchHelpers.updateForm(formID, 'favorite', !status)
    const templates = await fetchHelpers.getTemplates()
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
        showPreviewMode, setShowPreviewMode,
        fromModal, setFromModal,
        previewElements, setPreviewElements,
        cameFromModal, setCameFromModal,
        clearElements, setClearElements,
        clearedElements, setClearedElements,
        replaceText, setReplaceText,
        replacedText, setReplacedText,
        handleFavoriteTemplate,
        ...fetchHelpers,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
