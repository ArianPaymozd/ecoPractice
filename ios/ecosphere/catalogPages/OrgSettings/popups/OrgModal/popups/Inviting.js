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
  TouchableWithoutFeedback,
  Keyboard,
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
import InviteRole from './InviteRole';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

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
    showInviteRole, setShowInviteRole,
    inviteRole, setInviteRole,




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
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{
        justifyContent: 'center',
        zIndex: 15, 
        flex: 1,
        paddingHorizontal: getResponsiveWidth(16),
      }}>
      <View style={{
        paddingVertical: getResponsiveHeight(24),
        paddingHorizontal: getResponsiveWidth(16),
        backgroundColor: '#1E1E1E',
        borderRadius: 7, 
      }}>
        <Text style={{ 
          fontFamily: 'Poppins-SemiBold', 
          fontSize: getResponsiveHeight(16), 
          color: '#F1F1F1' 
        }}>
          Organization Invite
        </Text>
        <TouchableOpacity
          hitSlop={{top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveWidth(10)}}
          onPress={() => {Keyboard.dismiss(); setShowInviteRole(true)}}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: getResponsiveHeight(16),
            alignSelf: 'flex-start',
          }}>
            <Text style={{
              fontFamily: 'Poppins-Italic', 
              fontSize: getResponsiveHeight(13),
              color: '#f1f1f1',
              marginRight: inviteRole ? getResponsiveWidth(4) : getResponsiveWidth(8),
            }}>
                {!inviteRole && <Text> Select Role * </Text>}
                {inviteRole === 1 && <Text> Administrator </Text>}
                {inviteRole === 2 && <Text> General Member </Text>}
                
            </Text>
          {!inviteRole ? 
            <EcoDropDownArrow 
              stroke='#f1f1f1'
            /> :
            <EcoBlueCheck 
              width={14}
              height={10}
            />
          }
        </TouchableOpacity>
        <Text style={{
          fontFamily: 'Poppins-Medium', 
          fontSize: getResponsiveHeight(12.5),  
          color: '#ededed', 
          marginTop: getResponsiveHeight(40),
        }}>
          Email Address
        </Text>
          <TextInput
            numberOfLines={1}
            style={{
              color: '#f1f1f1',
              borderBottomWidth: 1.5,
              borderColor: orgInviteErrMsg.length > 0 ? '#CF6679' : '#717171',
              marginTop: getResponsiveHeight(16),
              ...styles.inputText,
              paddingBottom: getResponsiveHeight(12),
            }}
            value={inviteRecipient}
            onChangeText={handleSetRecipient}
            placeholderTextColor={passedStyles.placeholderInputText.color}
            placeholderStyle={passedStyles.placeholderInputText.fontFamily}
            placeholder='Enter email address'
          />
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
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setInviting(false);
              setInviteRole(null);
              setInviteRecipient('');
              setOrgInviteErrMsg('');
            }}
            style={{
              height: getResponsiveHeight(41),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
              borderColor: '#5d5d5d',
              borderWidth: 1.5,
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold', 
                color: '#f1f1f1'
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleInvite()}
            disabled={!inviteRecipient.length}
            style={{
              height: getResponsiveHeight(41),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              backgroundColor: inviteRecipient.length ? '#76B1CC' : '#3F3F3F',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold', 
                color: inviteRecipient.length ? '#f1f1f1' : '#818181',
              }}
            >
              Invite
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {
        showInviteRole &&
          <InviteRole useOrgModalHelpers={useOrgModalHelpers} />
      }
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Inviting;
