import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import EcoAppPageArrow from '../../../../assets/icons/EcoAppPageArrow.svg';
import LockedApp from '../../../../components/LockedApp';
import { useUniversalState } from '../../../../../Context';
import useOrgAppItemHelpers from './useOrgAppItemHelpers';

const OrgAppItem = ({ appColor, appName, quantity, locked = false, onPress, nextPayment }) => {
  const { 
    getResponsiveHeight, 
    getResponsiveWidth,
    userEmail, 
    deviceWidth, 
    orgs, 
    orgCode 
  } = useUniversalState();

  const helpers = useOrgAppItemHelpers(appName);
  const {
    timeConverter,
    getOrgAtribute,
    renderPrice,



    
    styles,
  } = helpers;


  return (
    <>
      {getOrgAtribute('userList').length && getOrgAtribute('userList').find((i) => i.email === userEmail).role < 2 ?
        !locked ?
          <View>
            <TouchableOpacity onPress={() => onPress()}>
              <View
                style={{
                  backgroundColor: appColor,
                  borderRadius: 10,
                  height: getResponsiveHeight(171),
                  width: getResponsiveWidth(171),
                  paddingHorizontal: getResponsiveWidth(16),
                  paddingVertical: getResponsiveHeight(20),
                }}
              >
                <Text style={{ ...styles.appName }}>{appName}</Text>
                <Text
                  style={{
                    ...styles.nextPayment,
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Italic',
                    marginTop: getResponsiveHeight(10),
                  }}
                >
                  <Text style={{ fontWeight: 600 }}>${renderPrice()}</Text>/mo
                </Text>
                <Text style={{ ...styles.nextPayment, marginTop: getResponsiveHeight(4) }}>
                  Next Payment: {timeConverter(nextPayment)}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: getResponsiveHeight(36),
                  }}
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
                width: getResponsiveWidth(171),
                paddingHorizontal: getResponsiveWidth(16),
                paddingVertical: getResponsiveHeight(16),
                justifyContent: 'space-between',
                flexDirection: 'column',
              }}
            >
              <Text style={{ ...styles.appName }}>{appName}</Text>
              <Text style={{ ...styles.nextPayment, marginTop: getResponsiveHeight(4) }}>
                Valid thru: {timeConverter(nextPayment)}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      : <LockedApp height={getResponsiveHeight(113)} app={appName} color={appColor} />}
    </>
  );
};

export default OrgAppItem;
