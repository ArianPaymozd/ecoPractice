import { useEffect, useState } from "react";
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";

const useInitialLoadingHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    showLoading, setShowLoading,
    setForms,
    setDocInfo,
    setElements
  } = useGlobalState()
  const {
    docID, setDocID,
  } = useUniversalState()
  const {
    getTemplate,
    getTemplates,
  } = useFetchHelpers()
  const {
    showTemplatePage, setShowTemplatePage,
    shoeCanvas, setShowCanvas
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
      if (docID.length) {
        const {template, elements} = await getTemplate(docID)
        console.log("TEMPLATE", template)
        console.log("ELEMENTS", elements)
        console.log("VERSION", template.currentVersion)
        setElements(elements)
        setDocInfo(template)
        setShowCanvas(true)
        setShowLoading(false)
      } else {
        const templates = await getTemplates()
        console.log("TEMPLATES", templates)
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