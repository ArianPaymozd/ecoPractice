import React, { useContext, useEffect, useRef, useState } from 'react';
import { useUniversalState } from '../Context';
import { createFetchHelpers } from './useFetchHelpers';
import { useDispatch, useSelector } from 'react-redux';
import { selectCustomEvery, selectCustomFrequency, selectShowReassign, selectShowCustomRepeat, selectSelectedRepeat, selectShowRepeatSelection, selectIsFocused, selectFilteredAssignees, selectAssigneeSearch, selectShowAssign, selectShowAssignPopup, selectAssignList, selectShowVersionSelection, selectSelectedVersion, replaceDocInfo, selectClearedElements, selectDocInfo, selectElements, selectPreviewElements, selectShownPages, selectSurveyElements, selectSurveyInfo, selectTags, selectVersions } from './slices/docsDataSlice';
import { replaceForms } from '../slices/globalDataSlice';
import { Keyboard } from 'react-native';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const {
    forms,
  } = useUniversalState();
  
  // const [docInfo, setDocInfo] =  useState({});
  // const [elements, setElements] = useState([]);
  // const [tags, setTags] = useState([]);
  // const [versions, setVersions] = useState([])
  // const [surveyInfo, setSurveyInfo] = useState({});
  // const [surveyElements, setSurveyElements] = useState([]);
  // const [shownPages, setShownPages] = useState({})
  // const [previewElements, setPreviewElements] = useState(null)
  // const [clearedElements, setClearedElements] = useState(null)
  const [showLoading, setShowLoading] = useState(true);
  const [showLeaving, setShowLeaving] = useState(false);
  const [populateModal, setPopulateModal] = useState(false)
  const [mostUsedTags, setMostUsedTags] = useState(false)
  const [userState, setUserState] = useState(0)
  const [showPreviewMode, setShowPreviewMode] = useState(false)
  const [fromModal, setFromModal] = useState(false)
  const [cameFromModal, setCameFromModal] = useState(false)
  const [clearElements, setClearElements] = useState(false)
  const [replaceText, setReplaceText] = useState(false)
  const [replacedText, setReplacedText] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [showTemplatePage, setShowTemplatePage] = useState(false)
  const [showCanvas, setShowCanvas] = useState(false)
  const [showDocs, setShowDocs] = useState(false)
  const [modalDocID, setModalDocID] = useState(null)

  const dispatch = useDispatch()

  const docInfo = useSelector(selectDocInfo)
  const surveyInfo = useSelector(selectSurveyInfo)
  const elements = useSelector(selectElements)
  const surveyElements = useSelector(selectSurveyElements)
  const tags = useSelector(selectTags)
  const versions = useSelector(selectVersions)
  const shownPages = useSelector(selectShownPages)
  const previewElements = useSelector(selectPreviewElements)
  const clearedElements = useSelector(selectClearedElements)
  const showVersionSelection = useSelector(selectShowVersionSelection)
  const selectedVersion = useSelector(selectSelectedVersion)
  const assignList = useSelector(selectAssignList)
  const showAssignPopup = useSelector(selectShowAssignPopup)
  const showAssign = useSelector(selectShowAssign)
  const assigneeSearch = useSelector(selectAssigneeSearch)
  const filteredAssignees = useSelector(selectFilteredAssignees)
  const isFocused = useSelector(selectIsFocused)
  const showRepeatSelection = useSelector(selectShowRepeatSelection)
  const selectedRepeat = useSelector(selectSelectedRepeat)
  const showCustomRepeat = useSelector(selectShowCustomRepeat)
  const showReassign = useSelector(selectShowReassign)
  const customFrequency = useSelector(selectCustomFrequency)
  const customEvery = useSelector(selectCustomEvery)




  const fetchHelpers = createFetchHelpers({
    setForms: (f) => dispatch(replaceForms(f)),
    forms
  });

  const handleFavoriteTemplate = async (formID, status) => {
    await fetchHelpers.updateForm(formID, 'favorite', !status)
    const templates = await fetchHelpers.getTemplates()
    dispatch(replaceForms(templates))
    return templates
  }

  useEffect(() => {
    if (docInfo && docInfo.docID) {
      const form = forms.find(form => form.formID === docInfo.docID)
      dispatch(replaceDocInfo(form))
    }
  }, [JSON.stringify(forms)]);

  useEffect(() => {
    if (showLeaving) {
      Keyboard.dismiss()
    }
  }, [showLeaving])

  return (
    <GlobalContext.Provider
      value={{
        showModal, setShowModal,
        showTemplatePage, setShowTemplatePage,
        showCanvas, setShowCanvas,
        showDocs, setShowDocs,
        modalDocID, setModalDocID,
        showLoading, setShowLoading,
        showLeaving, setShowLeaving,
        docInfo,
        elements,
        populateModal, setPopulateModal,
        surveyInfo,
        surveyElements,
        userState, setUserState,
        tags,
        versions,
        mostUsedTags, setMostUsedTags,
        shownPages,
        showPreviewMode, setShowPreviewMode,
        fromModal, setFromModal,
        previewElements,
        cameFromModal, setCameFromModal,
        clearElements, setClearElements,
        clearedElements,
        replaceText, setReplaceText,
        replacedText, setReplacedText,
        showVersionSelection,
        handleFavoriteTemplate,
        selectedVersion,
        assignList,
        showAssignPopup,
        showAssign,
        assigneeSearch,
        filteredAssignees,
        isFocused,
        showRepeatSelection,
        selectedRepeat,
        showCustomRepeat,
        showReassign,
        customFrequency,
        customEvery,
        ...fetchHelpers,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
