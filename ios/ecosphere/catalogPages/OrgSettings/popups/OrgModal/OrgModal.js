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
import Transfering from './popups/Transfering';
import Deleting from './popups/Deleting';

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
  } = useUniversalState();

  const helpers = useOrgModalHelpers(toggler);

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
  } = helpers;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ ...styles.modalStyle, top: 0, left: 0, width: deviceWidth, height: deviceHeight }}
    >
      {!leaving && !deleting && !transfering &&
        <SlideUp
          toggler={() => {
            toggler(false);
            setShowMainNav(true);
          }}
          zIndex={99999999999}
          padding={true}
        >
          <>
            {inviting &&
              <Inviting useOrgModalHelpers={helpers} />
            }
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
                    {getOrgAtribute('orgName')}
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
                      {users.length ? users.filter((user) => user.email === getOrgAtribute('owner'))[0].name : null}
                    </Text>
                  </Text>
                </View>
                {getOrgAtribute('userList').find((i) => i.email === userEmail).role < 2 && (
                  <Pressable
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
                <Pressable
                  style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                  onPress={() => setShowMembers(true)}
                >
                  <View style={{ width: getResponsiveWidth(40) }}>
                    <EcoMembersList />
                  </View>
                  <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>
                    Members List
                  </Text>
                </Pressable>
                <Pressable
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
                <View style={{ height: getResponsiveHeight(56) }} />
              </>
            }
          </>
        </SlideUp>
      }
      {leaving &&
        <Leaving useOrgModalHelpers={helpers} />
      }
      {transfering &&
        <Transfering useOrgModalHelpers={helpers} />
      }
      {deleting &&
        <Deleting useOrgModalHelpers={helpers} />
      }
      {showMembers && 
        <MemberList useOrgModalHelpers={helpers} />
      }
    </KeyboardAvoidingView>
  );
};

export default OrgModal;
