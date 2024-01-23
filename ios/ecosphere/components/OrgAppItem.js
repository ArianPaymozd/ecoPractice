import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGlobalState } from '../Context';

import EcoAddAsset from '../assets/icons/EcoAddAsset.svg';
import EcoAppPageArrow from '../assets/icons/EcoAppPageArrow.svg';
import LockedApp from './LockedApp';

const OrgAppItem = ({ app, sort, appColor, appName, quantity, locked = false, onPress, nextPayment }) => {
  const { filteredAAs, setShowCreatePage, setShowAddAssetState, setSelectedApp, deviceWidth, setPopulateCreatePage } =
    useGlobalState();

  function timeConverter(UNIX_timestamp) {
    const a = new Date(UNIX_timestamp * 1000);
    const year = a.getFullYear();
    const month = a.getMonth() + 1;
    const date = a.getDate();
    const time = `${month}/${date}/${year}`;
    return time;
  }

  return (
    <>
      {!locked ?
        <View>
          <TouchableOpacity onPress={() => onPress()}>
            <View
              style={{
                backgroundColor: appColor,
                borderRadius: 10,
                height: 141,
                width: deviceWidth / 2 - 28,
                paddingHorizontal: 16,
                paddingVertical: 20,
              }}
            >
              <View style={{ justifyContent: 'space-between', alignItems: 'flex-start', height: 41 }}>
                <Text style={{ ...styles.appName }}>{appName}</Text>
                <Text style={{ ...styles.nextPayment }}>Next Payment: {timeConverter(nextPayment)}</Text>
              </View>
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 36 }}
              >
                <Text style={{fontSize: 13, fontFamily: 'Poppins-Regular', color: '#1e1e1e'}}>
                  Quantity: <Text style={{ fontFamily: 'Poppins-Bold' }}>{quantity}</Text>
                </Text>
                <EcoAppPageArrow />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      : <LockedApp height={141} app={appName} color={appColor} />}
    </>
  );
};

const styles = StyleSheet.create({
  appName: {
    color: '#1e1e1e',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  nextPayment: {
    color: '#1e1e1e',
    fontSize: 11,
    fontFamily: 'Poppins-Italic',
  },
  addAssetButton: {
    padding: 9,
    backgroundColor: '#f6f6f6',
    borderRadius: 7,
  },
});

export default OrgAppItem;
