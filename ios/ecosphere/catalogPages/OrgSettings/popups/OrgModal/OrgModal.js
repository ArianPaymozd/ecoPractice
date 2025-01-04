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
import { useGlobalState } from '../../../../Context';
import { checkOrg } from '../../../../helpers/fetchHelpers';
import { gridArea } from '../../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../../Context';
import Fuse from 'fuse.js';

import EcoInvite from '../../../../assets/icons/EcoInvite.svg';
import EcoLeaveOrg from '../../../../assets/icons/EcoLeaveOrg.svg';
import EcoMembersList from '../../../../assets/icons/EcoMembersList.svg';
import EcoTrashRed from '../../../../assets/icons/EcoTrashRed.svg';
import EcoTransferOwnership from '../../../../assets/icons/EcoTransferOwnership.svg';
import EcoUserProfileEdit from '../../../../assets/icons/EcoUserProfileEdit.svg';
import EcoError from '../../../../assets/icons/EcoError.svg';
import EcoBack from '../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../assets/icons/EcoSearch.svg';
import EcoClearAll from '../../../../../assets/EcoClearAll.svg';
import EcoMore from '../../../../assets/icons/EcoMore.svg';
import EcoManage from '../../../../assets/icons/EcoManage.svg';
import EcoKick from '../../../../assets/icons/EcoKick.svg';
import EcoBlueCheck from '../../../../../assets/EcoBlueCheck.svg';
import Config from '../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../universalComponents/SlideUp';
import useOrgModalHelpers from './useOrgModalHelpers';
import MemberList from './pages/MemberList/MemberList';
import Inviting from './popups/Inviting';
import Leaving from './popups/Leaving';
import Deleting from './popups/Deleting';
import TransferingOwnership from './popups/TransferingOwnership';
import RequestingOwnership from './popups/RequestingOwnership';
import TransferList from './popups/TransferList';
import ForceTransfer from './popups/ForceTransfer';
import Renaming from './popups/Renaming';
import ConfirmingTransfer from './popups/ConfirmingTransfer';

const OrgModal = ({ toggler }) => {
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
    roles,
    org,
    userRole
  } = useUniversalState();

  const helpers = useOrgModalHelpers(toggler);

  const {
    leaving, setLeaving,
    inviting, setInviting,
    transfering, setTransfering,
    requesting, setRequesting,
    showMembers, setShowMembers,
    showTransferList, setShowTransferList,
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
    showForceTransfer, setShowForceTransfer,
    renaming, setRenaming,
    newOrgName, setNewOrgName,
    confirmingTransfer,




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
  } = helpers;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ ...styles.modalStyle, top: 0, left: 0, width: deviceWidth, height: deviceHeight }}
    >
      {!leaving && !deleting && !transfering && !requesting && !showForceTransfer && !renaming && !confirmingTransfer &&
        <SlideUp
          toggler={() => {
            toggler(false);
            setShowMainNav(true);
          }}
          zIndex={15}
          padding={true}
        >
          <>
            {/* {inviting &&
              <Inviting useOrgModalHelpers={helpers} />
            } */}
            {!inviting && 
              <>
                <View
                  style={{
                    marginTop: getResponsiveHeight(28),
                    borderBottomWidth: 1,
                    borderBottomColor: 'rgba(204,204,204,0.6)',
                    paddingBottom: getResponsiveHeight(16),
                  }}
                >
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: getResponsiveHeight(16),
                      fontFamily: 'Poppins-SemiBold',
                      color: '#f1f1f1',
                      maxWidth: getResponsiveWidth(358),
                    }}
                  >
                    {org.orgName}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: getResponsiveHeight(13),
                      fontFamily: 'Poppins-Medium',
                      color: '#cccccc',
                      marginTop: getResponsiveHeight(8),
                      maxWidth: getResponsiveWidth(358),
                    }}
                  >
                    Owner:{' '}
                    <Text style={{ color: '#f1f1f1' }}>
                      {roles.length ? roles.filter((user) => user.email === org.owner)[0].name : null}
                    </Text>
                  </Text>
                </View>
                {userRole.role < 2 && (
                  <Pressable
                    hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => setInviting(true)}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoInvite />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>
                      Invite
                    </Text>
                  </Pressable>
                )}
                {userRole.role === 0 && 
                  <Pressable
                    hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                    style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}
                    onPress={() => {
                      setRenaming(true);
                    }}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoUserProfileEdit height={getResponsiveHeight(20)} width={getResponsiveWidth(20)} />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>
                      Rename
                    </Text>
                  </Pressable>
                }
                <Pressable
                  hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                  style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                  onPress={() => setShowMembers(true)}
                >
                  <View style={{ width: getResponsiveWidth(40) }}>
                    <EcoMembersList />
                  </View>
                  <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>
                    Manage Members
                  </Text>
                </Pressable>
                {userRole.role < 2 &&
                  <Pressable
                    hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => {userRole.role === 0 ? setTransfering(true) : setRequesting(true)}}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoTransferOwnership />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>
                      {
                        userRole.role === 0 ? 'Transfer Ownership' : 'Request Ownership'
                      }
                    </Text>
                  </Pressable>
                }
                <View 
                  style={{
                    height: 1,
                    backgroundColor: '#CCCCCC',
                    opacity: 0.35,
                    marginTop: getResponsiveHeight(20),
                    marginLeft: getResponsiveWidth(54),
                  }}
                />
                <Pressable
                  hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                  style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}
                  onPress={() => {
                    setLeaving(true);
                  }}
                >
                  <View style={{ width: getResponsiveWidth(40) }}>
                    <EcoLeaveOrg />
                  </View>
                  <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>
                    Leave Organization
                  </Text>
                </Pressable>
                {userRole.role === 0 && 
                  <Pressable
                    hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                    style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}
                    onPress={() => {
                      setDeleting(true);
                    }}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoTrashRed />
                    </View>
                    <Text style={{ color: '#CF6679', fontFamily: 'Poppins-Bold', fontSize: getResponsiveHeight(15) }}>
                      Delete Organization
                    </Text>
                  </Pressable>
                }
                <View style={{ height: getResponsiveHeight(56) }} />
              </>
            }
          </>
        </SlideUp>
      }
      {renaming && 
        <Renaming useOrgModalHelpers={helpers} />
      }
      {leaving &&
        <Leaving useOrgModalHelpers={helpers} />
      }
      {transfering &&
        <TransferingOwnership useOrgModalHelpers={helpers} />
      }
      {showForceTransfer &&
        <ForceTransfer useOrgModalHelpers={helpers} />
      }
      {showTransferList &&
        <TransferList useOrgModalHelpers={helpers} />
      }
      {requesting &&
        <RequestingOwnership useOrgModalHelpers={helpers} />
      }
      {deleting &&
        <Deleting useOrgModalHelpers={helpers} />
      }
      {showMembers && 
        <MemberList useOrgModalHelpers={helpers} />
      }
      {confirmingTransfer &&
        <ConfirmingTransfer useOrgModalHelpers={helpers} />
      }
      {
        inviting &&
        <Inviting useOrgModalHelpers={helpers} />
      }
    </KeyboardAvoidingView>
  );
};

export default OrgModal;
