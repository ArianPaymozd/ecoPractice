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

import EcoSubLicense from '../../../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../../../assets/icons/EcoAddLicense.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoBlueCheck from '../../../../assets/EcoBlueCheck.svg';
import EcoClearAll from '../../../../assets/EcoClearAll.svg';
import CancelingSub from '../popups/CancelingSub';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

const CanceledSub = ({useOrgSettingshelpers}) => {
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
    setOrgs,
    orgs,
    orgCode,
    setOrgCode,
    deviceHeight,
    deviceWidth,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    setLogo,
    getResponsiveHeight,
    getResponsiveWidth,
    firstName,
    lastName,
    projects,
  } = useUniversalState();

  const {
    openDropdown, setOpenDropdown,
    dropdownItems, setDropdownItems,
    selectedApp, setSelectedApp,
    cancelingSub, setCancelingSub,
    canceledSub, setCanceledSub,
    newOrgName, setNewOrgName,
    org, setOrg,
    filteredUsers, setFilteredUsers,
    userList, setUserList,
    assignedUsers, setAssignedUsers,
    searchFocusState, setSearchFocusState,
    userSearch, setUserSearch,
    quantity, setQuantity,
    showModal, setShowModal,
    showNewOrg, setShowNewOrg,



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
      <View
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          backgroundColor: 'rgba(0, 0, 0, 0.83)',
          position: 'absolute',
          zIndex: 10,
        }}
      />
      <View
        style={{
          backgroundColor: '#1E1E1E',
          ...gridArea(844, 9, [289, 1, 556, 8]),
          borderRadius: 7,
          paddingVertical: getResponsiveHeight(24),
          paddingHorizontal: getResponsiveWidth(16),
          zIndex: 11,
        }}
      >
        <Text style={{ ...styles.popupHeaderText }}>Subscription Canceled</Text>
        <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
          Your subscription for{' '}
          <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>{selectedApp}</Text> has been cancelled
          and you will no longer be billed.
        </Text>
        <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
          You will continue to have access to{' '}
          <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>{selectedApp}</Text> until the end of
          your current billing cycle on:{' '}
          <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>
            {timeConverter(org.licenses.nextPayment[selectedApp])}
          </Text>
          .
        </Text>
        <View
          style={{
            width: getResponsiveWidth(326),
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setCanceledSub(false);
              setShowMainNav(true);
            }}
            style={{
              height: getResponsiveHeight(52),
              width: getResponsiveWidth(171),
              borderRadius: 29,
              backgroundColor: '#76B1CC',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                ...styles.popupHeaderText,
              }}
            >
              Return
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default CanceledSub;
