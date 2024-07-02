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
  <SlideUp
    toggler={() => {
      setRenaming(false);
      setRenameOrgErrMsg('');
      setNewOrgName('');
    }}
    zIndex={20}
    padding={true}
  >
      <View style={{ marginTop: getResponsiveHeight(30) }}>
        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
          Rename Organization
        </Text>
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
          value={newOrgName}
          onChangeText={setNewOrgName}
          placeholderTextColor={passedStyles.placeholderInputText.color}
          placeholderStyle={passedStyles.placeholderInputText.fontFamily}
          placeholder='Enter new name'
        />
      </View>
      {renameOrgErrMsg.length > 0 &&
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
            {renameOrgErrMsg}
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
            setRenaming(false);
            setRenameOrgErrMsg('');
            setNewOrgName('');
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
          onPress={() => handleRenameOrg()}
          disabled={!newOrgName.length}
          style={{
            height: getResponsiveHeight(46),
            width: getResponsiveWidth(171),
            borderRadius: 29,
            backgroundColor: newOrgName.length ? '#76B1CC' : '#3F3F3F',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              ...styles.popupHeaderText,
              color: newOrgName.length ? '#f1f1f1' : '#818181',
              fontSize: getResponsiveHeight(16),
            }}
          >
            Rename
          </Text>
        </TouchableOpacity>
      </View>
    </SlideUp>
  );
};

export default Renaming;
