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

const CancelingSub = ({useOrgSettingshelpers}) => {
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
    handleRemoveSub,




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
          ...gridArea(844, 9, [207, 1, 641, 8]),
          zIndex: 999,
          ...styles.popup,
        }}
      >
        <View style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
          <View>
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1', marginBottom: getResponsiveHeight(16) }}>
                Manage License(s)
              </Text>
            </View>
            <Text
              style={{ 
                color: '#f1f1f1', 
                fontFamily: 'Poppins-Regular', 
                fontSize: getResponsiveHeight(13) }}
            >
              Select how many licenses you wish to remove. These changes will reflect during the next payment period.{'\n\n'}

              Please note you are only able to remove licenses currently not in use. 
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(44),
            justifyContent: 'center',
            marginBottom: getResponsiveHeight(24),
          }}
        >
          <View
            style={{
              borderRadius: 99999,
              backgroundColor: '#f1f1f1',
              justifyContent: 'space-between',
              paddingHorizontal: getResponsiveWidth(12),
              height: getResponsiveHeight(32),
              width: getResponsiveWidth(100),
              alignItems: 'center',
              flexDirection: 'row',
            }}
          >
            <TouchableOpacity
              onPress={() => {
                if (quantity > 0) setQuantity((prev) => prev - 1);
              }}
              style={{ height: getResponsiveHeight(24), width: getResponsiveWidth(24), justifyContent: 'center' }}
            >
              <EcoSubLicense />
            </TouchableOpacity>
            <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}>{quantity}</Text>
            <TouchableOpacity
              onPress={() => {
                if (quantity < orgs.filter((org) => org.orgCode === orgCode)[0].licenses.available[selectedApp])
                  setQuantity((prev) => prev + 1);
              }}
              style={{ height: getResponsiveHeight(24), width: getResponsiveWidth(24), justifyContent: 'center', alignItems: 'flex-end' }}
            >
              <EcoAddLicense />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() =>
              setQuantity(orgs.filter((org) => org.orgCode === orgCode)[0].licenses.available[selectedApp])
            }
          >
            <Text style={{ ...styles.selectAllText, color: '#93ddff' }}>Select All Licenses</Text>
          </TouchableOpacity>
        </View>

        <View style={{
          borderColor: 'rgba(204, 204, 204, 0.6)',
          borderBottomWidth: 0.5,
          marginTop: getResponsiveHeight(32), 
          marginBottom: getResponsiveHeight(30),
        }}>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >

      

          <TouchableOpacity 
            onPress={() => {
              setCancelingSub(false), setShowMainNav(true);
            }}
            style={{
              ...styles.backButton,
              width: getResponsiveWidth(155),
              backgroundColor: '#1e1e1e',
              borderColor: '#707070',
              borderWidth: 1.5,
            }}
          >
            <Text style={{...styles.buttonText}}>Cancel</Text>
          </TouchableOpacity>

          {quantity > 0 &&
            <TouchableOpacity
              style={{
                ...styles.createButton,
                width: getResponsiveWidth(155),
                backgroundColor: '#cf6679',
              }}
              onPress={() => {
                handleRemoveSub();
              }}
            >
              <Text style={{...styles.buttonText, color: '#f1f1f1'}}>Remove</Text>
            </TouchableOpacity>
          }
          {quantity <= 0 &&
            <View
              style={{
                ...styles.createButton,
                width: getResponsiveWidth(155),
                backgroundColor: '#3f3f3f',
              }}
              >
              <Text style={{...styles.buttonText, color: '#818181'}}>Remove</Text>
            </View>
          }
        </View>
      </View>
    </>
  );
};

export default CancelingSub;
