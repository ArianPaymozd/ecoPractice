import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { gridArea } from '../../../../layoutHelpers';

import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';

import EcoCloseX from '../../../assets/icons/EcoCloseX.svg';
import EcoNewProject from '../../../assets/icons/EcoNewProject.svg';
import EcoNewFolder from '../../../assets/icons/EcoNewFolder.svg';
import EcoNewAsset from '../../../assets/icons/EcoNewAsset.svg';
import EcoNewAssetGray from '../../../assets/icons/EcoNewAssetGray.svg';
import EcoLocked from '../../../../assets/EcoLocked.svg';

const Menu = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    setPopulateCreatePage,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isConnected,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth, 
    isTablet,
    deviceWidth,
    deviceHeight,
    userRole,
  } = useUniversalState();

  const {
    setSelectingAsset,
    setCreatingFolder,
    setShowCreateProject,
    setShowCreateAsset,
    setShowDataPage,




    closePage,




    styles
  } = useCreatePageHelpers

  const hasLicense = userRole[`assignedUser_ecoSnap`] === true || userRole[`assignedUser_ecoDocs`] === true;

  return (
    <Animated.View style={{
      position: 'absolute',
      top: isTablet ? getResponsiveTabletHeight(0) : getResponsiveHeight(0),
      left: isTablet ? getResponsiveTabletWidth(0) : getResponsiveWidth(0),
      width: deviceWidth,
      height: deviceHeight,
      justifyContent: 'flex-end',
      zIndex: 15,
    }}>
      <View style={{ 
        flexDirection: 'column', 
        alignItems: 'center', 
        marginBottom: isTablet ? getResponsiveTabletHeight(108) : getResponsiveHeight(83),
      }}>
        <TouchableOpacity
          disabled={!hasLicense}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          //onPress={() => {setSelectingAsset(true); setShowCreateAsset(true)}}
          onPress={() => {setShowCreateAsset(true); setPopulateCreatePage(true)}}
        >
          {hasLicense && <View
            style={{
              height: getResponsiveHeight(37),
              flexDirection: 'row',
              marginBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(19),
            }}
          >
            <View style={{ 
              alignItems: 'center'
            }}>
              <View style={{
                ...styles.closeCreatePageBtn,
                width: isTablet ? getResponsiveTabletHeight(45) : getResponsiveHeight(37), 
                height: isTablet ? getResponsiveTabletWidth(45) : getResponsiveHeight(37), 
              }}>
                <EcoNewAsset
                  height={isTablet ? getResponsiveTabletHeight(19) : getResponsiveHeight(16)}
                  width={isTablet ? getResponsiveTabletWidth(16) : getResponsiveHeight(13)}
                />
              </View>
            </View>
            <View style={{
              height: isTablet ? getResponsiveTabletHeight(38) : getResponsiveHeight(35),
              backgroundColor: '#3F3F3F',
              borderRadius: 5,
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(20),
              paddingVertical: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
              marginLeft: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(19)
            }}>
              <Text style={{
                  color: '#f1f1f1',
                  fontFamily: 'Lato',
                  fontSize: isTablet ? getResponsiveTabletHeight(18) : getResponsiveHeight(16),
                  fontWeight: 500,
              }}>
                New Data
              </Text>
            </View>
          </View>}
          {!hasLicense && <View
            style={{
              height: getResponsiveHeight(64),
              width: getResponsiveWidth(177),
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(19),
            }}
          >
            <View style={{ 
              alignItems: 'center'
            }}>
              <View style={{
                ...styles.closeCreatePageBtn,
                width: isTablet ? getResponsiveTabletHeight(45) : getResponsiveHeight(37), 
                height: isTablet ? getResponsiveTabletWidth(45) : getResponsiveHeight(37), 
              }}>
                <EcoNewAssetGray
                  height={isTablet ? getResponsiveTabletHeight(19) : getResponsiveHeight(16)}
                  width={isTablet ? getResponsiveTabletWidth(16) : getResponsiveHeight(13)}
                />
              </View>
            </View>
            <View style={{
              height: isTablet ? getResponsiveTabletHeight(38) : getResponsiveHeight(64),
              backgroundColor: '#3F3F3F',
              borderRadius: 5,
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(12),
              paddingVertical: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(11),
              marginLeft: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(19)
            }}>
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text style={{
                  color: "#A7A7A7",
                  fontSize: getResponsiveHeight(16),
                  fontFamily: 'Poppins-Medium',
                  marginRight: getResponsiveWidth(10),
                }}>
                  New Data
                </Text>
                <EcoLocked
                  width={getResponsiveWidth(16)}
                  height={getResponsiveHeight(18)}
                  stroke={'#A7A7A7'}
                />
              </View>
              <Text style={{
                color: "#A7A7A7",
                fontSize: getResponsiveHeight(12),
                fontFamily: 'Lato-Regular',
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(165),
              }}>
                * Assign license for data access
              </Text>
            </View>
          </View>}
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          disabled={!isConnected} 
          onPress={() => setCreatingFolder(true)}
        >
          <View
            style={{
              flexDirection: 'row',
              marginBottom: isTablet ? getResponsiveTabletHeight(0) : getResponsiveHeight(12),
            }}
          >
            <View style={{ alignItems: 'center' }}>
              <View style={{
                ...styles.closeCreatePageBtn, 
                width: isTablet ? getResponsiveTabletHeight(45) : getResponsiveHeight(37), 
                height: isTablet ? getResponsiveTabletWidth(45) : getResponsiveHeight(37), 
              }}>
                <EcoNewFolder 
                  height={isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(16)}
                  width={isTablet ?  getResponsiveTabletWidth(21) : getResponsiveWidth(16)}
                  stroke={isConnected ? '#93DDFF' : '#A7A7A7'}
                />
              </View>
            </View>
            <View style={{ 
              height: isTablet ? getResponsiveTabletHeight(38) : getResponsiveHeight(35),
              backgroundColor: '#3F3F3F',
              borderRadius: 5,
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(20),
              paddingVertical: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
              marginLeft: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(19)
            }}>
              <Text style={[{ 
                color: '#f1f1f1',
                fontFamily: 'Lato',
                fontSize: isTablet ? getResponsiveTabletHeight(18) : getResponsiveHeight(16),
                fontWeight: 500, }, !isConnected && { color: '#A7A7A7' }]}
              >
                  New Folder
              </Text>

              {!isConnected && (
                <View style={{ marginLeft: getResponsiveHeight(8) }}>
                  <EcoLocked
                    width={getResponsiveWidth(14)}
                    height={getResponsiveHeight(16)}
                    stroke={'#818181'}
                  />
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity 
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => {setShowAddAssetState('ecosphere'); setShowCreateProject(true)}}
        >
          <View
            style={{
              height: getResponsiveHeight(52),
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(19),
            }}
          >
            <View>
              <View style={{ 
                ...styles.closeCreatePageBtn, 
                width: isTablet ? getResponsiveTabletHeight(45) : getResponsiveHeight(37), 
                height: isTablet ? getResponsiveTabletWidth(45) : getResponsiveHeight(37), 
              }}>
                <EcoNewProject
                  height={isTablet ? getResponsiveTabletHeight(21) : getResponsiveHeight(18)}
                  width={isTablet ? getResponsiveTabletWidth(21) : getResponsiveWidth(18)}
                />
              </View>
            </View>
            <View style={{
              height: isTablet ? getResponsiveTabletHeight(38) : getResponsiveHeight(35),
              backgroundColor: '#3F3F3F',
              borderRadius: 5,
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(20),
              paddingVertical: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
              marginLeft: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(19)
            }}>
              <Text style={{ 
                color: '#f1f1f1',
                fontFamily: 'Lato',
                fontSize: isTablet ? getResponsiveTabletHeight(18) : getResponsiveHeight(16),
                fontWeight: 500,
              }}>
                New Project
              </Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity 
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => closePage()}
        >
          <View style={{ 
            height: isTablet ? getResponsiveTabletHeight(54) : getResponsiveHeight(58), 
            flexDirection: 'row', 
            justifyContent: 'center' 
          }}>
            <View style={{  
              ...styles.closeCreatePageBtn, 
              width: isTablet ? getResponsiveTabletHeight(54) : getResponsiveHeight(58), 
              height: isTablet ? getResponsiveTabletHeight(54) : getResponsiveHeight(58), 
            }}>
              <EcoCloseX />
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

export default Menu;
