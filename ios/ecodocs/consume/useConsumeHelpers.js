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
  } = useGlobalState()

  const {
    saveSurvey,
    getSurvey,
    completeSurvey,
  } = useFetchHelpers()
  
  
  
  
  // STATE VALUES
  const [showDaysRemaining, setShowDaysRemaining] = useState(true)
  const [showForm, setShowForm] = useState(false)
  
  
  
  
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

  const handleSave = async () => {
    await saveSurvey(surveyElements)
    let completed = true
    surveyElements.forEach((element) => {
      console.log(element)
      if (element.elementType === "singleLineText" && (!element.answer || element.answer === "" || element.answer === undefined)) {
        completed = false
      }
    })
    if (completed) {
      await completeSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
    }
    const {survey, elements} = await getSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
    setSurveyInfo(survey)
    setSurveyElements(elements)
  }
  
  
  
  
      return {
        showDaysRemaining, setShowDaysRemaining,
        showForm, setShowForm,



        handleEditInput,
        handleSave,
      }
  }
  
  export default useConsumeHelpers;