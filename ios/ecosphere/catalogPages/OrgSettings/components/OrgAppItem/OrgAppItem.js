import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import EcoAppPageArrow from '../../../../assets/icons/EcoAppPageArrow.svg';
import LockedOrgApp from '../../../../components/LockedOrgApp';
import { useUniversalState } from '../../../../../Context';
import useOrgAppItemHelpers from './useOrgAppItemHelpers';

const OrgAppItem = ({ appColor, appName, quantity, locked = false, onPress, nextPayment }) => {
  const { 
    getResponsiveHeight, 
    getResponsiveWidth,
    roles,
    userRole,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();

  const helpers = useOrgAppItemHelpers(appName);
  const {
    timeConverter,
    renderPrice,



    
    styles,
  } = helpers;


  return (
    <>
      {roles.length && userRole.role < 2 ?
        !locked ?
          <View>
            <TouchableOpacity onPress={() => onPress()}>
              <View
                style={{
                  backgroundColor: appColor,
                  borderRadius: 4,
                  // height: getResponsiveHeight(171),
                  width: getResponsiveWidth(358),
                  paddingHorizontal: getResponsiveWidth(20),
                  paddingVertical: getResponsiveHeight(16),
                  marginBottom: getResponsiveHeight(16),
                }}
              >
                <Text style={{ ...styles.appName, fontSize: getResponsiveHeight(16) }}>{appName}</Text>
                <Text
                  style={{
                    ...styles.nextPayment,
                    fontSize: getResponsiveHeight(14.5),
                    fontFamily: 'Poppins-Italic',
                    marginTop: getResponsiveHeight(16),
                  }}
                >
                  <Text style={{ 
                    fontFamily: 'Poppins-SemiBold', 
                  }}>
                    ${renderPrice()}
                  </Text>
                  /mo
                </Text>
                <Text style={{ 
                  ...styles.nextPayment, 
                  marginTop: getResponsiveHeight(4),
                  fontSize: getResponsiveHeight(12),
                }}>
                  Next Payment: {timeConverter(nextPayment)}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: getResponsiveHeight(24),
                  }}
                >
                  <Text style={{ 
                    fontSize: getResponsiveHeight(13.5), 
                    fontFamily: 'Poppins-Regular', 
                    color: '#1e1e1e' 
                  }}>
                    Quantity: <Text style={{ fontFamily: 'Poppins-Bold' }}>{quantity}</Text>
                  </Text>
                  <EcoAppPageArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        : <LockedOrgApp height={171} app={appName} color={appColor} />
      : !locked ?
        <View>
          <TouchableOpacity onPress={() => onPress()}>
            <View
              style={{
                backgroundColor: appColor,
                borderRadius: 4,
                height: getResponsiveHeight(113),
                width: getResponsiveWidth(358),
                paddingHorizontal: getResponsiveWidth(16),
                paddingVertical: getResponsiveHeight(16),
                justifyContent: 'space-between',
                flexDirection: 'column',
                marginBottom: getResponsiveHeight(16),
              }}
            >
              <Text style={{ ...styles.appName }}>{appName}</Text>
              <Text style={{ ...styles.nextPayment, marginTop: getResponsiveHeight(4) }}>
                Valid thru: {timeConverter(nextPayment)}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      : <LockedOrgApp height={113} app={appName} color={appColor} />}
    </>
  );
};

export default OrgAppItem;
