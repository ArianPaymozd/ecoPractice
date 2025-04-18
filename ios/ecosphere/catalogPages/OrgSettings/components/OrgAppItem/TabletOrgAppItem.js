import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import EcoAppPageArrow from '../../../../assets/icons/EcoAppPageArrow.svg';
import LockedApp from '../../../../components/LockedOrgApp';
import { useUniversalState } from '../../../../../Context';
import useOrgAppItemHelpers from './useOrgAppItemHelpers';

const TabletOrgAppItem = ({ appColor, appName, quantity, locked = false, onPress, nextPayment }) => {
  const { 
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
    roles,
    userRole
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
                  borderRadius: 10,
                  height: getResponsiveTabletHeight(176),
                  width: getResponsiveTabletWidth(348),
                  paddingHorizontal: getResponsiveTabletWidth(24),
                  paddingVertical: getResponsiveTabletHeight(20),
                }}
              >
                <Text style={{ 
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: getResponsiveTabletHeight(18),
                  color: '#171717',
                 }}>{appName}</Text>
                <Text
                  style={{
                    ...styles.nextPayment,
                    fontSize: getResponsiveTabletHeight(14),
                    fontFamily: 'Poppins-Italic',
                    marginTop: getResponsiveTabletHeight(16),
                  }}
                >
                  <Text style={{ fontWeight: 600 }}>${renderPrice()}</Text>/mo
                </Text>
                <Text style={{ ...styles.nextPayment, fontSize: getResponsiveTabletHeight(13), marginTop: getResponsiveTabletHeight(4) }}>
                  Next Payment: {timeConverter(nextPayment)}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: getResponsiveTabletHeight(24),
                  }}
                >
                  <Text style={{ fontSize: getResponsiveTabletHeight(16), fontFamily: 'Poppins-Regular', color: '#171717' }}>
                    Quantity: <Text style={{ fontFamily: 'Poppins-Bold' }}>{quantity}</Text>
                  </Text>
                  <EcoAppPageArrow 
                    width={getResponsiveTabletWidth(7)} 
                    height={getResponsiveTabletHeight(14)} 
                  />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        : <LockedApp height={176} app={appName} color={appColor} />
      : !locked ?
        <View>
          <TouchableOpacity onPress={() => onPress()}>
            <View
              style={{
                backgroundColor: appColor,
                borderRadius: 8,
                height: getResponsiveTabletHeight(176),
                width: getResponsiveTabletWidth(348),
                paddingHorizontal: getResponsiveTabletWidth(24),
                paddingVertical: getResponsiveTabletHeight(20),
                justifyContent: 'space-between',
                flexDirection: 'column',
              }}
            >
              <Text style={{ ...styles.appName }}>{appName}</Text>
              <Text style={{ ...styles.nextPayment, marginTop: getResponsiveTabletHeight(4) }}>
                Valid thru: {timeConverter(nextPayment)}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      : <LockedApp height={138} app={appName} color={appColor} />}
    </>
  );
};

export default TabletOrgAppItem;
