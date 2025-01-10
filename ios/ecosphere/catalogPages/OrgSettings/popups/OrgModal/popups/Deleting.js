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
import { useGlobalState } from '../../../../../Context';
import { checkOrg } from '../../../../../helpers/fetchHelpers';
import { gridArea } from '../../../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../../../Context';
import Fuse from 'fuse.js';

import EcoInvite from '../../../../../assets/icons/EcoInvite.svg';
import EcoLeaveOrg from '../../../../../assets/icons/EcoLeaveOrg.svg';
import EcoMembersList from '../../../../../assets/icons/EcoMembersList.svg';
import EcoError from '../../../../../assets/icons/EcoError.svg';
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../assets/icons/EcoSearch.svg';
import EcoClearAll from '../../../../../../assets/EcoClearAll.svg';
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import EcoManage from '../../../../../assets/icons/EcoManage.svg';
import EcoKick from '../../../../../assets/icons/EcoKick.svg';
import EcoBlueCheck from '../../../../../../assets/EcoBlueCheck.svg';
import Config from '../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import MemberList from '../pages/MemberList/MemberList';
import EcoButton from '../../../../../../ecoUI/EcoButton';

const Deleting = ({ useOrgModalHelpers }) => {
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
    org,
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
    handleDeleteOrg,



    
    styles,
    passedStyles,
  } = useOrgModalHelpers;

  return (
    <View
      style={{
        marginTop: getResponsiveHeight(299),
        backgroundColor: '#1E1E1E',
        borderRadius: 7,
        marginHorizontal: getResponsiveWidth(16),
        paddingHorizontal: getResponsiveWidth(16),
        paddingVertical: getResponsiveHeight(24),
      }}
    >
      <Text
        style={{
          fontSize: getResponsiveHeight(16),
          color: '#F1F1F1',
          fontFamily: 'Poppins-SemiBold',
        }}
      >
        Delete Organization
      </Text>
      <Text
        style={{
          marginTop: getResponsiveHeight(16),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
        }}
      >
        Are you sure you want to delete <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{org.orgName}</Text>? This action is irreversible and will permanently delete your organization and its contents.
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: getResponsiveHeight(52),
        }}
      >
        <EcoButton 
          subtext={'Cancel'}
          color={'#3f3f3f'}
          onPress={() => setDeleting(false)}
        />
        <EcoButton 
          subtext={'Delete'}
          color={'#CF6679'}
          onPress={() => handleDeleteOrg()}
        />
      </View>
    </View>
  );
};

export default Deleting;
