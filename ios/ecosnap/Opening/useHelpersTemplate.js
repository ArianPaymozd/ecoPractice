import { useUniversalState } from "../../Context";
import { useGlobalState } from "../Context";


const useOpeningHelpers = () => {

// CONTEXT VALUES
  const {
    setOmnibarSelectionState,
    setUploadState,
    setSelectUploadStation,
    setUploadProjectID,
    setShowMainNav,
  } = useGlobalState();
  
  const { 
    stationID
  } = useUniversalState();




// STATE VALUES




// REFS




// CONSTANTS





// ANIMATIONs





// useEffects





// FUNCTIONS  
  const setPage = (uploadState) => {
    setUploadState(uploadState);
    setUploadProjectID(stationID);
    setSelectUploadStation(false);
    setOmnibarSelectionState('upload');
    setShowMainNav(false);
  };
  




// HANDLERS
  





    return {
      setPage
    }
}

export default useOpeningHelpers;