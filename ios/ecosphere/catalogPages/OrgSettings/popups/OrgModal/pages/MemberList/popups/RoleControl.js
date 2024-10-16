import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  View,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useGlobalState } from '../../../../../../../Context';
import { checkOrg } from '../../../../../../../helpers/fetchHelpers';
import { gridArea } from '../../../../../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../../../../../Context';
import Fuse from 'fuse.js';

import EcoBack from '../../../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../../../assets/icons/EcoSearch.svg';
import EcoClearAll from '../../../../../../../../assets/EcoClearAll.svg';
import EcoMore from '../../../../../../../assets/icons/EcoMore.svg';
import EcoManage from '../../../../../../../assets/icons/EcoManage.svg';
import EcoKick from '../../../../../../../assets/icons/EcoKick.svg';
import EcoBlueCheck from '../../../../../../../../assets/EcoBlueCheck.svg';
import Config from '../../../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../../../universalComponents/SlideUp';
import useOrgModalHelpers from '../../../useOrgModalHelpers';

const RoleControl = ({ useOrgModalHelpers }) => {
  const { 
    getOrgFolders, 
    setShowMainNav, 
    setHasRequest 
  } = useGlobalState();

  const {
    orgCode,
    setOrgCode,
    setOrgs,
    orgs,
    deviceHeight,
    deviceWidth,
    setLogo,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    leaving, setLeaving,
    inviting, setInviting,
    transfering, setTransfering,
    showMembers, setShowMembers,
    kicking, setKicking,
    deleting, setDeleting,
    showMemberControl, setShowMemberControl,
    showRoleControl, setShowRoleControl,
    inviteRecipient, setInviteRecipient,
    orgInviteErrMsg, setOrgInviteErrMsg,
    searchFocusState, setSearchFocusState,
    filteredUsers, setFilteredUsers,
    users, setUsers,
    selectedMember, setSelectedMember,
    userSearch, setUserSearch,




    fuseOptions,
    fuseProject,
    popupButtonDimentions,
    emailRegex,




    getOrgAtribute,
    setMemberNames,
    updateSelectedMember,




    handleUserSearch,
    handleInvite,
    handleLeave,
    handleKick,
    handleTransfer,
    handleUpdateRole,
    handleSetRecipient,



    
    styles,
    passedStyles,
  } = useOrgModalHelpers;

  return (
    <>
      <Pressable
        style={{
          flexDirection: 'row',
          marginTop: getResponsiveHeight(28),
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        onPress={() => handleUpdateRole(1)}
      >
        <View>
          <Text
            style={{
              color: '#F1F1F1',
              fontFamily: selectedMember.role === 1 ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(14),
            }}
          >
            Administrator
          </Text>
          <Text
            style={{
              color: '#CCCCCC',
              fontFamily: 'Poppins-Italic',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(8),
              width: getResponsiveWidth(310),
            }}
          >
            Owner privileges excluding the purchasing of licenses and granting administrator privileges
          </Text>
        </View>
        {selectedMember.role === 1 && (
          <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)} />
        )}
      </Pressable>
      <Pressable
        style={{
          flexDirection: 'row',
          marginTop: getResponsiveHeight(28),
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        onPress={() => handleUpdateRole(2)}
      >
        <View>
          <Text
            style={{
              color: '#F1F1F1',
              fontFamily: selectedMember.role === 2 ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(14),
            }}
          >
            General Member
          </Text>
          <Text
            style={{
              color: '#CCCCCC',
              fontFamily: 'Poppins-Italic',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(8),
              width: getResponsiveWidth(310),
            }}
          >
            Access projects and assets within the organization
          </Text>
        </View>
        {selectedMember.role === 2 && (
          <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)} />
        )}
      </Pressable>
    </>
  );
};

export default RoleControl;
