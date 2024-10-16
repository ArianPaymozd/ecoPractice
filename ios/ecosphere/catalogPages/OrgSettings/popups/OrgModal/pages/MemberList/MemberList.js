import {
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  View,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useGlobalState } from '../../../../../../Context';
import { checkOrg } from '../../../../../../helpers/fetchHelpers';
import { gridArea } from '../../../../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../../../../Context';
import Fuse from 'fuse.js';

import EcoBack from '../../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../../assets/icons/EcoSearch.svg';
import EcoClearAll from '../../../../../../../assets/EcoClearAll.svg';
import EcoMore from '../../../../../../assets/icons/EcoMore.svg';
import EcoManage from '../../../../../../assets/icons/EcoManage.svg';
import EcoKick from '../../../../../../assets/icons/EcoKick.svg';
import EcoBlueCheck from '../../../../../../../assets/EcoBlueCheck.svg';
import Config from '../../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../../universalComponents/SlideUp';
import useOrgModalHelpers from '../../useOrgModalHelpers';
import RoleControl from './popups/RoleControl';
import Kicking from './popups/Kicking';
import MemberControlOptions from './popups/MemberControlOptions';
import MemberControl from './popups/MemberControl';

const MemberList = ({ useOrgModalHelpers }) => {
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
    userRole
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
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e', zIndex: 15 }}>
      <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(90) }}>
        <TouchableOpacity
          onPress={() => setShowMembers(false)}
          style={{
            width: getResponsiveWidth(39),
            marginRight: getResponsiveWidth(4),
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <EcoBack height={getResponsiveHeight(14)} />
        </TouchableOpacity>
        <Text style={{ fontSize: getResponsiveHeight(22), fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>
          Member List
        </Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(32),
          marginLeft: getResponsiveWidth(16),
          width: getResponsiveWidth(358),
          ...styles.searchBarView,
          borderColor: searchFocusState ? '#3886C7' : '#696969',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Pressable onPress={() => {}} style={{ ...styles.searchButtonPadding }}>
          <EcoSearch />
        </Pressable>
        <TextInput
          onBlur={() => setSearchFocusState(false)}
          onFocus={() => setSearchFocusState(true)}
          placeholder='Search'
          placeholderTextColor={styles.searchBarPlaceholderText.color}
          placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
          style={{ ...styles.searchBar, ...styles.searchBarInputText }}
          value={userSearch}
          onChangeText={handleUserSearch}
        />
        {userSearch.length > 0 &&
          <Pressable
            onPress={() => {
              handleUserSearch('');
            }}
            style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
          >
            <EcoClearAll />
          </Pressable>
        }
      </View>
      <ScrollView style={{ marginTop: getResponsiveHeight(40), height: getResponsiveHeight(650) }}>
        <Pressable>
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              color: '#CCCCCC',
              paddingHorizontal: getResponsiveWidth(16),
              marginBottom: getResponsiveHeight(12),
            }}
          >
            OWNER
          </Text>
          <View
            style={{
              paddingVertical: getResponsiveHeight(16),
              borderTopWidth: 1,
              borderColor: 'rgba(204, 204, 204, 0.24)',
              paddingHorizontal: getResponsiveWidth(16),
            }}
          >
            <Text
              numberOfLines={1}
              style={{
                maxWidth: getResponsiveWidth(337),
                fontSize: getResponsiveHeight(14),
                color: '#F1F1F1',
                fontFamily: 'Poppins-Medium',
              }}
            >
              {roles.find((i) => i.role === 0).name}
            </Text>
            <Text
              numberOfLines={1}
              style={{
                maxWidth: getResponsiveWidth(337),
                fontSize: getResponsiveHeight(12),
                color: '#CCCCCC',
                fontFamily: 'Poppins-Medium',
                marginTop: getResponsiveHeight(4),
              }}
            >
              {roles.find((i) => i.role === 0).email}
            </Text>
          </View>
          {filteredUsers.filter((user) => user.role === 1).length > 0 &&
            <>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: '#CCCCCC',
                  paddingHorizontal: getResponsiveWidth(16),
                  marginBottom: getResponsiveHeight(12),
                  marginTop: getResponsiveHeight(48),
                }}
              >
                ADMINS - {filteredUsers.filter((user) => user.role === 1).length}
              </Text>
              {filteredUsers
                .filter((user) => user.role === 1)
                .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
                .map((user, i) => {
                  return (
                    <View
                      style={{
                        paddingVertical: getResponsiveHeight(16),
                        borderTopWidth: 1,
                        borderColor: 'rgba(204, 204, 204, 0.24)',
                        paddingHorizontal: getResponsiveWidth(16),
                      }}
                    >
                      <Text
                        numberOfLines={1}
                        style={{
                          maxWidth: getResponsiveWidth(337),
                          fontSize: getResponsiveHeight(14),
                          color: '#F1F1F1',
                          fontFamily: 'Poppins-Medium',
                        }}
                      >
                        {user.name}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={{
                          maxWidth: getResponsiveWidth(337),
                          fontSize: getResponsiveHeight(12),
                          color: '#CCCCCC',
                          fontFamily: 'Poppins-Medium',
                          marginTop: getResponsiveHeight(4),
                        }}
                      >
                        {user.email}
                      </Text>
                      {userRole.role < 1 && (
                        <TouchableOpacity
                          onPress={() => {
                            setShowMemberControl(true);
                            setSelectedMember(user);
                          }}
                          style={{
                            position: 'absolute',
                            right: 0,
                            top: getResponsiveHeight(27),
                            width: getResponsiveWidth(32),
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <EcoMore height={getResponsiveHeight(18)} width={getResponsiveWidth(5)} />
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}
            </>
          }
          {filteredUsers.filter((user) => user.role === 2).length > 0 &&
            <>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: '#CCCCCC',
                  paddingHorizontal: getResponsiveWidth(16),
                  marginBottom: getResponsiveHeight(12),
                  marginTop: getResponsiveHeight(48),
                }}
              >
                GENERAL MEMBERS - {filteredUsers.filter((user) => user.role === 2).length}
              </Text>
              {filteredUsers
                .filter((user) => user.role === 2)
                .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
                .map((user, i) => {
                  return (
                    <View
                      style={{
                        paddingVertical: getResponsiveHeight(16),
                        borderTopWidth: 1,
                        borderColor: 'rgba(204, 204, 204, 0.24)',
                        paddingHorizontal: getResponsiveWidth(16),
                      }}
                    >
                      <Text
                        numberOfLines={1}
                        style={{
                          maxWidth: getResponsiveWidth(337),
                          fontSize: getResponsiveHeight(14),
                          color: '#F1F1F1',
                          fontFamily: 'Poppins-Medium',
                        }}
                      >
                        {user.name}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={{
                          maxWidth: getResponsiveWidth(337),
                          fontSize: getResponsiveHeight(12),
                          color: '#CCCCCC',
                          fontFamily: 'Poppins-Medium',
                          marginTop: getResponsiveHeight(4),
                        }}
                      >
                        {user.email}
                      </Text>
                      {userRole.role < 2 && (
                        <TouchableOpacity
                          onPress={() => {
                            setShowMemberControl(true);
                            setSelectedMember(user);
                          }}
                          style={{
                            position: 'absolute',
                            right: 0,
                            top: getResponsiveHeight(27),
                            width: getResponsiveWidth(32),
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <EcoMore height={getResponsiveHeight(18)} width={getResponsiveWidth(5)} />
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}
            </>
          }
        </Pressable>
      </ScrollView>
      {showMemberControl && !kicking && 
        <MemberControl useOrgModalHelpers={useOrgModalHelpers} />
      }
      {kicking && 
        <Kicking useOrgModalHelpers={useOrgModalHelpers} />
      }
    </View>
  );
};

export default MemberList;
