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

const Leaving = ({ useOrgModalHelpers }) => {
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
        ...gridArea(844, 9, [0, 1, 844, 8]),
        justifyContent: 'center',
        zIndex: 999999999999999,
      }}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <View>
          <Text style={{ ...styles.popupHeaderText }}>Leave Organization</Text>
          <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
            Are you sure you want to leave your organization? You will need to be invited to regain access to your
            organization’s contents.
          </Text>
        </View>
        <View
          style={{
            width: getResponsiveWidth(326),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setLeaving(false);
            }}
            style={{
              height: getResponsiveHeight(46),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              backgroundColor: '#3F3F3F',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                ...styles.buttonText,
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleLeave();
            }}
            style={{
              height: getResponsiveHeight(46),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              backgroundColor: '#CF6679',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                ...styles.buttonText,
              }}
            >
              Leave
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Leaving;
