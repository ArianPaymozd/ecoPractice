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
        Delete Project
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
        <TouchableOpacity
          style={{
            borderColor: '#5D5D5D',
            borderWidth: 1,
            borderRadius: 29,
            height: getResponsiveHeight(45),
            width: getResponsiveWidth(155),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => setDeletingProject(false)}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Bold',
            
            }}
          >
            Cancel
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: '#CF6679',
            borderWidth: 1,
            borderRadius: 29,
            height: getResponsiveHeight(45),
            width: getResponsiveWidth(155),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => handleDeleteOrg()}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Bold',
            
            }}
          >
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Deleting;
