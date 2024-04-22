import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useUniversalState } from '../../../../../Context';


const useOrgAppItemHelpers = (appName) => {

  // CONTEXT VALUES  
  const { 
    getResponsiveHeight, 
    getResponsiveWidth,
    userEmail, 
    deviceWidth, 
    orgs, 
    orgCode 
  } = useUniversalState();
      
      
      
      
  // STATE VALUES
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
      
      
      
      
  // FUNCTIONS
  function timeConverter(UNIX_timestamp) {
    const a = new Date(UNIX_timestamp * 1000);
    const year = a.getFullYear();
    const month = a.getMonth() + 1;
    const date = a.getDate();
    const time = `${month}/${date}/${year}`;
    return time;
  }

  const getOrgAtribute = (atribute) => {
    const org = orgs.filter((org) => org.orgCode === orgCode)[0];
    return org ? org[atribute] : '';
  };

  const renderPrice = () => {
    let price = 0;
    const total = orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[appName];
    switch (appName) {
      case 'ecoScan':
        for (let i = 1; i <= total; i++) {
          if (total === 1) {
            price += 58.99;
          } else if ((total >= 2) & (total <= 5)) {
            price += 68.99;
          } else {
            price += 88.99;
          }
        }
        break;
      case 'ecoSnap':
        for (let i = 1; i <= total; i++) {
          if (total === 1) {
            price += 12.99;
          } else if ((total >= 2) & (total <= 5)) {
            price += 24.99;
          } else {
            price += 49.99;
          }
        }
        break;
      case 'ecoDocs':
        for (let i = 1; i <= total; i++) {
          if (total === 1) {
            price += 19.99;
          } else if ((total >= 2) & (total <= 5)) {
            price += 39.99;
          } else {
            price += 79.99;
          }
        }
        break;
    }
    return price.toFixed(2);
  };
        
      
      
      
      
  // HANDLERS





  const styles = StyleSheet.create({
    appName: {
      color: '#1e1e1e',
      fontSize: getResponsiveHeight(16),
      fontFamily: 'Poppins-SemiBold',
    },
    nextPayment: {
      color: '#1e1e1e',
      fontSize: getResponsiveHeight(11),
      fontFamily: 'Poppins-Italic',
    },
    addAssetButton: {
      padding: getResponsiveHeight(9),
      backgroundColor: '#f6f6f6',
      borderRadius: 7,
    },
  });
      
      
    return {
      timeConverter,
      getOrgAtribute,
      renderPrice,



      
      styles,
    }
  }
      
  export default useOrgAppItemHelpers;