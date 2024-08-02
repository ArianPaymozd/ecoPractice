import { useEffect } from "react";
import { useGlobalState } from "../../Context";

const useInitialLoadingHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    showLoading, setShowLoading
  } = useGlobalState()
  const {
    showTemplatePage, setShowTemplatePage,
  } = useCreateHelpers
  
  
  
  
  // STATE VALUES
  
  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    setTimeout(() => {
      setShowTemplatePage(true)
      setShowLoading(false)
    }, 2000)
  }, [])
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  
  
  
  
      return {
      }
  }
  
  export default useInitialLoadingHelpers;