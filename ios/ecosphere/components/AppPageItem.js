import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGlobalState } from '../Context';
import * as Device from 'expo-device';

import EcoAddAsset from '../assets/icons/EcoAddAsset.svg';
import EcoAppPageArrow from '../assets/icons/EcoAppPageArrow.svg';
import LockedApp from './LockedApp';
import { useUniversalState } from '../../Context';
import { useDispatch } from 'react-redux';
import { replaceAppState, startBuffering } from '../../slices/globalValuesSlice';
import { replaceDocID } from '../../slices/globalDataSlice';

const AppPageItem = ({ app, sort, appColor, appName, assetObj, showPlus = true, locked = false, showArrow = true }) => {
  const { 
    setShowCreatePage,
    setShowAddAssetState, 
    setSelectedApp, 
    setPopulateCreatePage,
    filteredDocs,
  } = useGlobalState();
  
  const { 
    deviceWidth, 
    projects, 
    userEmail,
    projectID,
    getResponsiveWidth,
    getResponsiveHeight,
    permissions,
    firstName, 
    lastName,
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight, 
  } = useUniversalState();

  const dispatch = useDispatch();

  const styles = StyleSheet.create({
    appName: {
      color: '#171717',
      fontFamily: 'Poppins-SemiBold',
    },
    addAssetButton: {
      padding: Device.deviceType===2 ? getResponsiveTabletHeight(10) : getResponsiveHeight(9),
      backgroundColor: '#f6f6f6',
      borderRadius: 7,
    },
  });

  return (
    <>
      {!locked &&
        <View>
          <TouchableOpacity
            onPress={() => {
              showPlus && setSelectedApp(app);
              !showPlus && setShowAddAssetState(app);
              if (sort) sort('date');
            }}
          >
            <View
              style={{
                backgroundColor: appColor,
                borderRadius: 8,
                height: Device.deviceType===2 ? getResponsiveTabletHeight(138) : getResponsiveHeight(118),
                width: Device.deviceType===2 ? getResponsiveTabletWidth(348) : getResponsiveWidth(171),
                paddingVertical: Device.deviceType===2 ? getResponsiveTabletHeight(20) : getResponsiveHeight(16),
                paddingHorizontal: Device.deviceType===2 ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
                justifyContent: 'center',
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ 
                  ...styles.appName, 
                  fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(18) : getResponsiveHeight(16),
                }}>
                  {appName}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    if (app === 'ecodocs') {
                      dispatch(replaceAppState(2));
                      return;
                    }
                    dispatch(startBuffering());
                    setShowAddAssetState(app)
                    setPopulateCreatePage(true);
                    setShowCreatePage(true);
                  }}
                  style={{ zIndex: 5 }}
                >
                  {(
                    showPlus &&
                    permissions[`${projectID}_create`]
                  ) &&
                    <View style={{ 
                      ...styles.addAssetButton
                    }}>
                      <EcoAddAsset 
                        height={Device.deviceType===2 ? getResponsiveTabletHeight(13) : getResponsiveHeight(10)}
                        width={Device.deviceType===2 ? getResponsiveTabletWidth(13) : getResponsiveWidth(10)}
                      />
                    </View>
                  }
                </TouchableOpacity>
              </View>
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: getResponsiveHeight(38) }}
              >
                <Text style={{
                  fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(16) : getResponsiveHeight(13),
                }}>
                  Assets:{' '}
                  <Text style={{ fontFamily: 'Poppins-Bold' }}>
                    {app === 'ecodocs' ?
                      filteredDocs.filter((form) => (form.archived === undefined || !form.archived) && form.userName === `${firstName} ${lastName}`).length
                      
                      :
                      assetObj.filter((project) => project.archived === undefined || !project.archived).length
                    }
                  </Text>
                </Text>
                {showArrow &&
                  <View style={{
                    marginRight: Device.deviceType===2 ? getResponsiveTabletWidth(13) : getResponsiveWidth(12),
                  }}>
                    <EcoAppPageArrow 
                      height={Device.deviceType===2 ? getResponsiveTabletHeight(14) : getResponsiveHeight(10)}
                      width={Device.deviceType===2 ? getResponsiveTabletWidth(7) : getResponsiveWidth(5)}
                    />
                  </View>
                }
              </View>
            </View>
          </TouchableOpacity>
        </View>
      }
      {locked && 
        <LockedApp app={appName} color={appColor} />
      }
    </>
  );
};

export default AppPageItem;