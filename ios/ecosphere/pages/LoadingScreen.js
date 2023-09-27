
// import PropagateLoader from 'react-spinners/PropagateLoader';
import { useSpring, animated } from '@react-spring/native';

import { StyleSheet, Text, View } from 'react-native';

import { useGlobalState } from '../Context';
import EAAnimation from '../animations/EAAnimation';
import StripeStatusPage from './StripeStatusPage';
import { checkOrg, checkToken } from '../helpers/fetchHelpers';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoadingScreen = (props) => {
  const [style, animate] = useSpring(() => ({ opacity: 1 }));
  const { setPageState, setAuthState, setUserEmail, setOrgCode, setOrgs, setFirstName, setLastName } =
    useGlobalState();

  const getToken = async () => {
    const tokenString = await AsyncStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken;
  };
  const token = getToken();
  const handleLoad = async () => {
    setTimeout(() => {
      setPageState(1)
    }, 1000)
    // const matchToken = await checkToken(token);
    // if (!matchToken.auth) {
    //   await AsyncStorage.removeItem('token');
    //   setTimeout(() => {
    //     animate.start({ opacity: 0 });
    //     //      props.fadeLoadingDiv();
    //     setTimeout(() => {
    //       if (query.get('trial')) {
    //         setPageState(6)
    //       }
    //       setPageState(1);
    //       //      props.setLoadingState(false);
    //     }, 400);
    //   }, 2000);
    // } else {
    //   setTimeout(async () => {
    //     animate.start({ opacity: 0 });
    //     setUserEmail(matchToken.userEmail);
    //     setFirstName(matchToken.user.firstName)
    //     setLastName(matchToken.user.lastName)
    //     await AsyncStorage.setItem('role', JSON.stringify(matchToken.role))
    //     const queryString = window.location.search
    //     const urlParams = new URLSearchParams(queryString)
    //     const orgCode = urlParams.get('org')
    //      if (orgCode !== undefined) await AsyncStorage.setItem('orgCode', JSON.stringify(orgCode))
    //     // setLoadingState(false);
    //     setAuthState(true);
    //     //      props.fadeLoadingDiv();
    //     const hasOrg = await checkOrg(matchToken.userEmail, setOrgCode, setOrgs)
    //     setTimeout(() => {
    //       if (orgCode || !hasOrg) {
    //         setPageState(2)
    //       } else {
    //         if (query.get('trial')) {
    //           setPageState(6)
    //         } else {
    //           setPageState(3)
    //         }
    //       }
    //     }, 400);
    //   }, 2000);
    // }
  }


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
    handleLoad()
    return () => {
      setTimeout(() => {
        // animate.start({ opacity: 0 });
        //      props.fadeLoginDiv();
      }, 500);
    };
  });
  const AnimatedView = animated(View)

  return (
    <View style={{height: 1000}} className="loading-page">
      <View style={{height: 1000}} className="loading-wrapper">
        <AnimatedView  style={{height: 1000}}>
          <EAAnimation />
        </AnimatedView>
        <View>{/* <PropagateLoader color={'#ffffff'} size={15} /> */}</View>
      </View>
    </View>
  );
};

export default LoadingScreen;
