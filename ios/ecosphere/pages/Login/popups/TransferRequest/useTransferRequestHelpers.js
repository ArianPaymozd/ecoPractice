import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useGlobalState } from '../../../../Context';
import { gridArea } from '../../../../../layoutHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../../../../../Config';
import { useUniversalState } from '../../../../../Context';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;


const useTransferRequestHelpers = () => {

  // CONTEXT VALUES
  const { 
    setHasRequest, 
    hasRequest, 
    setPageState, 
    pageState 
  } = useGlobalState();
  const { 
    deviceHeight, 
    deviceWidth, 
    orgCode, 
    orgs, 
    setPopupMsgState, 
    setClearPopupState 
  } = useUniversalState();
      
      
      
      
  // STATE VALUES
  const [org, setOrg] = useState({});
  const [transfering, setTransfering] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    const curOrg = orgs.filter((org) => org.orgCode === orgCode)[0];
    setOrg(curOrg);
  }, [orgCode]);
      
      
      
      
  // FUNCTIONS
  const timeRemaining = () => {
    const remainingSeconds = Date.now() - org.transferRequests[0].time;
    const d = Math.floor(remainingSeconds / (3600 * 24));
    return d === 7 ? '1 week' : `${d} days`;
  };
        
      
      
      
      
  // HANDLERS
  const handleAcceptRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/accept`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    setHasRequest(false);
    pageState !== 3 && setPageState(3);
    setPopupMsgState({ message: `Success: Ownership Transfered`, success: true });
    setClearPopupState(true);
  };

  const handleDenyRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/deny`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    setHasRequest(false);
    pageState !== 3 && setPageState(3);
    setPopupMsgState({ message: `Success: Request Denied`, success: true });
    setClearPopupState(true);
  };




  const styles = StyleSheet.create({
    modalStyle: {
      backgroundColor: '#1E1E1E',
      borderRadius: 7,
    },
    leftBtn: {},
    rightBtn: {},
  });
      
      
  return {
    org, setOrg,
    transfering, setTransfering,




    timeRemaining,




    handleAcceptRequest,
    handleDenyRequest,



    
    styles,
  }
}
    
export default useTransferRequestHelpers;