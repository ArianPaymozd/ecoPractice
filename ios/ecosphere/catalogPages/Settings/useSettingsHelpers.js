import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Keyboard,
} from 'react-native';
import { useGlobalState } from '../../Context';
import User from './components/User';
import { gridArea } from '../../../layoutHelpers';
import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../Context';
import { checkOrg, checkToken, updateLastOrg } from '../../helpers/fetchHelpers';

import EcoUserProfileEdit from '../../assets/icons/EcoUserProfileEdit.svg';
import EcoUPArrow from '../../assets/icons/EcoUPArrow.svg';
import EcoSupport from '../../assets/icons/EcoSupport.svg';
import EcoUPSwitchOrganization from '../../assets/icons/EcoUPSwitchOrganization.svg';
import EcoUPChangePass from '../../assets/icons/EcoUPChangePass.svg';
import EcoUPDelete from '../../assets/icons/EcoUPDelete.svg';
import EcoUPDisable from '../../assets/icons/EcoUPDisable.svg';
import EcoUPDocs from '../../assets/icons/EcoUPDocs.svg';
import EcoUPOrgLogo from '../../assets/icons/EcoUPOrgLogo.svg';
import EcoUPCamera from '../../assets/icons/EcoUPCamera.svg';
import EcoBack from '../../assets/icons/EcoBack.svg';
import EcoEyeOpen from '../../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../../assets/icons/EcoEyeClosed.svg';
import EcoError from '../../assets/icons/EcoError.svg';
import EcoWarning from '../../assets/icons/EcoWarning.svg';
import EcoSnapDropDownArrow from '../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';

import Picker from '../../../universalComponents/Picker';
import Config from '../../../Config';
import SlideUp from '../../../universalComponents/SlideUp';
import useAWSHelpers from '../../helpers/awsHelpers';
import useInfoHelpers from '../../../useFetchHelpers';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../slices/globalValuesSlice';
import { replaceLogo, replaceOrg, replaceOrgCode, replaceOrgs, replaceRoles } from '../../../slices/orgDataSlice';
import { replacePermissions } from '../../../slices/permissionsSlice';
import { editUserEmail, replaceAuthState, replaceFiltered, replaceFirstName, replaceLastName, replaceProfilePicture, replaceProjectID, replaceProjects, replaceUserRole } from '../../../slices/globalDataSlice';
import { updateProfilePictureController } from '../../LocalData/controllers/userController';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const useSettingsHelpers = () => {
const { editLogo, editProfilePicture } = useAWSHelpers();

  // CONTEXT VALUES
  const { 
    setPageState, 
    setShowMainNav, 
    setHasRequest 
  } = useGlobalState();

  const {
    orgCode,
    deviceHeight,
    deviceWidth,
    orgs,
    userEmail,
    firstName,
    lastName,
    logo,
    profilePicture,
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()

      
      
  const dispatch = useDispatch();
      
      
  // STATE VALUES
  const [selectedSetting, setSelectedSetting] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const [deleteErrorMessage, setDeleteErrorMessage] = useState('');
  const [hideOldPass, setHideOldPass] = useState(true);
  const [hideNewPass, setHideNewPass] = useState(true);
  const [hideConfirmPass, setHideConfirmPass] = useState(true);
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newProfilePicture, setNewProfilePicture] = useState(null);
  const [newLogo, setNewLogo] = useState(null);
  const [showOrgPicker, setShowOrgPicker] = useState(false);
  const [changeNameError, setChangeNameError] = useState(false);
  const [issueSelectedApp, setIssueSelectedApp] = useState('');
  const [issueCategory, setIssueCategory] = useState('');
  const [issueMessage, setIssueMessage] = useState('');
  const [issueSubject, setIssueSubject] = useState('');
  const [supportError, setSupportError] = useState(false);
  const [appSelectionError, setAppSelectionError] = useState(false);
  const [categoryError, setCategoryError] = useState(false);
  const [messageError, setMessageError] = useState(false);
  const [showAppDropdown, setShowAppDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [changeNameErrorMessage, setchangeNameErrorMessage] = useState('');
  const [disablePassErrMsgState, setDisablePassErrMsgState] = useState('');
  const [avoidanceOffset, setAvoidanceOffset] = useState(-400);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const fullPageButtonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(46),
  };

  const popupButtonDimentions = {
    width: getResponsiveWidth(152),
    height: getResponsiveHeight(46),
  };

      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    setNewFirstName(firstName);
    setNewLastName(lastName);
  }, [firstName, lastName]);

  useEffect(() => {
    if (isTablet) {
      return () => {}
    }
    if (selectedSetting.length || showOrgPicker) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [selectedSetting, showOrgPicker]);
      
      
      
      
  // FUNCTIONS

  const getToken = async () => {
    const tokenString = await AsyncStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken;
  };

  const issueCategories = () => {
    if (issueSelectedApp === 'ecoSphere') {
      return [
        { label: 'Bug Issue', value: 'Bug' },
        { label: 'General Question', value: 'Inquiry' },
        { label: 'License Issue', value: 'License' },
        { label: 'Organization Issue', value: 'Organization' },
        { label: 'Payment Issue', value: 'Payment' },
      ];
    } else if (issueSelectedApp === 'ecoSnap') {
      return [
        { label: 'Bug Issue', value: 'Bug' },
        { label: 'General Question', value: 'Inquiry' },
        { label: 'Export Issue', value: 'Export' },
        { label: 'Upload Issue', value: 'Upload' },
      ];
    } else {
      return [];
    }
  };

  const getCategoryName = () => {
    return issueCategories().filter((category) => category.value === issueCategory)[0].label;
  };
        
      
      
      
      
  // HANDLERS
  const handleLogout = async () => {
    await AsyncStorage.clear();
    dispatch(replaceFiltered([]));
    dispatch(replaceProjects([]));
    dispatch(editUserEmail(''));
    dispatch(replaceAuthState(''));
    dispatch(replaceProjectID(''));
    dispatch(replaceFirstName(''));
    dispatch(replaceLastName(''));
    dispatch(replaceProfilePicture(''));
    dispatch(replaceLogo(''));
    setShowMainNav(true);
    setPageState(0);
    dispatch(replaceOrgs([]));
    dispatch(replaceOrgCode(('')));
    dispatch(replaceOrg({}))
    dispatch(replacePermissions({}))
    dispatch(replaceUserRole({}))
    dispatch(replaceRoles([]))
  };

  const handleDocumentSelection = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
      base64: true,
    });
    setNewProfilePicture(result.assets[0]);
  };

  const handleLogoSelection = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    setNewLogo(result.assets[0]);
  };

  const handleSendSupportTicket = async () => {
    try {
      const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/support`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subject: issueSubject,
          app: issueSelectedApp,
          category: issueCategory,
          message: issueMessage,
        }),
      });
      if (data.ok) {
        dispatch(replacePopupMsg({ message: 'Your support ticket has been sent', success: true }));
        dispatch(triggerPopupMsgClear());
        setSelectedSetting('');
        setIssueCategory('');
        setIssueMessage('');
        setIssueSelectedApp('');
        setIssueSubject('');
        setSupportError(false);
        setAppSelectionError(false);
        setCategoryError(false);
        setMessageError(false);
      } else {
        dispatch(replacePopupMsg({ message: 'Unable to send support ticket. Please try again', success: false }));
        dispatch(triggerPopupMsgClear());
      }
    } catch (error) {
      console.log(error);
      dispatch(replacePopupMsg({ message: 'Unable to send support ticket. Please try again', success: false }));
      dispatch(triggerPopupMsgClear());
    }
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/support`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        subject: issueSubject,
        app: issueSelectedApp,
        category: issueCategory,
        message: issueMessage,
      }),
    });
  };

  const handleUpdatePassword = async () => {
    try {
      if (!newPassword.length) {
        setPasswordMessage('Please enter a valid password.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setPasswordMessage('Passwords do not match.');
        return;
      }
      const newPass = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/password`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: userEmail,
          password: password,
          newPassword: newPassword,
        }),
      });

      const newPassRes = await newPass.json();
      if (newPassRes.auth === false) {
        setPasswordError(true);
        return;
      }

      if (!newPass.ok) {
        dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
        dispatch(triggerPopupMsgClear());
      } else {
        dispatch(replacePopupMsg({ message: 'Your password has been successfully updated!', success: true }));
        dispatch(triggerPopupMsgClear());
        setSelectedSetting('');
        setPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }

      setSelectedSetting('');
    } catch (err) {
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleUpdateLogo = async () => {
    const link = updateOrgLogo({orgCode: orgCode, logo: newLogo});
    await editLogo(orgCode, newLogo);
    if (link) {
      dispatch(replacePopupMsg({ message: `Success: Organization logo uploaded`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
    }
    await fillOrgInfo()
    await fillPermissionInfo()
    await fillRoleInfo()
    setNewLogo(null);
    setSelectedSetting('');
  };
  const handleUpdateUser = async () => {
    if (!newFirstName.length || !newLastName.length) {
      setChangeNameError(true);
      setchangeNameErrorMessage('Please enter a valid name.');
      return;
    }

    try {
      await updateUserInfoController({
        firstName: newFirstName,
        lastName: newLastName,
      })
      // const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/update`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     userEmail: userEmail,
      //     firstName: newFirstName,
      //     lastName: newLastName,
      //   }),
      // });

      // if (!data.ok) {
      //   dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      //   dispatch(triggerPopupMsgClear());
      //   throw new Error('Network response was not ok');
      // } else {
        dispatch(replacePopupMsg({ message: 'Your changes have been saved!', success: true }));
        dispatch(triggerPopupMsgClear());
      // }
    } catch (error) {
      console.log('Network response was not ok');
    }

    if (newProfilePicture) {
      const link = await updateProfilePictureController({image: newProfilePicture.uri});
      await editProfilePicture(userEmail, newProfilePicture);
      dispatch(replaceProfilePicture(link));
    }

    // const token = await getToken();
    // const matchToken = await checkToken(token);
    const User = JSON.parse(await AsyncStorage.getItem('User'));

    await fillOrgInfo()
    await fillPermissionInfo()
    await fillRoleInfo()

    dispatch(replaceFirstName(User.firstName));
    dispatch(replaceLastName(User.lastName));
    setNewProfilePicture(null);
    setSelectedSetting('');
  };

  const handleDisableUser = async () => {
    try {
      const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/disable`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: userEmail,
          password: password,
          status: true,
        }),
      });
      if (data.ok) {
        setSelectedSetting('');
        setPassword('');
        dispatch(replacePopupMsg({ message: 'Success: Your account has been disabled.', success: true }));
        dispatch(triggerPopupMsgClear());
        await handleLogout();
      } else {
        setDisablePassErrMsgState('Your password is incorrect. Please try again.');
        const res = await data.json();
      }
    } catch (error) {
      console.log(error)
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleDeleteUser = async () => {
    const deleteAccount = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/delete`, {
      method: 'DELETE',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userEmail: userEmail,
        password: password,
      }),
    });
    if (!deleteAccount.ok) {
      setDeleteError(true);
      setDeleteErrorMessage('Password is incorrect. Please try again');
      return;
    }
    setDeleteError(false);
    setDeleteErrorMessage('');
    setSelectedSetting('');
    setPassword('');
    await handleLogout();
  };

  const handleOrgSwitch = async (orgCode) => {
    try {
      await updateLastOrg(userEmail, orgCode);
      await fillOrgInfo()
      await fillPermissionInfo()
      await fillRoleInfo(orgCode)
      dispatch(replacePopupMsg({ message: `Switch to ${orgs.find((i) => i.orgCode === orgCode).orgName}`, success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      console.log(error);
      dispatch(replacePopupMsg({ message: 'Switch failed. Please try again', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };
      
      






  const styles = StyleSheet.create({
    header: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(18.5),
      color: '#f1f1f1',
    },

    subtitle: {
      fontFamily: 'Poppins-Regular',
      color: '#cccccc',
      fontSize: getResponsiveHeight(13),
    },

    blueIcon: {
      backgroundColor: '#76b1cc',
      padding: getResponsiveHeight(8),
      borderRadius: 9999,
      height: getResponsiveHeight(32),
      width: getResponsiveHeight(32),
      alignItems: 'center',
      justifyContent: 'center',
    },

    sectionHeader: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(12),
      color: '#cccccc',
    },

    sectionText: {
      color: '#cccccc',
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Poppins-Medium',
    },

    topBox: {
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      backgroundColor: 'rgba(0,0,0,0.3)',
      paddingVertical: getResponsiveHeight(20),
      paddingHorizontal: getResponsiveWidth(24),
      borderBottomWidth: 1,
      borderColor: '#3f3f3f',
    },

    middleBox: {
      backgroundColor: 'rgba(0,0,0,0.3)',
      paddingVertical: getResponsiveHeight(20),
      paddingHorizontal: getResponsiveWidth(24),
      borderBottomWidth: 1,
      borderColor: '#3f3f3f',
    },

    guideHeader: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16.5),
      color: '#ededed',
    },

    guideSubHeader: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(15),
      color: '#ededed',
    },

    bottomBox: {
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
      backgroundColor: 'rgba(0,0,0,0.3)',
      paddingVertical: getResponsiveHeight(20),
      paddingHorizontal: getResponsiveWidth(24),
    },

    popupHeader: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },

    redText: {
      color: '#cf6679',
      fontFamily: 'Poppins-Bold',
      fontSize: getResponsiveHeight(14),
    },

    slideUp: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      backgroundColor: '#171717',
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

    popupCancel: {
      borderColor: '#5d5d5d',
      borderWidth: 1.5,
      paddingVertical: getResponsiveHeight(13),
      borderRadius: 9999,
    },

    errorText: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(12),
      color: '#cf6679',
    },

    errorLine: {
      borderBottomWidth: 2,
      borderBottomColor: '#cf6679',
      flexDirection: 'row',
      alignItems: 'center',
    },

    popupButton: {
      paddingVertical: getResponsiveHeight(12),
      borderRadius: 9999,
    },

    popupButtonText: {
      fontFamily: 'Poppins-Bold',
      fontSize: getResponsiveHeight(14),
      color: '#f1f1f1',
    },

    inputText: {
      color: '#F1F1F1',
      height: getResponsiveHeight(33),
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Poppins-Medium',
    },

    placeInputText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Regular',
    },

    inputLine: {
      borderBottomWidth: 1.5,
      borderBottomColor: '#717171',
      flexDirection: 'row',
      alignItems: 'center',
    },

    supportInputLine: {
      borderWidth: 1,
      borderRadius: 9,
      height: getResponsiveHeight(51),
      paddingHorizontal: getResponsiveWidth(20),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    inputQuestion: {
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(12.5),
      color: '#f1f1f1',
    },

    buttonText: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
      color: '#f1f1f1',
    },

    grayButton: {
      backgroundColor: '#3f3f3f',
      borderRadius: 999,
      alignItems: 'center',
      justifyContent: 'center',
    },

    blueButton: {
      backgroundColor: '#76b1cc',
      borderRadius: 999,
      alignItems: 'center',
      justifyContent: 'center',
    },

    longBlueButton: {
      backgroundColor: '#76b1cc',
      borderRadius: 999,
      paddingVertical: getResponsiveHeight(14),
    },

    longButtonText: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },

    saveText: {
      color: '#93ddff',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(17),
    },

    dashedBorder: {
      borderColor: '#717171',
      borderWidth: 2,
      borderStyle: 'dashed',
      borderRadius: 10,
    },

    normalText: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(13.5),
      color: '#cccccc',
    },

    guideText: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(14.25),
      color: '#cccccc',
    },

    successBox: {
      backgroundColor: '#7da632',
      borderRadius: 8,
      paddingVertical: getResponsiveHeight(14),
    },
  });

  return {
    selectedSetting, setSelectedSetting,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    newPassword, setNewPassword,
    passwordMessage, setPasswordMessage,
    passwordError, setPasswordError,
    deleteError, setDeleteError,
    deleteErrorMessage, setDeleteErrorMessage,
    hideOldPass, setHideOldPass,
    hideNewPass, setHideNewPass,
    hideConfirmPass, setHideConfirmPass,
    newFirstName, setNewFirstName,
    newLastName, setNewLastName,
    newProfilePicture, setNewProfilePicture,
    newLogo, setNewLogo,
    showOrgPicker, setShowOrgPicker,
    changeNameError, setChangeNameError,
    issueSelectedApp, setIssueSelectedApp,
    issueCategory, setIssueCategory,
    issueMessage, setIssueMessage,
    issueSubject, setIssueSubject,
    supportError, setSupportError,
    appSelectionError, setAppSelectionError,
    categoryError, setCategoryError,
    messageError, setMessageError,
    showAppDropdown, setShowAppDropdown,
    showCategoryDropdown, setShowCategoryDropdown,
    changeNameErrorMessage, setchangeNameErrorMessage,
    disablePassErrMsgState, setDisablePassErrMsgState,
    avoidanceOffset, setAvoidanceOffset,



    fullPageButtonDimentions,
    popupButtonDimentions,



    getToken,
    issueCategories,
    getCategoryName,



    handleLogout,
    handleDocumentSelection,
    handleLogoSelection,
    handleSendSupportTicket,
    handleUpdatePassword,
    handleUpdateLogo,
    handleUpdateUser,
    handleDisableUser,
    handleDeleteUser,
    handleOrgSwitch,



    styles,
  };
}
      
  export default useSettingsHelpers;