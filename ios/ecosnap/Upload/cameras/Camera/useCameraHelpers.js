import { useEffect } from 'react';
import * as ScreenOrientation from 'expo-screen-orientation';

const useCameraHelpers = () => {

  // CONTEXT VALUES
  
  
  
  
  // STATE VALUES
  
  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    async function changeScreenOrientation() {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT);
    }
    changeScreenOrientation();

    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
    
  
  
  
  
  
      return {
      }
  }
  
  export default useCameraHelpers;