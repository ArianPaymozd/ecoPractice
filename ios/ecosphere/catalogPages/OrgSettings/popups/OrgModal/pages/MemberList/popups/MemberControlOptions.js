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

const MemberControlOptions = ({ useOrgModalHelpers }) => {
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
        hitSlop={{ top: getResponsiveHeight(15), bottom: getResponsiveHeight(15) }}
        style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
        onPress={() => setShowRoleControl(true)}
      >
        <View style={{ width: getResponsiveWidth(40) }}>
          <EcoManage />
        </View>
        <Text
          style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
        >
          Manage Role
        </Text>
      </Pressable>
      <Pressable
        hitSlop={{ top: getResponsiveHeight(15), bottom: getResponsiveHeight(15) }}
        style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
        onPress={() => {
          setKicking(true);
        }}
      >
        <View style={{ width: getResponsiveWidth(40) }}>
          <EcoKick />
        </View>
        <Text
          style={{ color: '#CF6679', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
        >
          Kick
        </Text>
      </Pressable>
    </>
  );
};

export default MemberControlOptions;
