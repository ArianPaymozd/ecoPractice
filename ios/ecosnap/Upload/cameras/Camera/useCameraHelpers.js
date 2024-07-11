import { useEffect, useState } from 'react';
import * as ScreenOrientation from 'expo-screen-orientation';

const useCameraHelpers = (camera) => {

  // CONTEXT VALUES
  
  
  
  
  // STATE VALUES
  const [isLocked, setIsLocked] = useState(true);
  
  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    async function changeScreenOrientation() {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT);
      await camera.current.takePictureAsync({quality: 0, onPictureSaved: (photo) => {
        console.log(photo)
        if (photo.height > photo.width) {
          setIsLocked(true)
        } else {
          setIsLocked(false)
        }
      }})
    }
    changeScreenOrientation();

    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
    
  
  
  
  
  
      return {
        isLocked, setIsLocked
      }
  }
  
  export default useCameraHelpers;