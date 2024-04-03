import { gridArea } from '../../layoutHelpers';
// import PropagateLoader from 'react-spinners/PropagateLoader';
import { useSpring, animated } from '@react-spring/native';
import * as Linking from 'expo-linking';

import { StyleSheet, Text, View } from 'react-native';

import { useGlobalState } from '../Context';
import EAAnimation from '../animations/EAAnimation';
import StripeStatusPage from './StripeStatusPage';
import { checkOrg, checkToken } from '../helpers/fetchHelpers';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../Context';
import * as Device from 'expo-device';

const LoadingScreen = (props) => {
  const { setPageState, setOrgCode, setOrgs, accountDisabled, setHasRequest, setAccountDisabled, orgCode } = useGlobalState();
  const { setShowJoinOrg, setInviteOrgCode, setInviteOrgName, setUserEmail, userEmail, setFirstName, setLastName, setAuthState, setProfilePicture, setLogo, isConnected } =
    useUniversalState();

  const getToken = async () => {
    const tokenString = await AsyncStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken;
  };
  const handleLoad = async () => {
    console.log(Device.deviceType);
    // await AsyncStorage.clear()
    AsyncStorage.getAllKeys((err, keys) => {
      AsyncStorage.multiGet(keys, (error, stores) => {
        stores.map((result, i, store) => {
          return true;
        });
      });
    });
    const token = await getToken();
    console.log(token)
    const matchToken = await checkToken(token);
    console.log(matchToken);
    if (!matchToken.auth) {
      await AsyncStorage.removeItem('token');
      setTimeout(() => {
        //      props.fadeLoadingDiv();
        setTimeout(() => {
          setPageState(1);
          //      props.setLoadingState(false);
        }, 400);
      }, 2000);
    } else {
      setTimeout(async () => {
        if (matchToken.user.profilePicture) setProfilePicture(matchToken.user.profilePicture);

        async function handleDeepLink(event, orgs) {
          let { path, queryParams } = Linking.parse(event.url);
          // path: the path of the url
          // queryParams: an object containing the query parameters
          console.log(`Linked to app with path: ${path} and data: ${JSON.stringify(queryParams)}`);
          const { o, oN, u } = queryParams
          console.log(o, oN, u, userEmail)
          if (u !== userEmail || orgs.some(org => org.orgCode === o)) return;
          setInviteOrgName(oN)
          setInviteOrgCode(o)
          setShowJoinOrg(true);
        }
    
    
        setUserEmail(matchToken.userEmail);
        setFirstName(matchToken.user.firstName);
        setLastName(matchToken.user.lastName);
        // await AsyncStorage.setItem('role', JSON.stringify(matchToken.role))
        const { hasOrg, hasRequest, orgs } = await checkOrg(
          setLogo,
          matchToken.userEmail.toLowerCase(),
          setOrgCode,
          setOrgs,
          setHasRequest,
          true,
          orgCode.length ? orgCode : null
        );
        setAuthState(true);
        Linking.getInitialURL().then((url) => {
          if (url) handleDeepLink({ url }, orgs);
        });
        setTimeout(() => {
          if (!hasOrg) {
            setPageState(2);
          } else if (hasRequest) {
            setPageState(1);
          } else {
            setPageState(3);
          }
        }, 400);
      }, 2000);
    }
  };

  useEffect(() => {
    // const query = new URLSearchParams(window.location.search);
    // if (query.get('trial')) {
    //   setPageState(6)
    // }else if (!token) {
    //   setTimeout(() => {
    //     animate.start({ opacity: 0 });
    //     //      props.fadeLoadingDiv();
    //     setTimeout(() => {
    //     if (query.get('trial')) {
    //       setPageState(6)
    //     }
    //       setPageState(1);
    //       //      props.setLoadingState(false);
    //     }, 1100);
    //   }, 3000);
    // }
    if (isConnected) {
      setTimeout(() => {
        handleLoad();
      }, 500);
    } else {
      setPageState(3)
    }

    // return () => {
    //   setTimeout(() => {
    //     // animate.start({ opacity: 0 });
    //     //      props.fadeLoginDiv();
    //   }, 500);
    // };
  }, [isConnected]);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ ...gridArea(844, 9, [300, 2, 544, 8]) }}>
        <EAAnimation />
      </View>
    </View>
  );
};

export default LoadingScreen;
