import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useGlobalState } from '../../Context';
import { gridArea } from '../../../layoutHelpers';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../Context';

import Picker from '../../../universalComponents/Picker';
import OrgModal from './popups/OrgModal/OrgModal';
import useOrgSettingshelpers from './useOrgSettingsHelpers';
import Dashboard from './pages/Dashboard';
import Licenses from './pages/Licenses';
import CreateOrg from './popups/CreateOrg';
import TransferRequests from './popups/TransferRequests';
import * as Device from 'expo-device';
import Drawer from '../../../ecoUI/Drawer';

const OrgSettings = () => {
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

  const helpers = useOrgSettingshelpers()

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
  } = helpers


  return (
    <>
      <Dashboard useOrgSettingshelpers={helpers} />
      {showModal &&
        <OrgModal toggler={setShowModal} />
      }
      {showNewOrg &&
        <CreateOrg useOrgSettingshelpers={helpers} />
      }
      {openDropdown && (Device.deviceType === 'TABLET' ? (
        <Drawer 
          toggler={setOpenDropdown}
        />
      ) : (
        <Picker
          set={handleOrgSwitch}
          name='Switch Organization'
          items={dropdownItems}
          selected={orgCode}
          toggler={setOpenDropdown}
        />
      ))}
      {showLicensePage && <Licenses useOrgSettingshelpers={helpers} />}
      {showTransferRequests && 
        <TransferRequests useOrgSettingshelpers={helpers} />
      }
    </>
  );
};

export default OrgSettings;
