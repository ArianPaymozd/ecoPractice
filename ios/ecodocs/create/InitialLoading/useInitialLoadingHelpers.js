import { useEffect, useState } from "react";
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";
import { useDispatch } from "react-redux";
import { replaceDocInfo, replaceElements, replaceShownPages, replaceSurveyElements, replaceSurveyInfo, replaceTags, replaceVersions } from "../../slices/docsDataSlice";
import * as ImagePicker from 'expo-image-picker';
import { replaceForms, replaceSurveys } from "../../../slices/globalDataSlice";

const useInitialLoadingHelpers = () => {

  // CONTEXT VALUES
  const {
    showLoading, setShowLoading,
    setUserState,
    mostUsedTags, setMostUsedTags,
    showTemplatePage, setShowTemplatePage,
    shoeCanvas, setShowCanvas,
    setModalDocID,
  } = useGlobalState()
  const {
    docID,
    projectID,
    userEmail,
    docUserState,
    docsSurveyVersion
  } = useUniversalState()
  const {
    getTemplate,
    getTemplates,
    getSurveys,
    getSurvey,
    getProjectTags,
    getVersions,
    getMostUsedTags,
    getShowPages,
    getFormVersion,
  } = useFetchHelpers()
  
  const dispatch = useDispatch()
  
  
  
  // STATE VALUES
  const [loadState, setLoadState] = useState(0)
  
  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    handleLoad()
  }, [])
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleLoad = async () => {
    try {
      const interval = setInterval(() => {
        setLoadState(prev => prev + 1)
      }, 250) 
      const surveys = await getSurveys(projectID)
      dispatch(replaceSurveys(surveys))
      const mostUsed = await getMostUsedTags()
      setMostUsedTags(mostUsed)
      const tags = await getProjectTags()
      const shownPages = await getShowPages()
      dispatch(replaceShownPages(shownPages))
      dispatch(replaceTags(tags))
      if (docID.length) {
        const versions = await getVersions(docID)
        dispatch(replaceVersions(versions))
        const {template, elements} = await getTemplate(docID)
        dispatch(replaceElements(elements))
        dispatch(replaceDocInfo(template))
        setModalDocID(docID)
        const foundSurvey = surveys.find(i => i.surveyID === docsSurveyVersion)
        console.log("FOUND SURVEY", foundSurvey, docsSurveyVersion)
        if (foundSurvey && foundSurvey !== undefined && docUserState === "consumer") {
          const perms = await ImagePicker.requestMediaLibraryPermissionsAsync()
          const camPerms = await ImagePicker.requestCameraPermissionsAsync()
          const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
          const camAllowed = await ImagePicker.getCameraPermissionsAsync()
          dispatch(replaceSurveyInfo(foundSurvey))
          const {survey, elements} = await getSurvey(docID, foundSurvey.versionID, foundSurvey.userEmail)
          const {elements: formElements} = await getFormVersion(docID, foundSurvey.versionID)
          dispatch(replaceElements(formElements))
          dispatch(replaceSurveyElements(elements))
          setUserState(1)
          setShowLoading(false)
          return
        }
        setShowCanvas(true)
        setShowLoading(false)
      } else {
        const templates = await getTemplates()
        dispatch(replaceForms(templates))
        clearInterval(interval)
        setLoadState(100)
        setTimeout(() => {
          setShowTemplatePage(true)
          setShowLoading(false)
        }, 500)
      }
    } catch (error) {
      console.log(error)
      setTimeout(() => {
        setShowTemplatePage(true)
        setShowLoading(false)
      }, 500)
    }
  }
  
  
  
  
      return {
        loadState, setLoadState,
      }
  }
  
  export default useInitialLoadingHelpers;