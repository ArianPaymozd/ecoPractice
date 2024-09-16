import { useEffect, useState } from "react";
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
const [loadState, setLoadState] = useState(0);




// REFS




// CONSTANTS





// ANIMATIONs





// useEffects
useEffect(() => {
  setUploadState("auto");
  setUploadProjectID(stationID);
  setSelectUploadStation(false);
  setShowMainNav(false);
  setOmnibarSelectionState('upload');
}, [])





// FUNCTIONS  
  




// HANDLERS
  





    return {
      loadState
    }
}

export default useOpeningHelpers;