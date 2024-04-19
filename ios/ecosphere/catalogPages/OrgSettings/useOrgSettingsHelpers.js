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
import Stripe from '../../components/Stripe';
import { useUniversalState } from '../../../Context';

import EcoSubLicense from '../../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../../assets/icons/EcoAddLicense.svg';
import EcoDropDownArrow from '../../assets/icons/EcoDropDownArrow.svg';
import EcoSearch from '../../assets/icons/EcoSearch.svg';
import EcoBack from '../../assets/icons/EcoBack.svg';
import EcoBlueCheck from '../../../assets/EcoBlueCheck.svg';
import OrgAppItem from '../../components/OrgAppItem';
import Fuse from 'fuse.js';
import { checkOrg, updateLastOrg } from '../../helpers/fetchHelpers';
import Picker from '../../../Picker';
import Config from '../../../Config';
import EcoClearAll from '../../../assets/EcoClearAll.svg';
import OrgModal from '../../components/OrgModal';
import EcoMore from '../../assets/icons/EcoMore.svg';
import EcoBluePlus from '../../assets/icons/EcoBluePlus.svg';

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
    setOrgs,
    orgs,
    orgCode,
    setOrgCode,
    deviceHeight,
    deviceWidth,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    setLogo,
    getResponsiveHeight,
    getResponsiveWidth,
    firstName,
    lastName,
    projects,
  } = useUniversalState();
      
      
      
      
  // STATE VALUES
  const [openDropdown, setOpenDropdown] = useState(false);
  const [dropdownItems, setDropdownItems] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [cancelingSub, setCancelingSub] = useState(false);
  const [canceledSub, setCanceledSub] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [org, setOrg] = useState(orgs.filter((org) => org.orgCode === orgCode)[0]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [userList, setUserList] = useState([]);
  const [assignedUsers, setAssignedUsers] = useState(null);
  const [searchFocusState, setSearchFocusState] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showNewOrg, setShowNewOrg] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const fuseOptions = {
    keys: ['email', 'name'],
  };

  const fuseProject = new Fuse(userList, fuseOptions);

  const buttonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(48),
  };
      
      
      
      
      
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
  }, [orgCode, JSON.stringify(orgs)]);

  useEffect(() => {
    if (selectedApp.length) {
      setAssignedUsers(org.assignedUsers[selectedApp]);
    } else {
      setAssignedUsers(null);
    }
  }, [selectedApp, JSON.stringify(org.assignedUsers)]);
      
      
      
      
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
  const setOrgInfo = async () => {
    const org =
      orgs.filter((org) => org.orgCode === orgCode).length ? orgs.filter((org) => org.orgCode === orgCode)[0] : orgs[0];

    setAssignedUsers(org.assignedUsers[selectedApp]);
    setUserList(org.userList);
    setFilteredUsers(org.userList);
    fuseProject.setCollection(org.userList);
    setOrg(org);
    getOrgFolders(orgCode);
    if (org.transferRequests.length) {
      setHasRequest(true);
      setPageState(1);
    }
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
      setPopupMsgState({ message: `Success: Removed ${quantity} Licenses`, success: true });
      setClearPopupState(true);
      setCancelingSub(false);
      setQuantity(0);
    } else {
      setPopupMsgState({ message: `An error occured, Please try again`, success: false });
      setClearPopupState(true);
    }
  };

  const handleUserSearch = (name) => {
    if (name.length === 0) {
      setFilteredUsers(userList);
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
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      setPopupMsgState({ message: `Switch to ${orgs.find((i) => i.orgCode === orgCode).orgName}`, success: true });
      setClearPopupState(true);
    } catch (error) {
      console.log(error);
      setPopupMsgState({ message: 'Switch failed. Please try again', success: false });
      setClearPopupState(true);
    }
  };


  const handleCheckUser = async (user) => {
    if (assignedUsers[user.email] === true) {
      const newAssigned = assignedUsers;
      delete newAssigned[user.email];
      const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
      const distributeData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerID: customerID,
          assignedUsers: { ...newAssigned },
          app: selectedApp,
        }),
      });
      if (distributeData.ok) {
        await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      } else {
        setPopupMsgState({ message: `An error occured, Please try again`, success: false });
        setClearPopupState(true);
      }
    } else {
      const newAssigned = assignedUsers;
      newAssigned[user.email] = true;
      const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
      const distributeData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerID: customerID,
          assignedUsers: newAssigned,
          app: selectedApp,
        }),
      });
      if (distributeData.ok) {
        await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      } else {
        setPopupMsgState({ message: `An error occured, Please try again`, success: false });
        setClearPopupState(true);
      }
    }
  };


  const handleCreateOrg = async () => {
    const newOrgObj = {
      orgCode: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
      orgName: newOrgName,
      owner: userEmail,
      userList: [{ email: userEmail, name: `${firstName} ${lastName}` }],
      projectList: [],
      logo: '',
      transferRequests: [],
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
      setPopupMsgState({ message: `Success: ${newOrgName} has been created`, success: true });
      setClearPopupState(true);
      setShowNewOrg(false);
      setNewOrgName('');
      setShowMainNav(true);
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, newOrgObj.orgCode);
      setOrgCode(newOrgObj.orgCode);
    } else {
      setPopupMsgState({ message: `An error occured, Please try again`, success: false });
      setClearPopupState(true);
    }
  };
      





  const styles = StyleSheet.create({
    appBox: {
      borderRadius: 11,
      padding: getResponsiveHeight(20),
    },

    appText: {
      fontSize: getResponsiveHeight(16),
      fontFamily: 'Poppins-SemiBold',
      color: '#1e1e1e',
    },

    popup: {
      borderRadius: 7,
      borderWidth: 2,
      backgroundColor: '#1e1e1e',
      paddingVertical: getResponsiveHeight(24),
      paddingHorizontal: getResponsiveWidth(16),
    },
    header: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(22),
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
      backgroundColor: '#1e1e1e',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      zIndex: 100,
    },
    inputBox: {
      borderColor: 'rgba(204, 204, 204, 0.4)',
      borderRadius: 9,
      backgroundColor: '#2a2a2a',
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
      org, setOrg,
      filteredUsers, setFilteredUsers,
      userList, setUserList,
      assignedUsers, setAssignedUsers,
      searchFocusState, setSearchFocusState,
      userSearch, setUserSearch,
      quantity, setQuantity,
      showModal, setShowModal,
      showNewOrg, setShowNewOrg,



      fuseOptions,
      fuseProject,
      buttonDimentions,




      getPixelsFromRow,
      timeConverter,
      setOrgInfo,




      handleUserSearch,
      handleOrgSwitch,
      handleCheckUser,
      handleCreateOrg,
      handleRemoveSub,




      styles,
    }
  }
      
  export default useOrgSettingshelpers;