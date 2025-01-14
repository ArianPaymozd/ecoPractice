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
import SlideUp from '../../../../../../universalComponents/SlideUp';
import EcoButton from '../../../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../../../ecoUI/PopupInputVer';

const Renaming = ({ useOrgModalHelpers }) => {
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
    org,
    deviceHeight,
    deviceWidth,
    setLogo,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet,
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
    renaming, setRenaming,
    newOrgName, setNewOrgName,
    renameOrgErrMsg, setRenameOrgErrMsg,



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
    handleRenameOrg,



    
    styles,
    passedStyles,
  } = useOrgModalHelpers;

  return (
  <PopupInputVer
    title='Rename Organization'
    //subtext='Please enter the email associated with your account below to begin the recovery process.'
    inputTitle='Organization Name'
    placeholder={org.orgName}
    value={newOrgName}
    onChangeText={setNewOrgName}
  >
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
    }}>
      <EcoButton
        subtext='Cancel'
        borderColor='#707070'
        border={true}
        onPress={() => {
          setRenaming(false);
          setRenameOrgErrMsg('');
          setNewOrgName('');
        }}
      />
      <EcoButton
        subtext='Confirm'
        color= {newOrgName.length ? '#76B1CC' : '#3F3F3F'}
        textColor={newOrgName.length ? '#f1f1f1' : '#727272'}
        onPress={() => handleRenameOrg()}
        disabled={!newOrgName.length}
      />
    </View>
  </PopupInputVer>
  );
};

export default Renaming;
