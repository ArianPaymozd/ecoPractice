import * as Linking from 'expo-linking';
import * as FileSystem from 'expo-file-system';
// import JSZip from 'jszip';
import { useGlobalState } from '../../Context';
import { checkOrg, checkToken } from '../../helpers/fetchHelpers';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../Context';
import useInfoHelpers from '../../../useFetchHelpers';


const useLoadingScreenHelpers = () => {

  // CONTEXT VALUES
  const { 
    setPageState, 
    setHasRequest,
    setPermissions
  } = useGlobalState();
  
  const {
    orgCode,
    setOrgCode,
    setOrgs,
    setShowJoinOrg,
    setInviteOrgCode,
    setInviteOrgName,
    setUserEmail,
    userEmail,
    setFirstName,
    setLastName,
    setAuthState,
    setProfilePicture,
    setLogo,
    isConnected,
    orgs,
    setInviteRole
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()
      
      
      
      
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
        
  const getWildlifePlantZip = async () => {
    try {
      const response = await fetch(`${Config.ECODOCS_SERVER}/api/wildlife`, {
        method: 'GET',
        headers: {
          'Accept': 'application/zip',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      
      // // Create a new JSZip instance
      // const zip = new JSZip();
      
      // Load the zip file
      const zipContents = await zip.loadAsync(blob);
      
      // Find the .txt file in the zip
      const txtFile = Object.values(zipContents.files).find(file => file.name.endsWith('.txt'));
      
      if (!txtFile) {
        throw new Error('No .txt file found in the zip');
      }
      
      // Extract and read the .txt file as text
      const textContent = await txtFile.async('text');
      
      // Parse the text content as JSON to get the array
      const array = JSON.parse(textContent);
      
      console.log('Wildlife/Plant data array:', array.slice(0, 200));    

      // Write array to a JSON file in the document directory
      const filePath = FileSystem.documentDirectory + 'wildlifePlantData.json';
      await FileSystem.writeAsStringAsync(fiN.stringify(array));
      
      console.log('Wildlife/Plant data stored at:', filePath);
      
    } catch (error) {
      console.error('Error fetching wildlife zip:', error);
      throw error;
    }
  }
      
      
      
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
        if (matchToken.user.profilePicture) setProfilePicture(matchToken.user.profilePicture);
        await fillOrgInfo(matchToken.userEmail);
        await fillRoleInfo(matchToken.user.lastOrg, matchToken.userEmail);
        await fillPermissionInfo(matchToken.userEmail);
        async function handleDeepLink(event, orgs) {
          let { queryParams } = Linking.parse(event.url);
          const { o, oN, u, otp, r } = queryParams;
          if (u !== userEmail || orgs.some((org) => org.orgCode === o)) return;
          setInviteOrgName(oN);
          setInviteOrgCode(o);
          setInviteRole(parseInt(r));
          setShowJoinOrg(true);
        }
        setUserEmail(matchToken.userEmail);
        setFirstName(matchToken.user.firstName);
        setLastName(matchToken.user.lastName);
        setAuthState(true);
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
