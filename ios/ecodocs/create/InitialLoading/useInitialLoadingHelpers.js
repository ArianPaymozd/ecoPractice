import { useEffect } from "react";
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";

const useInitialLoadingHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    showLoading, setShowLoading,
    setForms,
    setDocInfo,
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
      if (docID.length) {
        const template = await getTemplate(docID)
        setDocInfo(template)
        setShowCanvas(true)
        setShowLoading(false)
      } else {
        const templates = await getTemplates()
        console.log("TEMPLATES", templates)
        setForms(templates)
        setShowTemplatePage(true)
        setShowLoading(false)
      }
    } catch (error) {
      console.log(error)
      setShowTemplatePage(true)
      setShowLoading(false)
    }
  }
  
  
  
  
      return {
      }
  }
  
  export default useInitialLoadingHelpers;