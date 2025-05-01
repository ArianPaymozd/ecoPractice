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
import { checkOrg, updateLastOrg } from '../../../../helpers/fetchHelpers';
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
import useInfoHelpers from '../../../../../useFetchHelpers';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../../../slices/globalValuesSlice';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const useOrgModalHelpers = (toggler) => {

  // CONTEXT VALUES
  const { 
    getOrgFolders, 
    setShowMainNav, 
    setHasRequest 
  } = useGlobalState();

  const {
    orgCode,
    orgs,
    deviceHeight,
    deviceWidth,
    userEmail,
    getResponsiveHeight,
    getResponsiveWidth,
    roles,
    userRole,
    org
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillRoleInfo,
  } = useInfoHelpers();

  const dispatch = useDispatch();
      
      
      
      
  // STATE VALUES
  const [leaving, setLeaving] = useState(false);
  const [inviting, setInviting] = useState(false);
  const [transfering, setTransfering] = useState(false);
  const [requesting, setRequesting] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [renameOrgErrMsg, setRenameOrgErrMsg] = useState('');
  const [showTransferList, setShowTransferList] = useState(false); 
  const [showMembers, setShowMembers] = useState(false);
  const [kicking, setKicking] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showMemberControl, setShowMemberControl] = useState(false);
  const [showRoleControl, setShowRoleControl] = useState(false);
  const [inviteRecipient, setInviteRecipient] = useState('');
  const [inviteRole, setInviteRole] = useState(null);
  const [orgInviteErrMsg, setOrgInviteErrMsg] = useState('');
  const [searchFocusState, setSearchFocusState] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [userSearch, setUserSearch] = useState('');
  const [selectedRequester, setSelectedRequester] = useState(null);
  const [showForceTransfer, setShowForceTransfer] = useState(false);
  const [confirmingTransfer, setConfirmingTransfer] = useState(false);
  const [showInviteRole, setShowInviteRole] = useState(false);

      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const fuseOptions = {
    keys: ['email', 'name'],
  };

  const fuseProject = new Fuse(roles, fuseOptions);

  const popupButtonDimentions = {
    width: getResponsiveWidth(155),
    height: getResponsiveHeight(47),
  };

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    getOrgFolders(orgCode);
  }, []);

  useEffect(() => {
    setMemberNames();
    updateSelectedMember();
  }, [orgCode, JSON.stringify(orgs), JSON.stringify(roles)]);
      
      
      
      
  // FUNCTIONS

  const setMemberNames = async () => {
    fuseProject.setCollection(roles);
    setFilteredUsers(roles);
  };

  const updateSelectedMember = () => {
    if (selectedMember) {
      const user = roles.find((user) => user.email === selectedMember.email);
      setSelectedMember(user);
    } else {
      setSelectedMember(null);
    }
  };
        
      
      
      
      
  // HANDLERS
  const handleUserSearch = (name) => {
    if (name.length === 0) {
      setFilteredUsers(roles);
      setUserSearch(name);
      return;
    }
    const result = fuseProject.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredUsers(newFiltered);
    setUserSearch(name);
  };

  const handleInvite = async () => {
    if (!emailRegex.test(inviteRecipient)) {
      setOrgInviteErrMsg('Please enter a valid email address.');
      return;
    }
    
    if (inviteRecipient === userEmail) {
      setOrgInviteErrMsg('You cannot invite yourself.');
      return;
    }

    if (roles.find((user) => user.email === inviteRecipient)) {
      setOrgInviteErrMsg('User already exists in this organization.');
      return;
    }

    const res = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/invite`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        admin: userEmail,
        userEmail: inviteRecipient,
        role: inviteRole,
      }),
    });
    if (res.ok) {
      setInviting(false);
      setInviteRecipient('');
      dispatch(replacePopupMsg({ message: `Success: Invite Sent to ${inviteRecipient}`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Invalid Recipient Email`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleLeave = async () => {
    if (userRole.role === 0 || org.owner === userEmail) {
      setLeaving(false);
      setShowForceTransfer(true);
      return;
    }
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/leave`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: userEmail,
      }),
    });
    if (data.ok) {
      await updateLastOrg(userEmail, orgs[0].orgCode);
      dispatch(replacePopupMsg({ message: `Success: Organization left`, success: true }));
      dispatch(triggerPopupMsgClear());
    }
    await fillOrgInfo();
    await fillRoleInfo(orgs[0].orgCode);
    toggler(false);
    setShowMainNav(true);
    setLeaving(false);
  };

  const handleKick = async () => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/leave`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: selectedMember.email,
      }),
    });
    if (data.ok) {
      const rolesData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/roles/get-user`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: selectedMember.email }),
      });
      const roles = await rolesData.json();
      await updateLastOrg(selectedMember.email, roles[0].orgCode);
      dispatch(replacePopupMsg({ message: `Success: Kicked ${selectedMember.name}`, success: true }));
      dispatch(triggerPopupMsgClear());
    }
    setKicking(false);
    setShowMemberControl(false);
    await fillOrgInfo();
    await fillRoleInfo();
  };

  const handleTransfer = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/request-transfer`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: userEmail,
      }),
    });
    setTransfering(false);
    setShowForceTransfer(false);
  };

  const handleDeleteOrg = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/delete`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    setDeleting(false);
    dispatch(replacePopupMsg({ message: `Success: ${org.orgName} has been deleted`, success: true }));
    dispatch(triggerPopupMsgClear());
    const lastOrg = await fillOrgInfo();
    await fillRoleInfo(lastOrg);
    toggler(false);
    setShowMainNav(true);
  }

  const handleUpdateRole = async (role) => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/update-role`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        admin: userEmail,
        userEmail: selectedMember.email,
        role: role,
      }),
    });
    await fillOrgInfo();
    await fillRoleInfo();
  };

  const handleSetRecipient = (user) => {
    setInviteRecipient(user.toLowerCase());
  };

  const handleSendRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/request`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: userEmail,
      }),
    })
    await fillOrgInfo();
    await fillRoleInfo();
    setRequesting(false);
  }

  const handleAcceptRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/accept`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: selectedRequester.email,
        admin: userEmail,
      }),
    })
    await fillOrgInfo();
    await fillRoleInfo();
    setConfirmingTransfer(false);
    setTransfering(false);
    setShowTransferList(false);
  }

  const handleDenyRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/request`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: selectedRequester.email,
      }),
    })
    await fillOrgInfo();
    await fillRoleInfo();
  }


  const handleRenameOrg = async () => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/rename`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        orgName: newOrgName,
      }),
    })
    if (data.ok) {
      await fillOrgInfo();
      await fillRoleInfo();
      setRenaming(false);
      setNewOrgName('');
      setRenameOrgErrMsg('');
      dispatch(replacePopupMsg({ message: `Success: name changed to ${newOrgName}`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Failed to update name, please try again`, success: false }));
      dispatch(triggerPopupMsgClear());
      setRenameOrgErrMsg('An error occured. Please try again.');
    }
  }




  const styles = StyleSheet.create({
    appBox: {
      borderRadius: 11,
      padding: getResponsiveHeight(20),
    },

    appText: {
      fontSize: getResponsiveHeight(16),
      fontFamily: 'Poppins-SemiBold',
      color: '#171717',
    },

    popup: {
      borderRadius: 7,
      borderWidth: 2,
      backgroundColor: '#171717',
      paddingVertical: getResponsiveHeight(32),
      paddingHorizontal: getResponsiveWidth(20),
    },
    header: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(26),
    },
    searchBar: {
      backgroundColor: '#0D0D0D',
      flex: 1,
    },
    searchBarView: {
      borderRadius: 5,
      borderWidth: 1.35,
      paddingRight: getResponsiveWidth(16),
      backgroundColor: '#0D0D0D',
    },
    searchButtonPadding: {
      paddingHorizontal: getResponsiveWidth(16),
      height: getResponsiveHeight(40),
      flexDirection: 'row',
      alignItems: 'center',
    },

    searchBarPlaceholderText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Lato-Regular',
      color: '#7c7c7c',
    },
    searchBarInputText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Lato-Regular',
      color: '#f1f1f1',
    },
    quantityText: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(15),
      color: '#CCCCCC',
    },
    quantityNumberText: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(15),
      color: '#F1F1F1',
    },
    userNameText: {
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(14),
      color: '#F1F1F1',
    },
    subText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(14),
    },
    popupHeaderText: {
      color: '#F1F1F1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },
    buttonText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Poppins-Bold',
      color: '#f1f1f1',
    },
    popupDescriptionText: {
      color: '#ededed',
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(13),
    },
    grayTab: {
      borderRadius: 7,
      borderColor: 'rgba(204, 204, 204, 0.7)',
      borderWidth: 1.45,
    },
    selectAllText: {
      fontWeight: 700,
      fontSize: getResponsiveHeight(14),
      color: '#76B1CC',
    },
    modalStyle: {
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'rgba(0, 0, 0, 0.76)',
      zIndex: 9999999999,
    },

    popup: {
      borderRadius: 7,
      paddingVertical: getResponsiveHeight(24),
      paddingHorizontal: getResponsiveWidth(16),
      backgroundColor: '#171717',
    },

    headerText: {
      fontSize: getResponsiveHeight(16),
      fontFamily: 'Poppins-SemiBold',
      color: '#f1f1f1',
    },

    buttonText: {
      fontSize: getResponsiveHeight(15),
      fontFamily: 'Poppins-SemiBold',
      color: '#f1f1f1',
    },

    placeholderInputText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(14),
    },

    inputText: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(14),
    },

    modalButton: {
      height: getResponsiveHeight(48),
      backgroundColor: '#3f3f3f',
      borderRadius: 99999,
    },

    inputBox: {
      borderColor: 'rgba(204, 204, 204, 0.55)',
      borderWidth: 0.5,
      backgroundColor: '#282828',
      borderRadius: 9,
      width: '99%',
      paddingVertical: getResponsiveHeight(15),
      paddingHorizontal: getResponsiveWidth(16),
    },

    popupButton: {
      paddingVertical: getResponsiveHeight(13),
      borderRadius: 9999,
    },

    popupButtonText: {
      fontFamily: 'Poppins-Bold',
      fontSize: getResponsiveHeight(14),
      color: '#f1f1f1',
    },
    popupCancel: {
      borderColor: '#5d5d5d',
      borderWidth: 1.5,
      paddingVertical: getResponsiveHeight(13),
      borderRadius: 9999,
    },
    popup: {
      borderRadius: 7,
      backgroundColor: '#171717',
    },

    redPopup: {
      borderRadius: 5,
      backgroundColor: '#cf6679',
      padding: getResponsiveHeight(16),
    },
    popupHeader: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },

    normalText: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(14),
      color: '#cccccc',
    },
  });


  const passedStyles = StyleSheet.create({
    appBox: {
      borderRadius: 11,
      padding: 20,
    },

    appText: {
      fontSize: 16,
      fontFamily: 'Poppins-SemiBold',
      color: '#171717',
    },

    popup: {
      borderRadius: 7,
      borderWidth: 2,
      backgroundColor: '#171717',
      paddingVertical: 32,
      paddingHorizontal: 20,
    },
    header: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: 26,
    },
    searchBar: {
      backgroundColor: '#0D0D0D',
      flex: 1,
    },
    searchBarView: {
      borderRadius: 5,
      borderWidth: 1.35,
      paddingRight: 16,
      backgroundColor: '#0D0D0D',
    },
    searchButtonPadding: {
      paddingHorizontal: 16,
      height: 40,
      flexDirection: 'row',
      alignItems: 'center',
    },

    searchBarPlaceholderText: {
      fontSize: 14,
      fontFamily: 'Lato-Regular',
      color: '#7c7c7c',
    },
    searchBarInputText: {
      fontSize: 14,
      fontFamily: 'Lato-Regular',
      color: '#f1f1f1',
    },
    quantityText: {
      fontFamily: 'Poppins-Regular',
      fontSize: 15,
      color: '#CCCCCC',
    },
    quantityNumberText: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: 15,
      color: '#F1F1F1',
    },
    userNameText: {
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
      color: '#F1F1F1',
    },
    subText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
    },
    popupHeaderText: {
      color: '#F1F1F1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: 16,
    },

    placeholderInputText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Regular',
      fontSize: 14,
    },

    inputText: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
    },

    buttonText: {
      fontSize: 14,
      fontFamily: 'Poppins-Bold',
      color: '#f1f1f1',
    },
    popupDescriptionText: {
      color: '#ededed',
      fontFamily: 'Poppins-Regular',
      fontSize: 13,
    },
    grayTab: {
      borderRadius: 7,
      borderColor: 'rgba(204, 204, 204, 0.7)',
      borderWidth: 1.45,
    },
    selectAllText: {
      fontWeight: 700,
      fontSize: 14,
      color: '#76B1CC',
    },
  });
      
      
  return {
    selectedRequester, setSelectedRequester,
    leaving, setLeaving,
    inviting, setInviting,
    transfering, setTransfering,
    requesting, setRequesting,
    showTransferList, setShowTransferList,
    renameOrgErrMsg, setRenameOrgErrMsg,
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
    showForceTransfer, setShowForceTransfer,
    renaming, setRenaming,
    newOrgName, setNewOrgName,
    confirmingTransfer, setConfirmingTransfer,
    showInviteRole, setShowInviteRole,
    inviteRole, setInviteRole,




    fuseOptions,
    fuseProject,
    popupButtonDimentions,
    emailRegex,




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
    handleSendRequest,
    handleAcceptRequest,
    handleDenyRequest,
    handleRenameOrg,




    styles,
    passedStyles,
  }
}
    
export default useOrgModalHelpers;