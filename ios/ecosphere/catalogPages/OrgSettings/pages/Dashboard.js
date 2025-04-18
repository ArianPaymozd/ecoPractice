import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../../Context';

import EcoDropDownArrow from '../../../assets/icons/EcoDropDownArrow.svg';
import EcoMore from '../../../assets/icons/EcoMore.svg';
import EcoBluePlus from '../../../assets/icons/EcoBluePlus.svg';
import EcoTransferAlert from '../../../assets/icons/EcoTransferAlert.svg';

import OrgAppItem from '../components/OrgAppItem/OrgAppItem';
import SvgButton from '../../../../ecoUI/SvgButton';
import TabletOrgAppItem from '../components/OrgAppItem/TabletOrgAppItem';

const Dashboard = ({useOrgSettingshelpers}) => {
  const {
    setPageState,
    setHasRequest,
    getOrgFolders,
    setShowMainNav,
    showLicensePage,
    setShowLicensePage,
    showStripe,
    setShowStripe,
  } = useGlobalState();
  const {
    orgs,
    orgCode,
    deviceHeight,
    deviceWidth,
    userEmail,
    getResponsiveHeight,
    getResponsiveWidth,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    org,
    userRole,
    firstName,
    lastName,
    projects,
    transferRequests,
    isTablet
  } = useUniversalState();

  const {
    openDropdown, setOpenDropdown,
    dropdownItems, setDropdownItems,
    selectedApp, setSelectedApp,
    cancelingSub, setCancelingSub,
    canceledSub, setCanceledSub,
    newOrgName, setNewOrgName,
    filteredUsers, setFilteredUsers,
    userList, setUserList,
    assignedUsers, setAssignedUsers,
    searchFocusState, setSearchFocusState,
    userSearch, setUserSearch,
    quantity, setQuantity,
    showModal, setShowModal,
    showNewOrg, setShowNewOrg,
    showTransferRequests, setShowTransferRequests,



    fuseOptions,
    fuseProject,
    buttonDimentions,




    getPixelsFromRow,
    timeConverter,
    setOrgInfo,




    handleUserSearch,
    handleOrgSwitch,
    handleCheckUser,
    handleCreateOrg,




    styles,
  } = useOrgSettingshelpers

  return (
    <>
      <View style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: deviceWidth,
        height: deviceHeight,
        backgroundColor: '#171717',
      }}>
        <View style={{ 
          //...gridArea(844, 9, [68, 1, 844, 8]),
          paddingHorizontal: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(68),
         }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ ...styles.header }}>Organization</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <SvgButton
                hitSlop={getResponsiveHeight(8)}
                onPress={() => {
                  setShowNewOrg(true);
                  setShowMainNav(false);
                }}
                style={{
                  marginRight: getResponsiveWidth(12),
                }}
              >
                <EcoBluePlus width={getResponsiveHeight(21)} height={getResponsiveHeight(21)} />
              </SvgButton>
              {transferRequests.length > 0 && userRole.role === 0 && (
                <SvgButton
                  hitSlop={getResponsiveHeight(8)}
                  style={{ width: getResponsiveWidth(24), justifyContent: 'flex-end', alignItems: 'flex-end', marginLeft: getResponsiveWidth(16) }}
                  onPress={() => {
                    setShowTransferRequests(true);
                  }}
                >
                  <EcoTransferAlert width={getResponsiveWidth(24)} height={getResponsiveHeight(28)} />
                </SvgButton>
              )}
              {orgs[0].orgCode !== orgCode && (
                <SvgButton
                  hitSlop={getResponsiveHeight(8)}
                  style={{ marginLeft: getResponsiveWidth(12), justifyContent: 'flex-end', alignItems: 'flex-end' }}
                  onPress={() => {
                    setShowModal(true);
                    setShowMainNav(false);
                  }}
                >
                  <EcoMore width={getResponsiveWidth(5)} height={getResponsiveHeight(21)} />
                </SvgButton>
              )}
            </View>
          </View>
          <View style={{ marginTop: getResponsiveHeight(12) }}>
            <TouchableOpacity
              hitSlop={getResponsiveHeight(10)}
              onPress={() => setOpenDropdown(true)}
              style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ ...styles.subText, marginRight: getResponsiveWidth(10), maxWidth: getResponsiveWidth(166) }} numberOfLines={1}>
                  {org.orgName}
                </Text>
                <EcoDropDownArrow />
              </View>
            </TouchableOpacity>
          </View>

          {userRole.role === 0 &&
            <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(32), justifyContent: 'space-between' }}>
              {org.owner === userEmail && (
                <View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      ...styles.grayTab,
                      width: getResponsiveWidth(368),
                      height: isTablet ? getResponsiveTabletHeight(43) : getResponsiveHeight(64),
                      paddingVertical:isTablet ? getResponsiveTabletHeight(10) :  getResponsiveHeight(12),
                      paddingHorizontal: getResponsiveWidth(16),
                    }}
                  >
                    <Text
                      style={{
                        textAlign: 'center',
                        fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(12.5),
                        color: '#F1F1F1',
                        fontFamily: 'Poppins-Regular',
                      }}
                    >
                      Please visit{' '}
                      <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium' }}>ecoanalytics.com </Text>
                      to manage your subscriptions.
                    </Text>
                  </View>
                </View>
              )}
            </View>
          }
          {!isTablet && <><View
            // style={[
            //   {
            //     ...gridArea(844, 9, [
            //       userRole.role === 0 ? 220 : 100,
            //       0,
            //       userRole.role === 0 ? 391 : 271,
            //       9,
            //     ]),
            //     flexDirection: 'row',
            //     justifyContent: 'space-between',
            //   },
            //   userRole.role > 1 && {
            //     pointerEvents: 'none',
            //     ...gridArea(844, 9, [116, 0, 229, 9]),
            //   },
            // ]}
            style={{
              flexDirection: 'column',
              justifyContent: 'space-between',
              marginTop: getResponsiveHeight(40),
            }}
          >
            <OrgAppItem
              locked={org[`licenses_total_ecoScan`] === 0}
              onPress={() => {
                setSelectedApp('ecoScan');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecoscan'
              appName='ecoScan'
              nextPayment={org[`licenses_nextPayment_ecoScan`]}
              quantity={org[`licenses_total_ecoScan`]}
              appColor='#A9C7E1'
            />
            <OrgAppItem
              locked={org[`licenses_total_ecoSnap`] === 0}
              onPress={() => {
                setSelectedApp('ecoSnap');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecosnap'
              appName='ecoSnap'
              nextPayment={org[`licenses_nextPayment_ecoSnap`]}
              quantity={org[`licenses_total_ecoSnap`]}
              appColor='#BFACE4'
            />
            <OrgAppItem
              locked={org[`licenses_total_ecoDocs`] === 0}
              onPress={() => {
                setSelectedApp('ecoDocs');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecodocs'
              appName='ecoDocs'
              nextPayment={org[`licenses_nextPayment_ecoDocs`]}
              quantity={org[`licenses_total_ecoDocs`]}
              appColor='#DCC38C'
            />
          </View>
          </>
          }

          {isTablet && <><View
            // style={[
            //   {
            //     ...gridArea(844, 9, [
            //       userRole.role === 0 ? 220 : 100,
            //       0,
            //       userRole.role === 0 ? 391 : 271,
            //       9,
            //     ]),
            //     position: 'absolute',
            //     top: getResponsiveTabletHeight(205),
            //     flexDirection: 'row',
            //     justifyContent: 'space-between',
            //   },
            //   userRole.role > 1 && {
            //     pointerEvents: 'none',
            //     ...gridArea(844, 9, [116, 0, 229, 9]),
            //   },
            // ]}
            style={{
              flexDirection: 'column',
            }}
          >
            <TabletOrgAppItem
              locked={org[`licenses_total_ecoScan`] === 0}
              onPress={() => {
                setSelectedApp('ecoScan');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecoscan'
              appName='ecoScan'
              nextPayment={org[`licenses_nextPayment_ecoScan`]}
              quantity={org[`licenses_total_ecoScan`]}
              appColor='#A9C7E1'
            />
            <TabletOrgAppItem
              locked={org[`licenses_total_ecoSnap`] === 0}
              onPress={() => {
                setSelectedApp('ecoSnap');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecosnap'
              appName='ecoSnap'
              nextPayment={org[`licenses_nextPayment_ecoSnap`]}
              quantity={org[`licenses_total_ecoSnap`]}
              appColor='#BFACE4'
            />
          </View>
          <View
            // style={[
            //   {
            //     ...gridArea(844, 9, [
            //       userRole.role === 0 ? 435 : 312,
            //       0,
            //       userRole.role === 0 ? 586 : 483,
            //       9,
            //     ]),
            //     position: 'absolute',
            //     top: getResponsiveTabletHeight(405),
            //     flexDirection: 'row',
            //     justifyContent: 'space-between',
            //   },
            //   userRole.role > 1 && {
            //     pointerEvents: 'none',
            //     ...gridArea(844, 9, [270, 0, 383, 9]),
            //   },
            // ]}
            style={{
              flexDirection: 'column',
            }}
          >
            <TabletOrgAppItem
              locked={org[`licenses_total_ecoDocs`] === 0}
              onPress={() => {
                setSelectedApp('ecoDocs');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecodocs'
              appName='ecoDocs'
              nextPayment={org[`licenses_nextPayment_ecoDocs`]}
              quantity={org[`licenses_total_ecoDocs`]}
              appColor='#DCC38C'
            />
          </View></>}

        </View>
      </View>
    </>
  );
};

export default Dashboard;
