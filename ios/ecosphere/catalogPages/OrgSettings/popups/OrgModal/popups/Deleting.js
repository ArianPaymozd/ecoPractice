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
    <View
      style={{
        ...gridArea(844, 9, [300, 1, 650, 8]),
        ...styles.popup,
        paddingHorizontal: getResponsiveWidth(16),
        paddingVertical: getResponsiveHeight(24),
      }}
    >
      <Text style={{ ...styles.popupHeader, fontFamily: 'Poppins-Bold' }}>DELETE ACCOUNT?</Text>
      <View style={{ ...styles.redPopup, marginTop: getResponsiveHeight(20) }}>
        <Text style={{ ...styles.normalText, fontFamily: 'Poppins-SemiBold' }}>
          Are you sure you want to delete your account?{'\n\n'}This action is irreversible and will permanently
          remove your account.{'\n\n'}Once deleted, you will no longer be able to access your account or its
          contents.
        </Text>
      </View>
      <View style={{ marginTop: getResponsiveHeight(32), flexDirection: 'row', justifyContent: 'space-between' }}>
        <TouchableOpacity
          style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions }}
          onPress={() => {
            setDeleting(false);
          }}
        >
          <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            ...styles.popupButton,
            ...popupButtonDimentions,
            backgroundColor: '#CF6679',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => handleDeleteUser()}
        >
          <Text style={{ ...styles.popupButtonText, color: '#F1F1F1' }}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Deleting;
