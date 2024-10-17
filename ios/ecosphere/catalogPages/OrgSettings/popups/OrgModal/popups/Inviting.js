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
  Touchable,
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
import EcoDropDownArrow from '../../../../../assets/icons/EcoDropDownArrow.svg';
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import EcoManage from '../../../../../assets/icons/EcoManage.svg';
import EcoKick from '../../../../../assets/icons/EcoKick.svg';
import EcoBlueCheck from '../../../../../../assets/EcoBlueCheck.svg';
import Config from '../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import MemberList from '../pages/MemberList/MemberList';

const Inviting = ({ useOrgModalHelpers }) => {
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
      <View style={{ 
        paddingVertical: getResponsiveHeight(24),
        paddingHorizontal: getResponsiveWidth(16),
        backgroundColor: '#1E1E1E',
      }}>
        <Text style={{ 
          fontFamily: 'Poppins-SemiBold', 
          fontSize: getResponsiveHeight(16), 
          color: '#F1F1F1' 
        }}>
          Organization Invite
        </Text>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
          }}>
          <Text>

          </Text>
        </TouchableOpacity>
        <TextInput
          numberOfLines={1}
          style={{
            color: '#f1f1f1',
            borderWidth: 1,
            borderColor: 'rgba(204, 204, 204, 0.6)',
            borderRadius: 9,
            paddingHorizontal: getResponsiveWidth(23),
            paddingVertical: getResponsiveHeight(15),
            marginTop: getResponsiveHeight(32),
            height: getResponsiveHeight(51),
            ...styles.inputText,
          }}
          value={inviteRecipient}
          onChangeText={handleSetRecipient}
          placeholderTextColor={passedStyles.placeholderInputText.color}
          placeholderStyle={passedStyles.placeholderInputText.fontFamily}
          placeholder='Enter email address'
        />
      </View>
      {orgInviteErrMsg.length > 0 &&
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: getResponsiveHeight(8) }}>
          <EcoError />
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Poppins-SemiBold',
              color: '#cf6679',
              marginLeft: getResponsiveWidth(8),
            }}
          >
            {orgInviteErrMsg}
          </Text>
        </View>
      }
      <View
        style={{
          width: getResponsiveWidth(358),
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: getResponsiveHeight(56),
          marginBottom: getResponsiveHeight(36),
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setInviting(false);
            setInviteRecipient('');
            setOrgInviteErrMsg('');
          }}
          style={{
            height: getResponsiveHeight(46),
            width: getResponsiveWidth(171),
            borderRadius: 29,
            backgroundColor: '#3F3F3F',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              ...styles.popupHeaderText,
              fontSize: getResponsiveHeight(16),
            }}
          >
            Cancel
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleInvite()}
          disabled={!inviteRecipient.length}
          style={{
            height: getResponsiveHeight(46),
            width: getResponsiveWidth(171),
            borderRadius: 29,
            backgroundColor: inviteRecipient.length ? '#76B1CC' : '#3F3F3F',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              ...styles.popupHeaderText,
              color: inviteRecipient.length ? '#f1f1f1' : '#818181',
              fontSize: getResponsiveHeight(16),
            }}
          >
            Invite
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Inviting;
