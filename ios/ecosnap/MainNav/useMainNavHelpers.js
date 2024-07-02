import { StyleSheet} from 'react-native';
import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';

import { useEffect } from 'react';

const useMainNavHelpers = () => {
  const {
    setOmnibarSelectionState,
    omnibarSelectionState,
    getStations,
    setCurImages,
    setCurStation,
    setDate1,
  } = useGlobalState();
  
  const { 
    isConnected, 
    stationID, 
    getResponsiveHeight,
    getRsponsiveWidth,
    updateStations,
    projectID
  } = useUniversalState();

// CONTEXT VALUES




// STATE VALUES




// REFS




// CONSTANTS





// ANIMATIONs





// useEffects
  useEffect(() => {
    handleOffline(isConnected);
  }, [isConnected]);





// FUNCTIONS
  




// HANDLERS
  const handleOffline = async (state) => {
    if (!state) {
      if (omnibarSelectionState === 'gallery' || omnibarSelectionState === 'upload') {
        return;
      }
      const {stations, images} = await updateStations(projectID);
      const cur = stations.find((station) => station.stationID === stationID);
      const curImgs = images.filter((image) => image.stationID === stationID);
      if (stationID && curImgs.length) {
        setCurStation(cur);
        setCurImages(curImgs);
        setDate1(curImgs[0].date);
        setOmnibarSelectionState('gallery');
      }
    }
  };
  


const styles = StyleSheet.create({
    project: {
      height: getResponsiveHeight(100),
      margin: getResponsiveHeight(10),
      marginTop: getResponsiveHeight(50),
      borderWidth: 1,
      padding: getResponsiveHeight(10),
    },
    assetButtonContainer: {
      display: 'flex',
      flexDirection: 'row',
    },
  
    mainNavBar: {
      borderTopRightRadius: 14,
      borderTopLeftRadius: 14,
      zIndex: 15,
      backgroundColor: '#2A2A2A',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    leavePopup: {
      borderRadius: 7,
      backgroundColor: '#1E1E1E',
    },
    leavePopupBodyText: {
      fontFamily: 'Poppins-Regular',
      color: '#F1F1F1',
    },
    leavePopupCancel: {
      borderColor: '#5d5d5d',
      borderWidth: 1.5,
      borderRadius: 9999,
      alignItems: 'center',
    },
    leavePopupBtn: {
      borderRadius: 9999,
      backgroundColor: '#cf6679',
      alignItems: 'center',
      justifyContent: 'center',
    },
    leavePopupBtnText: {
      fontFamily: 'Poppins-Bold',
      color: '#f1f1f1',
    },
  });




    return {
        styles
    }
}

export default useMainNavHelpers;