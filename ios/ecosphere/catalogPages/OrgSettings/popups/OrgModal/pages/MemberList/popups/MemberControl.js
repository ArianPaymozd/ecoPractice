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
import MemberControlOptions from './MemberControlOptions';
import RoleControl from './RoleControl';

const MemberControl = ({ useOrgModalHelpers }) => {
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
      <SlideUp toggler={setShowMemberControl} zIndex={999999999999} padding={true}>
        <View
          style={{
            marginTop: getResponsiveHeight(28),
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(204,204,204,0.6)',
            paddingBottom: getResponsiveHeight(16),
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {showRoleControl && (
              <TouchableOpacity onPress={() => setShowRoleControl(false)}>
                <EcoBack height={getResponsiveHeight(14)} />
              </TouchableOpacity>
            )}
            <Text
              numberOfLines={1}
              style={{
                fontSize: getResponsiveHeight(16),
                fontFamily: 'Poppins-Medium',
                color: '#f1f1f1',
                maxWidth: getResponsiveWidth(320),
                marginLeft: showRoleControl ? getResponsiveHeight(12) : 0,
              }}
            >
              {selectedMember.name}
            </Text>
          </View>
          <View style={{ marginTop: getResponsiveHeight(8), flexDirection: 'row', alignItems: 'center' }}>
            {showRoleControl && <View style={{ width: getResponsiveWidth(25) }}></View>}
            <Text
              numberOfLines={1}
              style={{
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Medium',
                color: '#cccccc',
                maxWidth: getResponsiveWidth(320),
              }}
            >
              {selectedMember.email}
            </Text>
          </View>
        </View>
        {!showRoleControl && 
          <MemberControlOptions useOrgModalHelpers={useOrgModalHelpers} />
        }
        {showRoleControl &&
          <RoleControl useOrgModalHelpers={useOrgModalHelpers} />
        }
        <View style={{ height: getResponsiveHeight(56) }} />
      </SlideUp>
    </>
  )
};

export default MemberControl;
