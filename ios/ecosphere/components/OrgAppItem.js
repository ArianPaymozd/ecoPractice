import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGlobalState } from '../Context';

import EcoAddAsset from '../assets/icons/EcoAddAsset.svg';
import EcoAppPageArrow from '../assets/icons/EcoAppPageArrow.svg';
import LockedApp from './LockedApp';
import { useUniversalState } from '../../Context';

const OrgAppItem = ({ app, sort, appColor, appName, quantity, locked = false, onPress, nextPayment }) => {
  const { filteredAAs, setShowCreatePage, setShowAddAssetState, setSelectedApp, deviceWidth, orgs, orgCode, setPopulateCreatePage } =
    useGlobalState();
  const {getResponsiveHeight, getResponsieWidth, userEmail} = useUniversalState()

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
    const total = orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[appName]
    switch (appName) {
      case "ecoScan":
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
      case "ecoSnap":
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
      case "ecoDocs":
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
    // return <Text style={{ color: 'white' }}>${price.toFixed(2)} per month</Text>;
    return price.toFixed(2);
  };

  return (
    <>
    {getOrgAtribute('userList').length && getOrgAtribute('userList').find(i => i.email === userEmail).role < 2 ?
      !locked ?
        <View>
          <TouchableOpacity onPress={() => onPress()}>
            <View
              style={{
                backgroundColor: appColor,
                borderRadius: 10,
                height: getResponsiveHeight(171),
                width: deviceWidth / 2 - 24,
                paddingHorizontal: 16,
                paddingVertical: getResponsiveHeight(20),
              }}
            >
              <Text style={{ ...styles.appName }}>{appName}</Text>
              <Text style={{ ...styles.nextPayment, fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Italic', marginTop: getResponsiveHeight(10) }}><Text style={{fontWeight: 600}}>${renderPrice()}</Text>/mo</Text>
              <Text style={{ ...styles.nextPayment, marginTop: getResponsiveHeight(4) }}>Next Payment: {timeConverter(nextPayment)}</Text>
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: getResponsiveHeight(36) }}
              >
                <Text style={{ fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular', color: '#1e1e1e' }}>
                  Quantity: <Text style={{ fontFamily: 'Poppins-Bold' }}>{quantity}</Text>
                </Text>
                <EcoAppPageArrow />
              </View>
            </View>
          </TouchableOpacity>
        </View> 
        : <LockedApp height={getResponsiveHeight(171)} app={appName} color={appColor} />
        : !locked ?
              <View>
              <TouchableOpacity onPress={() => onPress()}>
                <View 
                  style={{
                    backgroundColor: appColor,
                    borderRadius: 8,
                    height: getResponsiveHeight(113),
                    width: deviceWidth / 2 - 24,
                    paddingHorizontal: 16,
                    paddingVertical: getResponsiveHeight(16),
                    justifyContent: 'space-between',
                    flexDirection: 'column',
                  }}
                >
                  <Text style={{ ...styles.appName }}>{appName}</Text>
                  <Text style={{ ...styles.nextPayment, marginTop: getResponsiveHeight(4) }}>Valid thru: {timeConverter(nextPayment)}</Text>
                </View>
              </TouchableOpacity>
            </View> 
          :  <LockedApp height={getResponsiveHeight(113)} app={appName} color={appColor} />}
    </>
  );
};


export default OrgAppItem;
