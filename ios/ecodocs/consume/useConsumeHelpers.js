import { useState } from "react"
import { useGlobalState } from "../Context"
import useFetchHelpers from "../useFetchHelpers"
import { useUniversalState } from "../../Context"

const useConsumeHelpers = () => {

  // CONTEXT VALUES
  const {
    userEmail
  } = useUniversalState()
  

  const {
    showLoading, setShowLoading,
    setForms,
    setDocInfo,
    setElements,
    elements,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    setUserState,
    shownPages, setShownPages,
  } = useGlobalState()

  const {
    saveSurvey,
    getSurvey,
    completeSurvey,
    getShowPages,
    updateShowSubmitResponse,
  } = useFetchHelpers()
  
  
  
  
  // STATE VALUES
  const [showDaysRemaining, setShowDaysRemaining] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showSubmitResponse, setShowSubmitResponse] = useState(false)
  const [showDrawPage, setShowDrawPage] = useState(false)
  const [drawID, setDrawID] = useState(null)
  
  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS

  const handleEditInput = (value, elementID) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = value
      }
      return element
    })
    setSurveyElements(newElements)
  }

  const handleEditCheck = (value, elementID) => {

  }

  const handleSliderValue = (elementID, value, position) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = value
        element.position = position
      }
      return element
    })
    setSurveyElements(newElements)
  }

  const handleSave = async () => {
    let completed = true
    surveyElements.forEach((element) => {
      console.log(element)
      if (element.elementType === "singleLineText" && (!element.answer || element.answer === "" || element.answer === undefined)) {
        completed = false
      }
    })
    if (completed) {
      if (!showSubmitResponse && !shownPages["show_send_response"]) {
        console.log("HELLOOO")
        setShowSubmitResponse(true)
        return
      }
      await completeSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
      setShowSubmitResponse(false)
    }
    await saveSurvey(surveyElements)
    const {survey, elements} = await getSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
    setSurveyInfo(survey)
    setSurveyElements(elements)
  }

  const handleShowSubmitResponse = async () => {
    const status = shownPages['show_submit_response'] === true
    await updateShowSubmitResponse(!status)
    const newShown = await getShowPages()
    setShownPages(newShown)
  }

  const handleOpenDrawing = (elementID) => {
    setDrawID(elementID)
    setShowDrawPage(true)
  }
  
  
  
  
      return {
        showDaysRemaining, setShowDaysRemaining,
        showForm, setShowForm,
        showSubmitResponse, setShowSubmitResponse,
        showDrawPage, setShowDrawPage,
        drawID, setDrawID,



        handleEditInput,
        handleSave,
        handleShowSubmitResponse,
        handleOpenDrawing,
        handleSliderValue,
      }
  }
  
  export default useConsumeHelpers;