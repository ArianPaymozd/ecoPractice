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
  
  const InviteRole = ({ useOrgModalHelpers }) => {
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
      <>
        <SlideUp toggler={setShowInviteRole} zIndex={15} padding={true}>
          <View style={{
						marginTop: getResponsiveHeight(28),
					}}>
						<Pressable
							onPress={() => {setInviteRole(1); setShowInviteRole(false)}}
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
							}}
						>
							<View>
								<Text
									style={{
										color: '#F1F1F1',
										fontFamily: inviteRole === 1 ? 'Poppins-SemiBold' : 'Poppins-Regular',
										fontSize: getResponsiveHeight(14),
									}}
								>
									Administrator
								</Text>
								<Text
									style={{
										color: '#CCCCCC',
										fontFamily: 'Poppins-Italic',
										fontSize: getResponsiveHeight(12),
										marginTop: getResponsiveHeight(8),
										width: getResponsiveWidth(310),
									}}
								>
									Owner privileges excluding the purchasing of licenses and granting administrator privileges
								</Text>
							</View>
							{inviteRole === 1 && (
								<EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)} />
							)}
						</Pressable>
						<Pressable
							onPress={() => {setInviteRole(2); setShowInviteRole(false)}}
							style={{
								flexDirection: 'row',
								marginTop: getResponsiveHeight(36),
								alignItems: 'center',
								justifyContent: 'space-between',
								marginBottom: getResponsiveHeight(56),	
							}}
						>
							<View>
								<Text
									style={{
										color: '#F1F1F1',
										fontFamily: inviteRole === 2 ? 'Poppins-SemiBold' : 'Poppins-Regular',
										fontSize: getResponsiveHeight(14),
									}}
								>
									General Member
								</Text>
								<Text
									style={{
										color: '#CCCCCC',
										fontFamily: 'Poppins-Italic',
										fontSize: getResponsiveHeight(12),
										marginTop: getResponsiveHeight(8),
										width: getResponsiveWidth(310),
									}}
								>
									Access projects and assets within the organization
								</Text>
							</View>
							{inviteRole === 2 && (
								<EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)} />
							)}
						</Pressable>
					</View>
        </SlideUp>
      </>
    );
  };
  
  export default InviteRole;