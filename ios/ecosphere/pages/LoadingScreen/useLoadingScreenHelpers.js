import * as Linking from 'expo-linking';
import { useGlobalState } from '../../Context';
import { checkOrg, checkToken } from '../../helpers/fetchHelpers';
import { useEffect } from 'react';
import Config from '../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../Context';
import useInfoHelpers from '../../../useFetchHelpers';
import { openJoinOrg } from '../../../slices/globalValuesSlice';
import { replaceInviteOrgCode, replaceInviteOrgName, replaceInviteRole } from '../../../slices/orgDataSlice';
import { useDispatch } from 'react-redux';
import { editUserEmail, replaceAuthState, replaceEvents, replaceFirstName, replaceLastName, replaceProfilePicture } from '../../../slices/globalDataSlice';
import { replaceUser, replaceUserModel } from '../../LocalData/sphereSlice';


const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
const REACT_APP_ECOSNAP_SERVER = Config.ECOSNAP_SERVER;


const useLoadingScreenHelpers = () => {

  // CONTEXT VALUES
  const { 
    setPageState, 
  } = useGlobalState();
  
  const {
    orgCode,
    userEmail,
    isConnected,
    orgs,
    fillLocalData,
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()

  const dispatch = useDispatch();
      
      
      
      
  // STATE VALUES

      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    handleOffline();
  }, [isConnected]);
      
      
      
      
  // FUNCTIONS
  const getToken = async () => {
    const tokenString = await AsyncStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken;
  };
        
  // HANDLERS
  const handleLoad = async () => {
    AsyncStorage.getAllKeys((err, keys) => {
      AsyncStorage.multiGet(keys, (error, stores) => {
        stores.map((result, i, store) => {
          return true;
        });
      });
    });
    const token = await getToken();
    const matchToken = await checkToken(token);
    if (!matchToken.auth) {
      await AsyncStorage.removeItem('token');
      setTimeout(() => {
        setTimeout(() => {
          setPageState(1);
        }, 400);
      }, 2000);
    } else {
      setTimeout(async () => {
        await fillLocalData();
        dispatch(replaceUserModel(matchToken.user));
        if (matchToken.user.profilePicture) dispatch(replaceProfilePicture(matchToken.user.profilePicture));
        await fillOrgInfo(matchToken.userEmail);
        await fillRoleInfo(matchToken.user.lastOrg, matchToken.userEmail);
        await fillPermissionInfo(matchToken.userEmail);
        async function handleDeepLink(event, orgs) {
          let { queryParams } = Linking.parse(event.url);
          const { o, oN, u, otp, r } = queryParams;
          if (u !== userEmail || orgs.some((org) => org.orgCode === o)) return;
          dispatch(replaceInviteOrgName(oN))
          dispatch(replaceInviteOrgCode(o));
          dispatch(replaceInviteRole(parseInt(r)));
          dispatch(openJoinOrg());
        }
        const eventData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/get`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            orgCode: matchToken.user.lastOrg 
          }),
        });
        const events = await eventData.json();
        dispatch(replaceEvents(events));
        dispatch(editUserEmail(matchToken.userEmail));
        dispatch(replaceFirstName(matchToken.user.firstName));
        dispatch(replaceLastName(matchToken.user.lastName));
        dispatch(replaceAuthState(true));
        Linking.getInitialURL().then((url) => {
          if (url) handleDeepLink({ url }, orgs);
        });
        setTimeout(() => {
          if (false) {
            setPageState(2);
          } else if (false) {
            setPageState(1);
          } else {
            setPageState(3);
          }
        }, 400);
      }, 2000);
    }
  };

  const handleOffline = async () => {
    const offlineData = await AsyncStorage.getItem('offlineData');
    for (let i = 500; i >= 0; i--) {
      clearTimeout(i);
    }
    if (isConnected) {
      setTimeout(() => {
        handleLoad();
      }, 500);
    } else {
      setTimeout(() => {
        if (offlineData !== null && orgs.length) {
          setPageState(3);
        } else {
          setPageState(1);
        }
      }, 3100);
    }
  };
      
      
    return {
    }
  }
      
  export default useLoadingScreenHelpers;
