import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useGlobalState } from '../../Context';
import { gridArea } from '../../../layoutHelpers';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../Context';

import EcoSubLicense from '../../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../../assets/icons/EcoAddLicense.svg';
import EcoDropDownArrow from '../../assets/icons/EcoDropDownArrow.svg';
import EcoSearch from '../../assets/icons/EcoSearch.svg';
import EcoBack from '../../assets/icons/EcoBack.svg';
import EcoBlueCheck from '../../../assets/EcoBlueCheck.svg';
import OrgAppItem from './components/OrgAppItem/OrgAppItem';
import Fuse from 'fuse.js';
import { checkOrg, updateLastOrg } from '../../helpers/fetchHelpers';
import Picker from '../../../universalComponents/Picker';
import Config from '../../../Config';
import EcoClearAll from '../../../assets/EcoClearAll.svg';
import OrgModal from './popups/OrgModal/OrgModal';
import EcoMore from '../../assets/icons/EcoMore.svg';
import EcoBluePlus from '../../assets/icons/EcoBluePlus.svg';
import useInfoHelpers from '../../../useFetchHelpers';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../slices/globalValuesSlice';
import { replaceOrgCode } from '../../../slices/orgDataSlice';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
const useOrgSettingshelpers = () => {

  // CONTEXT VALUES
  const {
    setPageState,
    setHasRequest,
    getOrgFolders,
    setShowMainNav,
    showLicensePage,
    setShowLicensePage,
    showStripe,
    setShowStripe,
  } = useGlobalState();
  const {
    orgs,
    orgCode,
    deviceHeight,
    deviceWidth,
    userEmail,
    getResponsiveHeight,
    getResponsiveWidth,
    firstName,
    lastName,
    projects,
    roles,
    org,
    transferRequests
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillRoleInfo,
  } = useInfoHelpers();

  const dispatch = useDispatch();
      
      
      
      
  // STATE VALUES
  const [openDropdown, setOpenDropdown] = useState(false);
  const [dropdownItems, setDropdownItems] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [cancelingSub, setCancelingSub] = useState(false);
  const [canceledSub, setCanceledSub] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [assignedUsers, setAssignedUsers] = useState(null);
  const [searchFocusState, setSearchFocusState] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showNewOrg, setShowNewOrg] = useState(false);
  const [requestIndex, setRequestIndex] = useState(0);
  const [showTransferRequests, setShowTransferRequests] = useState(false);
  const [assignedAll, setAssignedAll] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const fuseOptions = {
    keys: ['email', 'name'],
  };

  const fuseProject = new Fuse(roles, fuseOptions);

  const buttonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(48),
  };
      
  const roleMap = {0: "Owner", 1: "Administrator", 2: "General Member"}
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    const items = orgs.map((org) => {
      return { label: org.orgName, value: org.orgCode };
    });
    setDropdownItems(items);
  }, [JSON.stringify(orgs)]);

  useEffect(() => {
    if (openDropdown) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [openDropdown]);

  useEffect(() => {
    setOrgInfo();
  }, [orgCode, JSON.stringify(orgs), JSON.stringify(roles)]);

  useEffect(() => {
    if (selectedApp.length) {
      setAssignedUsers(roles.filter((role) => role[`assignedUser_${selectedApp}`] === true));
    } else {
      setAssignedUsers(null);
    }
  }, [selectedApp, JSON.stringify(roles.filter((role) => role[`assignedUser_${selectedApp}`] === true))]);
      
      
      
      
  // FUNCTIONS
  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  function timeConverter(UNIX_timestamp) {
    const a = new Date(UNIX_timestamp * 1000);
    const year = a.getFullYear();
    const month = a.getMonth() + 1;
    const date = a.getDate();
    const time = `${month}/${date}/${year}`;
    return time;
  }

  const getDaysRemaining = (time) => {
    const expiration = time + 604800;
    const currentTime = new Date() / 1000;
    const daysRemaining = Math.round((expiration - currentTime) / 86400);

    return daysRemaining > 6 ? "1 week" : `${daysRemaining} days`;
  }

  const setOrgInfo = async () => {
    setAssignedUsers(roles.filter((role) => role[`assignedUser_${selectedApp}`] === true));
    setFilteredUsers(roles);
    fuseProject.setCollection(roles);
    getOrgFolders(orgCode);
  };

        
      
      
      
      
  // HANDLERS
  const handleRemoveSub = async () => {
    const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
    const response = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/stripe/update-quantity`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerID: customerID,
        quantity:
          parseInt(orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[selectedApp]) - parseInt(quantity),
        app: selectedApp,
      }),
    });

    if (response.ok) {
      dispatch(replacePopupMsg({ message: `Success: Removed ${quantity} Licenses`, success: true }));
      dispatch(triggerPopupMsgClear());
      setCancelingSub(false);
      setQuantity(0);
    } else {
      dispatch(replacePopupMsg({ message: `An error occured, Please try again`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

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


  const handleOrgSwitch = async (orgCode) => {
    try {
      await updateLastOrg(userEmail, orgCode);
      await fillOrgInfo();
      await fillRoleInfo(orgCode);
      dispatch(replacePopupMsg({ message: `Switch to ${orgs.find((i) => i.orgCode === orgCode).orgName}`, success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      console.log(error);
      dispatch(replacePopupMsg({ message: 'Switch failed. Please try again', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleUnassignAllLicenses = async () => {
    const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
    
    for (let i = 0; i < filteredUsers.length; i++) {
      const user = filteredUsers[i];
      if (user[`assignedUser_${selectedApp}`]) {
       await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            customerID: customerID,
            user: user,
            app: selectedApp,
          }),
        });
      }
    }
    await fillOrgInfo();
    await fillRoleInfo();
  }

  const handleAssignAllLicenses = async () => {
    let count = 0;
    const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
    
    for (let i = 0; i < filteredUsers.length && org[`licenses_available_${selectedApp}`] > count; i++) {
      const user = filteredUsers[i];
      if (!user[`assignedUser_${selectedApp}`]) {
       await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            customerID: customerID,
            user: user,
            app: selectedApp,
          }),
        });
        count++;
      }
    }
    await fillOrgInfo();
    await fillRoleInfo();
  }

  const handleCheckUser = async (user) => {
    const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
    const distributeData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerID: customerID,
        user: user,
        app: selectedApp,
      }),
    });
    if (distributeData.ok) {
      await fillOrgInfo();
      await fillRoleInfo();
    } else {
      dispatch(replacePopupMsg({ message: `An error occured, Please try again`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };


  const handleCreateOrg = async () => {
    const newOrgObj = {
      orgCode: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
      orgName: newOrgName,
      owner: userEmail,
      logo: '',
    };
    const response = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/create`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newOrgObj),
    });
    if (response.ok) {
      dispatch(replacePopupMsg({ message: `Success: ${newOrgName} has been created`, success: true }));
      dispatch(triggerPopupMsgClear());
      setShowNewOrg(false);
      setNewOrgName('');
      setShowMainNav(true);
      await updateLastOrg(userEmail, newOrgObj.orgCode);
      await fillOrgInfo();
      await fillRoleInfo(newOrgObj.orgCode);
      dispatch(replaceOrgCode(newOrgObj.orgCode));
    } else {
      dispatch(replacePopupMsg({ message: `An error occured, Please try again`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };


  const handleAcceptRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/accept`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: transferRequests[requestIndex].email,
        admin: userEmail,
      }),
    })
    setShowTransferRequests(false);
    await fillOrgInfo();
    await fillRoleInfo();
  }

  const handleDenyRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/transfer/deny`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: transferRequests[requestIndex].email,
      }),
    })
    if (transferRequests.length === 1) {
      setShowTransferRequests(false);
    }
    setRequestIndex(0);
    await fillOrgInfo();
    await fillRoleInfo();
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
      paddingVertical: getResponsiveHeight(24),
      paddingHorizontal: getResponsiveWidth(16),
    },
    header: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(20),
    },

    inviteHeader: {
      color: '#f1f1f1',
      fontSize: getResponsiveHeight(18),
      fontFamily: 'Poppins-SemiBold',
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
      fontSize: getResponsiveHeight(13.5),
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
      borderColor: 'rgba(204, 204, 204, 0.75)',
      borderWidth: 1.45,
    },
    selectAllText: {
      fontWeight: 700,
      fontSize: getResponsiveHeight(14),
      color: '#76B1CC',
    },
    backButton: {
      backgroundColor: '#3f3f3f',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    createButton: {
      backgroundColor: '#76b1cc',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    slideUp: {
      backgroundColor: '#171717',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      zIndex: 100,
    },
    inputBox: {
      borderColor: 'rgba(204, 204, 204, 0.4)',
      borderRadius: 9,
      backgroundColor: '#282828',
      paddingBottom: getResponsiveHeight(15),
      paddingTop: getResponsiveHeight(15),
      paddingLeft: getResponsiveWidth(24),
      borderWidth: 1,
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
  });
      
    return {
      openDropdown, setOpenDropdown,
      dropdownItems, setDropdownItems,
      selectedApp, setSelectedApp,
      cancelingSub, setCancelingSub,
      canceledSub, setCanceledSub,
      newOrgName, setNewOrgName,
      filteredUsers, setFilteredUsers,
      assignedUsers, setAssignedUsers,
      searchFocusState, setSearchFocusState,
      userSearch, setUserSearch,
      quantity, setQuantity,
      showModal, setShowModal,
      showNewOrg, setShowNewOrg,
      requestIndex, setRequestIndex,
      showTransferRequests, setShowTransferRequests,
      assignedAll, setAssignedAll,



      fuseOptions,
      fuseProject,
      buttonDimentions,
      roleMap,




      getPixelsFromRow,
      timeConverter,
      setOrgInfo,
      getDaysRemaining,




      handleUserSearch,
      handleOrgSwitch,
      handleAssignAllLicenses,
      handleCheckUser,
      handleCreateOrg,
      handleRemoveSub,
      handleAcceptRequest,
      handleDenyRequest,
      handleUnassignAllLicenses,




      styles,
    }
  }
      
  export default useOrgSettingshelpers;