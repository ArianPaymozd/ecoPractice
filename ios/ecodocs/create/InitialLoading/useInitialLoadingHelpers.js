import { useEffect, useState } from "react";
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";

const useInitialLoadingHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    showLoading, setShowLoading,
    setDocInfo,
    setElements,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    setUserState,
    setTags,
    setVersions,
    mostUsedTags, setMostUsedTags,
    setShownPages
  } = useGlobalState()
  const {
    docID, setDocID,
    projectID,
    setSurveys,
    userEmail,
    docUserState,
    setForms,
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
    getShowPages 
  } = useFetchHelpers()
  const {
    showTemplatePage, setShowTemplatePage,
    shoeCanvas, setShowCanvas,
    setModalDocID,
  } = useCreateHelpers
  
  
  
  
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
      setSurveys(surveys)
      const mostUsed = await getMostUsedTags()
      setMostUsedTags(mostUsed)
      const tags = await getProjectTags()
      const shownPages = await getShowPages()
      setShownPages(shownPages)
      setTags(tags)
      if (docID.length) {
        const versions = await getVersions(docID)
        setVersions(versions)
        const {template, elements} = await getTemplate(docID)
        setElements(elements)
        setDocInfo(template)
        setModalDocID(docID)
        const foundSurvey = surveys.find(i => i.surveyID === docsSurveyVersion)
        console.log("FOUND SURVEY", foundSurvey)
        if (foundSurvey && foundSurvey !== undefined && docUserState === "consumer") {
          setSurveyInfo(foundSurvey)
          const {survey, elements} = await getSurvey(docID, foundSurvey.versionID, foundSurvey.userEmail)
          console.log("SURVEY", elements)
          setSurveyElements(elements)
          setUserState(1)
          setShowLoading(false)
          return
        }
        setShowCanvas(true)
        setShowLoading(false)
      } else {
        const templates = await getTemplates()
        setForms(templates)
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