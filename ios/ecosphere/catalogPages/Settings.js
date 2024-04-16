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
import { useGlobalState } from '../Context';
import User from '../components/User';
import { gridArea } from '../../layoutHelpers';
import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { editLogo, editProfilePicture } from '../helpers/awsHelpers';
import { useUniversalState } from '../../Context';
import { checkOrg, checkToken, updateLastOrg } from '../helpers/fetchHelpers';

import EcoUserProfileEdit from '../assets/icons/EcoUserProfileEdit.svg';
import EcoUPArrow from '../assets/icons/EcoUPArrow.svg';
import EcoSupport from '../assets/icons/EcoSupport.svg';
import EcoUPSwitchOrganization from '../assets/icons/EcoUPSwitchOrganization.svg';
import EcoUPChangePass from '../assets/icons/EcoUPChangePass.svg';
import EcoUPDelete from '../assets/icons/EcoUPDelete.svg';
import EcoUPDisable from '../assets/icons/EcoUPDisable.svg';
import EcoUPDocs from '../assets/icons/EcoUPDocs.svg';
import EcoUPOrgLogo from '../assets/icons/EcoUPOrgLogo.svg';
import EcoUPCamera from '../assets/icons/EcoUPCamera.svg';
import EcoBack from '../assets/icons/EcoBack.svg';
import EcoEyeOpen from '../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../assets/icons/EcoEyeClosed.svg';
import EcoError from '../assets/icons/EcoError.svg';
import EcoWarning from '../assets/icons/EcoWarning.svg';
import EcoSnapDropDownArrow from '../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';

import Picker from '../../Picker';
import Config from '../../Config';
import SlideUp from '../../SlideUp';

const Settings = () => {
  const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
  const {
    deviceHeight,
    deviceWidth,
    orgs,
    setOrgCode,
    setPageState,
    orgCode,
    setOrgs,
    setProjects,
    setFiltered,
    setShowMainNav,
    setHasRequest
  } = useGlobalState();

  const {
    userEmail,
    firstName,
    lastName,
    setProfilePicture,
    setLogo,
    logo,
    setFirstName,
    setLastName,
    setUserEmail,
    setAuthState,
    setProjectID,
    profilePicture,
    setPopupMsgState,
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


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
  const [profileSuccess, setProfileSuccess] = useState('');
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
  const [oldPassword, setOldPassword] = useState('');


  const styles = StyleSheet.create({
    header: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(20),
      color: '#f1f1f1',
    },
  
    subtitle: {
      fontFamily: 'Poppins-Regular',
      color: '#cccccc',
      fontSize: getResponsiveHeight(13),
    },
  
    blueIcon: {
      backgroundColor: '#76b1cc',
      padding: 8,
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
      backgroundColor: '#1e1e1e',
    },
  
    popup: {
      borderRadius: 7,
      backgroundColor: '#1e1e1e',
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
      paddingVertical: getResponsiveHeight(13),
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
      justifyContent: 'space-between'
    },
  
    inputQuestion: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(14),
      color: '#ededed',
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

    guideText:{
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

  useEffect(() => {
    setNewFirstName(firstName);
    setNewLastName(lastName);
  }, [firstName, lastName]);

  useEffect(() => {
    if (selectedSetting.length) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [selectedSetting]);

  const fullPageButtonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(52),
  }

  const popupButtonDimentions = {
    width: getResponsiveWidth(150),
    height: getResponsiveHeight(47),
  }

  const handleLogout = async () => {
    await AsyncStorage.clear();
    setFiltered([]);
    setProjects([]);
    setUserEmail('');
    setAuthState('');
    setProjectID('');
    setFirstName('');
    setLastName('');
    setProfilePicture('');
    setLogo('');
    setShowMainNav(true);
    setPageState(0);
    setOrgs([]);
    setOrgCode('');
  };

  const handleDocumentSelection = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
      base64: true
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
        setPopupMsgState({ message: 'Your support ticket has been sent', success: true });
        setClearPopupState(true);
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
        setPopupMsgState({ message: 'Unable to send support ticket. Please try again', success: false });
        setClearPopupState(true);
      }
    } catch (error) {
      console.log(error);
      setPopupMsgState({ message: 'Unable to send support ticket. Please try again', success: false });
      setClearPopupState(true);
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
  }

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
      console.log(password, newPassRes);
      if (newPassRes.auth === false) {
        setPasswordError(true);
        return;
      }

      if (!newPass.ok) {
        setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
        setClearPopupState(true);
      } else {
        setPopupMsgState({ message: 'Your password has been successfully updated!', success: true });
        setClearPopupState(true);
        setSelectedSetting('');
        setPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }

      setSelectedSetting('');
    } catch (err) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
    }
  };

  const handleUpdateLogo = async () => {
    const link = await editLogo(orgCode, newLogo);
    console.log(link);
    if (link) {
      setPopupMsgState({ message: `Success: Organization logo uploaded`, success: true });
      setClearPopupState(true);
    } else {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
    }
    setLogo(link);
    setNewLogo(null);
    setSelectedSetting('');
  };

  const getToken = async () => {
    const tokenString = await AsyncStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken;
  };

  const handleUpdateUser = async () => {
    if (!newFirstName.length || !newLastName.length) {
      setChangeNameError(true);
      setchangeNameErrorMessage('Please enter a valid name.');
      return;
    }

    try {
      const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/update`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: userEmail,
          firstName: newFirstName,
          lastName: newLastName,
        }),
      });

      if (!data.ok) {
        setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
        setClearPopupState(true);
        throw new Error('Network response was not ok');
      } else {
        setPopupMsgState({ message: 'Your changes have been saved!', success: true });
        setClearPopupState(true);
      }
    } catch (error) {
      console.log('Network response was not ok');
    }

    if (newProfilePicture) {
      const link = await editProfilePicture(userEmail, newProfilePicture);
      console.log(link);
      setProfilePicture(link);
    }

    const token = await getToken();
    const matchToken = await checkToken(token);

    setFirstName(matchToken.user.firstName);
    setLastName(matchToken.user.lastName);
    setNewProfilePicture(null);
    setSelectedSetting('');
    setProfileSuccess('Your name has been updated!');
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
        setPopupMsgState({ message: 'Success: Your account has been disabled.', success: true });
        setClearPopupState(true);
        await handleLogout();
      } else {
        setDisablePassErrMsgState('Your password is incorrect. Please try again.');
        const res = await data.json();
        console.log(res, password);
      }
    } catch (error) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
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
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      setPopupMsgState({ message: `Switch to ${orgs.find(i => i.orgCode === orgCode).orgName}`, success: true });
      setClearPopupState(true);
    } catch (error) {
      console.log(error);
      setPopupMsgState({ message: 'Switch failed. Please try again', success: false });
      setClearPopupState(true);
    }
    // setOrgCode(org.orgCode);
  };

  const issueCategories = () => {
    if (issueSelectedApp === 'ecoSphere') {
      return [{ label: 'Bug Issue', value: 'Bug' }, { label: 'General Question', value: 'Inquiry' }, { label: 'License Issue', value: 'License' }, { label: 'Organization Issue', value: 'Organization' }, { label: 'Payment Issue', value: 'Payment' }];
    } else if (issueSelectedApp === 'ecoSnap') {
      return [{ label: 'Bug Issue', value: 'Bug' }, { label: 'General Question', value: 'Inquiry' }, { label: 'Export Issue', value: 'Export' }, { label: 'Upload Issue', value: 'Upload' }];
    } else {
      return []
    }
  }

  const getCategoryName = () => {
    return issueCategories().filter((category) => category.value === issueCategory)[0].label;
  }

  const renderSetting = () => {
    switch (selectedSetting) {
      case 'profile':
        return (
          <SlideUp 
            toggler={() => {
              setSelectedSetting('');
              setNewLogo(null)}
            }
            padding={true}
            avoid={false}
          >
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 32 }}>
                <View style={{ width: 29 }}>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedSetting('');
                      setNewLogo(null);
                    }}
                  >
                    <EcoBack />
                  </TouchableOpacity>
                </View>
                <Text style={{ ...styles.header }}>Edit Profile</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 140,
                    height: 140,
                    marginTop: 40,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => handleDocumentSelection()}
                  >
                  {newProfilePicture ?
                    <Image
                      source={{ uri: newProfilePicture.uri }}
                      style={{ width: 140, height: 140, borderRadius: 9999 }}
                    />
                  : profilePicture ?
                    <Image source={{ uri: profilePicture }} style={{ width: 140, height: 140, borderRadius: 9999 }} />
                  : <View
                      style={{
                        backgroundColor: '#3f3f3f',
                        borderRadius: 9999,
                        width: 140,
                        height: 140,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: 40 }}>
                        {firstName[0]}
                        {lastName[0]}
                      </Text>
                    </View>
                  }</TouchableOpacity>
                  {/* {newProfilePicture ? <Image source={{ uri: newProfilePicture.uri }} style={{ width: 140, height: 140, borderRadius: 9999 }} /> 
                                : 
                                    <View style={{backgroundColor: '#3f3f3f', borderRadius: 9999, width: 140, height: 140, alignItems: 'center', justifyContent: 'center'}}>
                                        <Text style={{color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: 40}}>
                                            {firstName[0]}{lastName[0]}
                                        </Text>
                                    </View>} */}
                  <TouchableOpacity
                    style={{ ...styles.blueIcon, position: 'absolute', right: 0, bottom: 0 }}
                    onPress={() => handleDocumentSelection()}
                  >
                    <EcoUPCamera />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={{ marginTop: 32 }}>
                <Text style={{ ...styles.inputQuestion }}>First Name *</Text>
              </View>
              <View
                style={{
                  marginTop: 20,
                  ...(!newFirstName.length && changeNameError ? styles.errorLine : styles.inputLine),
                }}
              >
                <TextInput
                  placeholder='First Name'
                  value={newFirstName}
                  onChangeText={setNewFirstName}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                />
                
              </View>
              {!newFirstName.length && changeNameError ?
                  <View style={{alignItems: 'center', flexDirection: 'row', marginTop: 8}}>
                    <EcoError />
                    <Text style={{fontSize: 12, fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: 8}}>{changeNameErrorMessage}</Text>
                  </View>
                : null}
              <View style={{ marginTop: 48 }}>
                <Text style={{ ...styles.inputQuestion }}>Last Name *</Text>
              </View>
              <View
                style={{
                  marginTop: 20,
                  ...(!newLastName.length && changeNameError ? styles.errorLine : styles.inputLine),
                }}
              >
                <TextInput
                  placeholder='Last Name'
                  value={newLastName}
                  onChangeText={setNewLastName}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                />
              </View>

              {!newLastName.length && changeNameError ?
                  <View style={{alignItems: 'center', flexDirection: 'row', marginTop: 8}}>
                    <EcoError />
                    <Text style={{fontSize: 12, fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: 8}}>{changeNameErrorMessage}</Text>
                  </View>
                : null}

              <View style={{ justifyContent: 'space-between', flexDirection: 'row', marginTop: getResponsiveHeight(278), marginBottom: getResponsiveHeight(36) }}>
                <TouchableOpacity
                  style={{ ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions }}
                  onPress={() => {
                    setSelectedSetting('');
                    setNewFirstName(firstName);
                    setNewLastName(lastName);
                    setNewProfilePicture(null);
                  }}
                >
                  <Text style={{ ...styles.buttonText }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={newProfilePicture == null && firstName == newFirstName && lastName == newLastName}
                  style={{
                    ...styles.blueButton,
                    alignItems: 'center',
                     ...fullPageButtonDimentions,
                    backgroundColor: newProfilePicture == null && firstName == newFirstName && lastName == newLastName ?  '#3F3F3F' : '#76B1CC',
                  }}
                  onPress={() => handleUpdateUser()}
                >
                  <Text
                    style={{
                      ...styles.buttonText,
                      color: newProfilePicture == null && firstName == newFirstName && lastName == newLastName ? '#727272' : '#F1F1F1',
                    }}
                  >
                    Save
                  </Text>
                </TouchableOpacity>
                {/* <Button title="Cancel" onPress={() => {setSelectedSetting(""); setNewProfilePicture(null)}} />
                            <Button title="Save" onPress={() => handleUpdateUser()} /> */}
              </View>
          </SlideUp>
        );
      case 'switch':
        return (
          <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), ...styles.slideUp }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View style={{ marginTop: 28, flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  style={{ width: 29 }}
                  onPress={() => {
                    setSelectedSetting('');
                    setNewLogo(null);
                  }}
                >
                  <EcoBack />
                </TouchableOpacity>
                <Text style={{ ...styles.header }}>Switch Organization</Text>
              </View>
              {orgs.map((org, idx) => {
                return (
                  <Button
                    title={org.orgName}
                    onPress={() => {
                      setOrgCode(org.orgCode);
                      if (org.logo) setLogo(org.logo);
                    }}
                    key={idx}
                  />
                );
              })}
            </View>
          </View>
        );
      case 'logo':
        return (
          <SlideUp 
            toggler={() => {
              setSelectedSetting('');
              setNewLogo(null)}
            }
            padding={true}
            avoid={false}
          >
              <View
                style={{ marginTop: 32, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    style={{ width: 29 }}
                    onPress={() => {
                      setSelectedSetting('');
                      setNewLogo(null);
                    }}
                  >
                    <EcoBack />
                  </TouchableOpacity>
                  <Text style={{ ...styles.header }}>Organization Logo</Text>
                </View>
                <View>
                  {newLogo ?
                    <TouchableOpacity onPress={() => handleUpdateLogo()}>
                      <Text style={{ ...styles.saveText }}>Save</Text>
                    </TouchableOpacity>
                  : null}
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                <View style={{ width: 29 }}></View>
                <Text style={{ ...styles.subtitle }}>
                  Upload an organization logo to display on your exported documents.
                </Text>
              </View>
              <View
                style={{
                  marginTop: 40,
                  ...styles.dashedBorder,
                  alignItems: 'center',
                  height: 230,
                  justifyContent: 'center'
                }}
              >
                <TouchableOpacity onPress={() => handleLogoSelection()}>
                  {!newLogo && logo && logo.length ?
                    <Image source={{ uri: logo }} style={{ width: 350, height: 220, borderRadius: 10 }} />
                  : null}
                  {newLogo ?
                    <Image source={{ uri: newLogo.uri }} style={{ width: 359, height: 230, borderRadius: 10 }} />
                  : null}
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={{marginBottom: getResponsiveHeight(305)}} onPress={() => handleLogoSelection()}>
                <View style={{ marginTop: 48, alignItems: 'center', ...styles.longBlueButton }}>
                  <Text style={{ ...styles.longButtonText }}>Select Photo</Text>
                </View>
              </TouchableOpacity>
          </SlideUp>
        );
        case 'support':
          return (
          <SlideUp 
            toggler={() => {
              setSelectedSetting('');
              setIssueCategory('');
              setIssueMessage('');
              setIssueSelectedApp('');
              setIssueSubject('');
              setSupportError(false);
              setAppSelectionError(false);
              setCategoryError(false);
              setMessageError(false);
            }}
            padding={true}
            offset={-200}
          >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 32 }}>
                  <View style={{ width: 29 }}>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedSetting('');
                        setIssueCategory('');
                        setIssueMessage('');
                        setIssueSelectedApp('');
                        setIssueSubject('');
                        setSupportError(false);
                        setAppSelectionError(false);
                        setCategoryError(false);
                        setMessageError(false);
                      }}
                    >
                      <EcoBack />
                    </TouchableOpacity>
                  </View>
                  <Text style={{ ...styles.header }}>Support</Text>
                </View>
                <View style={{ marginTop: getResponsiveHeight(40) }}>
                  <Text style={{ ...styles.inputQuestion }}>Subject *</Text>
                </View>
                <View
                  style={{ marginTop: 12, ...styles.supportInputLine, borderColor: supportError ? '#CF6679' : 'rgba(204,204,204,0.5)', backgroundColor: '#2a2a2a',}}
                >
                  <TextInput
                    placeholder='Subject Title'
                    value={issueSubject}
                    onChangeText={setIssueSubject}
                    style={{ ...styles.inputText, fontFamily: 'Poppins-Regular', flex: 1 }}
                    placeholderTextColor={'rgba(204,204,204,0.8)'}
                    placeholderStyle={{ fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14)}}
                  />
                </View>
                <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                  {supportError ?
                    <>
                      <Text style={{ ...styles.errorText, marginLeft: 8 }}>
                        Please enter a subject.
                      </Text>
                    </>
                  : null}
                </View>
                <View style={{ marginTop: getResponsiveHeight(24) }}>
                  <Text style={{ ...styles.inputQuestion }}>Which app did your issue occur in *</Text>
                </View>
                <TouchableOpacity
                  onPress={() => {Keyboard.dismiss(); setShowAppDropdown(true)}}
                  style={{
                    marginTop: 12,
                    ...styles.supportInputLine,
                    backgroundColor: '#2a2a2a',
                    borderColor: appSelectionError ? '#CF6679' : 'rgba(204,204,204,0.5)', 
                  }}
                >
                  <Text style={{fontFamily: 'Poppins-Regular', color: '#CCCCCC', fontSize: getResponsiveHeight(14)}}>{issueSelectedApp.length ? issueSelectedApp : 'App Name'}</Text>
                    <EcoSnapDropDownArrow />
                </TouchableOpacity>
                <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                  {appSelectionError ?
                    <>
                      <Text style={{ ...styles.errorText, marginLeft: 8 }}>Please select an app</Text>
                    </>
                  : null}
                </View>
                {issueSelectedApp.length ? <><View style={{ marginTop: getResponsiveHeight(24) }}>
                  <Text style={{ ...styles.inputQuestion }}>Category *</Text>
                </View>
                <TouchableOpacity
                  onPress={() => {Keyboard.dismiss(); setShowCategoryDropdown(true)}}
                  style={{
                    marginTop: 12,
                    backgroundColor: '#2a2a2a',
                    ...styles.supportInputLine,
                    borderColor: categoryError ? '#CF6679' : 'rgba(204,204,204,0.5)', 
                  }}
                >
                  <Text style={{fontFamily: 'Poppins-Regular', color: '#CCCCCC', fontSize: getResponsiveHeight(14)}}>{issueCategory.length ? getCategoryName() : 'Category Name'}</Text>
                  <EcoSnapDropDownArrow />
                </TouchableOpacity>
                <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                  {categoryError ?
                    <>
                      <EcoWarning />
                      <Text style={{ ...styles.errorText, marginLeft: 8 }}>Please select a category</Text>
                    </>
                  : null}
                </View></> : null}
                <View style={{ marginTop: getResponsiveHeight(24) }}>
                  <Text style={{ ...styles.inputQuestion }}>How can we help you today *</Text>
                </View>
                <View
                  style={{
                    marginTop: 12,
                    ...styles.supportInputLine,
                    borderColor: messageError ? '#CF6679' : 'rgba(204,204,204,0.5)', 
                    backgroundColor: '#2a2a2a',
                    paddingVertical: getResponsiveHeight(15),
                    height: getResponsiveHeight(147),
                  }}
                >
                  <TextInput
                    multiline={true}
                    numberOfLines={10}
                    placeholder='Please describe your issue here'
                    value={issueMessage}
                    onChangeText={setIssueMessage}
                    style={{ ...styles.inputText, fontFamily: 'Poppins-Regular', flex: 1, textAlignVertical: 'top', height: '100%' }}
                    placeholderTextColor={'rgba(204,204,204,0.8)'}
                    placeholderStyle={{ fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14)}}
                  />
                </View>
                <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                  {messageError ?
                    <>
                      <EcoWarning />
                      <Text style={{ ...styles.errorText, marginLeft: 8 }}>Please enter a message</Text>
                    </>
                  : null}
                </View>
              
              <View style={{ marginTop: getResponsiveHeight(30), marginBottom: getResponsiveHeight(36) }}>
                <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                  <TouchableOpacity
                    disabled={!issueSelectedApp.length || !issueSubject.length || !issueMessage.length || !issueCategory.length}
                    style={
                      !issueSelectedApp.length || !issueSubject.length || !issueMessage.length || !issueCategory.length ?
                        { ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions, backgroundColor: '#3f3f3f', width: getResponsiveWidth(358), borderRadius: 7 }
                      : { ...styles.blueButton, alignItems: 'center', ...fullPageButtonDimentions, width: getResponsiveWidth(358), borderRadius: 7 }
                    }
                    onPress={() => {
                      handleSendSupportTicket();
                    }}
                  >
                    <Text
                      style={{
                        ...styles.buttonText,
                        color: !issueSelectedApp.length || !issueSubject.length || !issueMessage.length || !issueCategory.length ? '#727272' : '#F1F1F1',
                      }}
                    >
                      Send
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </SlideUp>
          );
      case 'password':
        return (
          <SlideUp 
            toggler={() => {
              setPassword('');
              setNewPassword('');
              setPasswordMessage('');
              setPasswordError(false);
              setConfirmPassword('');
              setSelectedSetting('');
            }}
            padding={true}
            avoid={false}
          >
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 32 }}>
                <View style={{ width: 29 }}>
                  <TouchableOpacity
                    onPress={() => {
                      setPassword('');
                      setNewPassword('');
                      setPasswordMessage('');
                      setPasswordError(false);
                      setConfirmPassword('');
                      setSelectedSetting('');
                    }}
                  >
                    <EcoBack />
                  </TouchableOpacity>
                </View>
                <Text style={{ ...styles.header }}>Change Password</Text>
              </View>
              <View style={{ marginTop: 52 }}>
                <Text style={{ ...styles.inputQuestion }}>Old Password *</Text>
              </View>
              <View
                style={{ marginTop: 20, ...styles.inputLine, borderBottomColor: passwordError ? '#CF6679' : '#717171' }}
              >
                <TextInput
                  placeholder='Enter old password'
                  secureTextEntry={hideOldPass}
                  value={password}
                  onChangeText={setPassword}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                />
                <TouchableOpacity onPress={() => setHideOldPass((prev) => !prev)}>
                  {hideOldPass ?
                    <EcoEyeClosed />
                  : <EcoEyeOpen />}
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                {passwordError ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8 }}>
                      Your password is incorrect. Please try again.
                    </Text>
                  </>
                : null}
              </View>
              <View style={{ marginTop: 56 }}>
                <Text style={{ ...styles.inputQuestion }}>New Password *</Text>
              </View>
              <View
                style={{
                  marginTop: 20,
                  ...styles.inputLine,
                  borderBottomColor: passwordMessage.length ? '#CF6679' : '#717171',
                }}
              >
                <TextInput
                  placeholder='Enter new password'
                  secureTextEntry={hideNewPass}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                />
                <TouchableOpacity onPress={() => setHideNewPass((prev) => !prev)}>
                  {hideNewPass ?
                    <EcoEyeClosed />
                  : <EcoEyeOpen />}
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                {passwordMessage.length ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8 }}>{passwordMessage}</Text>
                  </>
                : null}
              </View>
              <View style={{ marginTop: 56 }}>
                <Text style={{ ...styles.inputQuestion }}>Confirm New Password *</Text>
              </View>
              <View
                style={{
                  marginTop: 20,
                  ...styles.inputLine,
                  borderBottomColor: passwordMessage.length ? '#CF6679' : '#717171',
                }}
              >
                <TextInput
                  placeholder='Re-enter new password'
                  secureTextEntry={hideConfirmPass}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                />
                <TouchableOpacity onPress={() => setHideConfirmPass((prev) => !prev)}>
                  {hideConfirmPass ?
                    <EcoEyeClosed />
                  : <EcoEyeOpen />}
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                {passwordMessage.length ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8 }}>{passwordMessage}</Text>
                  </>
                : null}
              </View>
            <View  style={{ marginTop: getResponsiveHeight(218), marginBottom: getResponsiveHeight(36) }}>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <TouchableOpacity
                  style={{ ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions }}
                  onPress={() => {
                    setPassword('');
                    setNewPassword('');
                    setPasswordError(false);
                    setConfirmPassword('');
                    setPasswordMessage('');
                    setSelectedSetting('');
                  }}
                >
                  <Text style={{ ...styles.buttonText }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={!password.length && !newPassword.length && !confirmPassword.length}
                  style={
                    !password.length && !newPassword.length && !confirmPassword.length ?
                      { ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions, color: '#727272' }
                    : { ...styles.blueButton, alignItems: 'center', ...fullPageButtonDimentions }
                  }
                  onPress={() => {
                    handleUpdatePassword();
                  }}
                >
                  <Text
                    style={{
                      ...styles.buttonText,
                      color: !password.length && !newPassword.length && !confirmPassword.length ? '#727272' : '#F1F1F1',
                    }}
                  >
                    Save
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </SlideUp>
        );
      case 'disable':
        return (
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 2, alignItems: 'center', justifyContent: 'center' }}
          >
            <View style={{ ...styles.popup, paddingHorizontal: 16, paddingVertical: 24 }}>
              <Text style={{ ...styles.popupHeader }}>Disable Account</Text>
              <Text style={{ marginTop: 20, ...styles.normalText }}>
                Disabling your account will temporarily deactivate your account and gray your name from your existing
                organizations on EcoSphere.{'\n\n'}Your license(s) will also be returned to your organization
                administrator(s).{'\n\n'}You can reactivate your account anytime by logging back in.
              </Text>
              <Text style={{ ...styles.inputQuestion, marginTop: 60 }}>Password *</Text>
              <View
                style={{
                  marginTop: 20,
                  ...styles.inputLine,
                  borderBottomColor: disablePassErrMsgState.length ? '#CF6679' : '#717171',
                }}
              >
                <TextInput
                  placeholder='Enter Password'
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={hideConfirmPass}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                />
                <TouchableOpacity onPress={() => setHideConfirmPass((prev) => !prev)}>
                  {hideConfirmPass ?
                    <EcoEyeClosed />
                  : <EcoEyeOpen />}
                </TouchableOpacity>
              </View>
              {disablePassErrMsgState.length ?
                <View style={{ flexDirection: 'row', marginTop: 8 }}>
                  <EcoWarning />
                  <Text style={{ ...styles.errorText, marginLeft: 8 }}>{disablePassErrMsgState}</Text>
                </View>
              : null}
              <View style={{ marginTop: 52, flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions }}
                  onPress={() => {
                    setSelectedSetting('');
                    setPassword('');
                    setDisablePassErrMsgState('');
                  }}
                >
                  <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={!password.length}
                  style={{
                    borderRadius: 9999,
                    ...popupButtonDimentions,
                    backgroundColor: password.length ? '#CF6679' : '#3f3f3f',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => handleDisableUser()}
                >
                  <Text style={{ ...styles.popupButtonText, color: password.length ? '#F1F1F1' : '#727272' }}>
                    Disable
                  </Text>
                </TouchableOpacity>
                {/* <Button title="Cancel" onPress={() => {setSelectedSetting(""); setPassword("")}} />
                                <Button title="Disable" onPress={() => handleDisableUser()} /> */}
              </View>
            </View>
          </KeyboardAvoidingView>
        );
      case 'delete':
        return (
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 2, alignItems: 'center', justifyContent: 'center' }}
          >
            <View style={{ ...styles.popup, paddingHorizontal: 16, paddingVertical: 24 }}>
              <Text style={{ ...styles.popupHeader, fontFamily: 'Poppins-Bold' }}>DELETE ACCOUNT?</Text>
              <View style={{ ...styles.redPopup, marginTop: 20 }}>
                <Text style={{ ...styles.normalText, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>
                  Are you sure you want to delete your account?{'\n\n'}This action is irreversible and will permanently
                  remove your account.{'\n\n'}Once deleted, you will no longer be able to access your account or its
                  contents.
                </Text>
              </View>
              <Text style={{ ...styles.inputQuestion, marginTop: 60 }}>Password *</Text>
              {/* <TextInput
                                placeholder="Enter Password" 
                                secureTextEntry={hideConfirmPass}
                            />
                            <Button
                                title={hideConfirmPass ? "show pass" : "hide pass"}
                                onPress={() => setHideConfirmPass(prev => !prev)}
                            /> */}
              <View style={{ marginTop: 20, ...styles.inputLine }}>
                <TextInput
                  placeholder='Enter Password'
                  secureTextEntry={hideConfirmPass}
                  style={{ ...styles.inputText, flex: 1 }}
                  placeholderTextColor={styles.placeInputText.color}
                  placeholderStyle={{ ...styles.placeInputText.fontFamily }}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setHideConfirmPass((prev) => !prev)}>
                  {hideConfirmPass ?
                    <EcoEyeClosed />
                  : <EcoEyeOpen />}
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16 }}>
                {deleteError ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8 }}>{deleteErrorMessage}</Text>
                  </>
                : null}
              </View>
              {/* <Button title="Cancel" onPress={() => {setSelectedSetting(""); setPassword("")}} />
                            <Button title="Delete" onPress={() => handleDeleteUser()} /> */}
              <View style={{ marginTop: 52, flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions }}
                  onPress={() => {
                    setSelectedSetting('');
                    setPassword('');
                  }}
                >
                  <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={!password.length}
                  style={{
                    ...styles.popupButton,
                    ...popupButtonDimentions,
                    backgroundColor: password.length ? '#CF6679' : '#3f3f3f',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => handleDeleteUser()}
                >
                  <Text style={{ ...styles.popupButtonText, color: password.length ? '#F1F1F1' : '#727272' }}>
                    Delete Account
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        );

        case 'sphereGuide':
          return (
              <SlideUp toggler={() => setSelectedSetting('')} padding={true}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(56), marginBottom: 26 }}>
                  <View style={{ width: 29 }}>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedSetting('');
                      }}
                    >
                      <EcoBack />
                    </TouchableOpacity>
                  </View>
                  <Text style={{ ...styles.header }}>ecoSphere Guide</Text>
                </View>
                <ScrollView style={{height: getResponsiveHeight(700)}}>
                  <Pressable>
                      <Text style={{ ...styles.guideText, marginTop: 40, marginBottom: 12 }}>
                        Welcome to ecoSphere, a project management tool for your organization! Let{'’'}s do a rundown of its features:{'\n'}
                      </Text>
                      <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>
                      
                      <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Starting Note: Navigation Bar Feature</Text>

                      <Text style={{ ...styles.guideText, marginTop: 28}}>

                        Present on every main page on ecoSphere is a navigation bar, allowing you to navigate freely through the app. The navigation bar offers 4 main pages to explore:{'\n\n'}
                        <Text style={{paddingLeft: 40}}>{'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Projects</Text>: Contains projects within your organization.{'\n'}</Text>
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Organization</Text>: Information regarding your organization and licensing information.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Data</Text>: An upcoming feature on ecoSphere; currently a work in progress.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Profile</Text>: Your account{'’'}s profile with designated user settings and app information.{'\n'}{'\n\n'} 

                        Alongside the 4 main pages to navigate to, the navigation bar has a blue plus (“+”) button that expands, revealing 3 creation options:{'\n\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>New Asset</Text>: Assets are contents from an Eco app that holds app-specific data in it. Present within projects. App-specific.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>New Folder</Text>: Folders hold projects within them{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>New Project</Text>: *Projects are what contain all the contents of your endeavors within it, organized by app. Contains assets.{'\n\n\n'}
                        
                        A <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>refresh</Text> feature is also present throughout the app, allowing you to refresh the page at any time to update any incoming changes. Simply pull down on a page until a loading circle appears to initate a refresh.{'\n\n'}
                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Projects Tab</Text>

                        <Text style={{ ...styles.guideText, marginTop: 28}}>
                        The Projects tab is your project management tool, holding all of your work. There are many layers to this tab, so let's go through them one by one.{'\n\n'} 

                        Starting off, the main projects page is dedicated to holding all of your projects. The features are as follows:{'\n\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Search</Text>: Selecting the magnifying glass at the top right allows you to search for projects.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Grid/Row View</Text>: Selecting on the grid/row icon at the top right allows you to change the view on how projects are displayed.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Filter</Text>: A filter bar is present, allowing you to filter through various options to locate your project easier.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Project component</Text>: A project holds all the contents of your work for every Eco app. From an initial glance, a project will display the name of your project, client name, and project number on it. A “…” pressable icon is also present, where clicking it expands to reveal 4 additional options:{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Manage Access</Text>: Owners and admins are able to manage project access rights for members of their organization. This includes the ability to merge/copy, create, and edit assets.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Favorite</Text>: Favorite any project to reference back to them at any time. Has its own designated filter option on the Projects page.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Rename</Text>: Rename your project.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Move</Text>: Move your project to an existing folder.{'\n'} 
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Delete</Text>: Permanently delete your project. This action is irreversible.{'\n\n'} 

                        </Text>

                        <Text style={{...styles.guideSubHeader, textDecorationLine: 'underline'}}>App Page</Text>
                        <Text style={{ ...styles.guideText, marginTop: 8}}>
                        Moving forward, clicking on a project will take you to an App page. Since each project holds all the content from every Eco app, that information is then separated/organized into its respective Eco app. Due to this, you{'’'}ll first be prompted to select the Eco app you want to access content (assets) from.{'\n\n\n'} 

                        <Text style={{...styles.guideSubHeader, textDecorationLine: 'underline'}}>Asset Page</Text>
                        </Text>

                        <Text style={{ ...styles.guideText, marginTop: 8}}>
                        After selecting an Eco app, you{'’'}ll then be able to see the Assets page. So what are “assets”? Within ecoSphere, assets are contents from an Eco app that holds app-specific data in it. For example, ecoSnap, EcoAnalytics{'’'} photo-taking app, will have photo stations as its asset component which will then contain photos as part of said component.{'\n\n'} 

                        Selecting an asset will allow access to that content and send you into the respective Eco app previously selected.{'\n\n'}

                        Aside from its main purpose, the Assets page is also equipped with a search feature and grid/row view toggle at the top right much like the main Projects page. Their functionality remains the same.{'\n\n'}

                        To create a new asset for your project, simply press on the blue “New Asset” button present near the top of the screen or interact with the blue plus icon on the navigation bar below to do so.{'\n\n'}

                        Depending on access rights, users will be able to edit, request copies, request merges, delete, and favorite assets. For clarification purposes, sending in a copy request will allow you to request your asset be copied into another project while a merge request allows you to merge an asset into another asset.{'\n\n\n'}
                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Organization Tab</Text>
                        
                        <Text style={{ ...styles.guideText, marginTop: 28}}>
                        The Organization tab is designated for managing your organizations and licenses for each Eco app. At the top of the Organization page is the option to switch between organizations you{'’'}re a part of by interacting with the dropdown menu under the “Organization” text header.{'\n\n'}

                        Organization roles do exist and determine privileges and access rights within the organization. The 3 roles include:{'\n\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Owner</Text>: The highest tier in the organization. This role has access to everything the Organization page has to offer.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Admin</Text>: Mid tier in the organization. The Admin will typically act as a stand-in for the owner and share similar privileges to the owner.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Member</Text>: The lowest organization tier. Privileges include viewing available licenses, viewing organization members list, and leaving organization.{'\n\n\n'}

                        In general (and regardless of role), users will be presented with the ability to create a new organization (denoted by a blue plus icon) and a “…” icon that expands, revealing options based on your role. Both icons are located on the top right of the Organization page.{'\n\n'}

                        *Please note that the “…” icon is only present within organizations that are not your personal one.{'\n\n\n'}

                        Expanding the “…” will reveal 3 possible options:{'\n\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Invite</Text>: This allows you to invite others to your organization by entering their email. (Feature available to: Owners, Admins){'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Members list</Text>: View who{'’'}s in your organization. (Feature available to: Owners, Admins, Members)
                        *Owners and Admins: Additional power to kick members from organization on this page.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Leave organization</Text>: Leave your organization.{'\n\n'}
                        </Text>
                        
                        <Text style={{...styles.guideSubHeader, textDecorationLine: 'underline'}}>Managing Licenses</Text>
                        
                        <Text style={{ ...styles.guideText, marginTop: 8}}>
                        For owners and admins, pressing on an Eco app on the organizations page will allow you to manage the distribution of licenses to organization members.{'\n\n'}

                        You{'’'}ll be able to view the total quantity of licenses owned per Eco app and how many are currently assigned at the top. To assign licenses to members, simply click on their name. A confirmed assignment will appear as a blue checkmark next to a member's name.{'\n\n'}

                        Pressing the blue “Manage” button on the top right of the same screen will allow you to remove a number of licenses to prevent getting charged for said amount of licenses during the nexty we payment period. Simply choose the quantity you wish to remove during the next payment period and confirm.{'\n\n'}

                        *For regular members, this component is not interactable. Instead, regular members can only see what licenses are assigned to them (denoted by an active Eco app look) and the timeline for their license period.{'\n\n'}
                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Alerts Tab</Text>

                        <Text style={{ ...styles.guideText, marginTop: 28}}>

                        The Alerts tab is dedicated to holding all notification/alert related material. To start off, we{'’'}ve included the “Requests” section within the Alerts tab, with future section expansions in place.{'\n\n'}

                        For owners and admins, the Requests section is dedicated to copy and merge requests made by members within an organization. Requests are made by members to have their personal assets integrated into their organization{'’'}s projects. A copy request means a user is requesting to integrate a copy of their asset into their organization{'’'}s selected project. This copied asset acts as a brand new copy of the original within the selected project, and future changes to the integrated asset will leave the original copy unaffected.{'\n\n'}

                        A merge request means a member is asking to merge the contents of their personal asset into the asset of an organization{'’'}s project, much like a fusion of the two.{'\n\n'}

                        Owners and administrators are able to approve and deny such requests by expanding each request tab and selecting the appropriate option.{'\n\n'}

                        Members are able to send in requests by selecting the asset they wish to send a request to and selecting the appropriate option. Their Request section will appear to display the status of their requests instead.{'\n\n'}
                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Profile Tab</Text>
                        
                        <Text style={{ ...styles.guideText, marginTop: 28}}>
                        The Profile tab contains the details of a personal profile as well as important app-related information. The features are as follows:{'\n\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Edit Profile</Text>: Interacting with the blue pencil icon on the Profile page will allow you to edit your profile. This includes changing your account{'’'}s profile picture, first name, and last name.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Switch organization</Text>: Switch between organizations you{'’'}re a part of.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Organization Logo</Text>: Upload your organization{'’'}s logo which will appear on export documents on ecoSnap.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Change password</Text>: Update your account{'’'}s password.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Disable account</Text>: Disabling your account will temporarily pause your activities within your organization and return your existing licenses to your organization{'’'}s owner/administrator. You can reactivate your account at any time by logging back in. Requires password confirmation.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Delete account</Text>: Deleting your account is a permanent action. You will no longer be able to access your account or its contents. This action is irreversible. Requires password confirmation.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Support/Help Desk</Text>: The Support/Help Desk allows you to send in a form/requests to our team to assist in any issues you{'’'}re encountering or simply wish to report.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Privacy Policy</Text>: EcoAnalytics{'’'} privacy policy.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Terms of Service</Text>: EcoAnalytics{'’'} Terms of Service.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Log out</Text>: Log out of your ecoSphere account.{'\n'}

                      </Text>
                  </Pressable>
                </ScrollView>
              </SlideUp>
          );

        case 'snapGuide':
          return (
            <SlideUp toggler={() => setSelectedSetting('')} padding={true}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(56), marginBottom: 26}}>
                        <View style={{ width: 29 }}>
                          <TouchableOpacity
                            onPress={() => {
                              setSelectedSetting('');
                            }}
                          >
                            <EcoBack />
                          </TouchableOpacity>
                        </View>
                        <Text style={{ ...styles.header }}>ecoSnap Guide</Text>
                      </View>
                <ScrollView style={{height: getResponsiveHeight(700)}}>
                  <Pressable>
                      <Text style={{ ...styles.guideText, marginTop: 40, marginBottom: 12 }}>
                        Welcome to EcoSnap™! Now that you{'’'}ve accessed your photo station, let's take you through the ropes of the app.{'\n\n'} 

                        *Please note that you{'’'}re able to return to EcoSphere™ at any time by clicking the exit door icon on the top left of the screen.{'\n\n'}
                      </Text>

                      <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Upload Tab</Text>

                        <Text style={{ ...styles.guideText, marginTop: 28}}>

                        You{'’'}re able to upload your own photo set 3 ways: Camera, Auto, and Manual. You can access this feature from the app{'’'}s opening screen (when you open a new photo station asset through EcoSphere™) OR the Upload tab itself upon selecting the appropriate photo station within EcoSnap™:{'\n\n'} 

                        <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Camera</Text>: Camera uploading allows you to take a brand new photo set from your mobile device by following a prompt.{'\n'}
                        {'\u2022'} To begin camera uploading, select or switch to the “Camera” tab/option.{'\n'}
                        {'\u2022'} Remember to turn your camera sideways, a prompt should appear at the top of your screen directing you on which direction to face and take a picture of. Repeat this step for all 8 cardinal directions!{'\n'}
                        {'\u2022'} Once all 8 cardinal directions have been snapped, press the “Upload” button to complete the process.{'\n\n'}
                        <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Auto</Text>: Auto uploading allows you to select 8 pre taken images (from one photo set) from your mobile device{'’'}s photo album and upload them. EcoSnap™ will sort out the directions from the 8 images selected as well as the date from when they were taken in the process of uploading them and label them appropriately.{'\n'}
                        {'\u2022'} To begin auto uploading, select or switch to the “Auto” tab.{'\n'}
                        {'\u2022'} Your phone{'’'}s photo gallery will open, prompting you to select the 8 images you wish to upload.{'\n'}
                        {'\u2022'} Once loaded, your directions and dates for the selected photos will be sorted for you.{'\n'}
                        {'\u2022'} Press “Upload” to complete the upload process. Give it some time to process and load up. The process will then be completed.{'\n\n'}
                        <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Manual</Text>: Manual upload grants you control over assigning images to the directions and date you desire.{'\n'}
                        {'\u2022'} To begin manual uploading, select or switch to the “Manual” tab.{'\n'}
                        {'\u2022'} Locate a direction you wish to upload to, and select an image to match said direction. Repeat this process for all 8 cardinal directions.{'\n'}
                        {'\u2022'} Select a date for when the photo set was taken.{'\n'}
                        {'\u2022'} Press “Upload” to complete the upload process. Give it some time to process and load up. The process will then be completed.{'\n\n'}

                        The Upload tab also allows you to create a new photo station by pressing the blue “New Photo Station” button.{'\n\n'}

                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Gallery Tab</Text>

                        <Text style={{ ...styles.guideText, marginTop: 28}}>
                        The Gallery tab serves as a way for you to view all the photos you{'’'}ve taken and uploaded to EcoSnap™. The Gallery is split into 2 main features: Gallery and Edit.{'\n\n'}
                        </Text>

                        <Text style={{...styles.guideSubHeader, textDecorationLine: 'underline'}}>Gallery</Text>

                        <Text style={{ ...styles.guideText, marginTop: 8}}>

                        The gallery itself has 2 sections to it, these are intended to display two images side by side for comparison purposes. The available features for this screen are as follows:{'\n\n'}

                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Change Photo Station</Text>: Change the photo station you{'’'}re viewing by selecting the photo station dropdown filter.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Change cardinal directions</Text>: Change the direction of your images by selecting the direction dropdown filter.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Change date</Text>: Change the date of your images by selecting the date dropdown filter.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Edit</Text>: Select the blue “Edit” button to enter edit mode.{'\n\n'}
                        </Text>

                        <Text style={{...styles.guideSubHeader, textDecorationLine: 'underline'}}>Edit Mode</Text>

                        <Text style={{ ...styles.guideText, marginTop: 8}}>
                        Edit mode allows you to update the information of your images. The available features are as follows:{'\n\n'}

                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Photo station name change</Text>: Change the name of your photo station by selecting its name at the top (next to the blue pencil).{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Change cardinal directions</Text>: Change the direction of your images by selecting the direction dropdown filter.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Change date</Text>: Change the date of your images by selecting the date dropdown filter.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Replace/Update image</Text>: Update your image by selecting the blue “Replace” button and locating your new image in your phone{'’'}s photo album.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Caption</Text>: Add or change a caption for an image.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Cancel/Save</Text>: Cancel or save your progress made to your images.{'\n\n'}
                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Map Tab</Text>

                        <Text style={{ ...styles.guideText, marginTop: 28}}>
                        The Map tab acts as a visual guide for you to locate all your photo stations within your project. Each pin represents a photo station. Let me explain the features:{'\n\n'}

                        <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Red pins</Text> are photo stations that have a designated location attached to them. Locations are shown in coordinate form:{'\n\n'} 
                        {'\u2022'} Pressing on a red pin allows you to relocate it by dragging and dropping the pin.{'\n'} 
                        {'\u2022'} You can also find a general location to bring your pin to by utilizing the search bar.{'\n'} 
                        {'\u2022'} Undo: Undo your actions by pressing the rounded back arrow on the bottom right.{'\n'} 
                        {'\u2022'} Center: Center yourself to your pin by pressing the pointed arrow button on the bottom right.{'\n\n'} 
                        <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Gray pins</Text> are photo stations that have an unspecified location and have yet to be placed. Locations are shown in coordinate form:{'\n\n'} 
                        {'\u2022'} Gray pins are pins without a set location. Initially, all gray pins will be stacked on top of one another, with the amount of pins being denoted by a number at the top of the pin.{'\n'} 
                        {'\u2022'} Pressing on a gray pin will trigger a popup, allowing you to select a specific pin you want to relocate via dragging and dropping the pin.{'\n'} 
                        {'\u2022'} You can also find a general location to bring your pin to by utilizing the search bar.{'\n'} 
                        {'\u2022'} Undo: Undo your actions by pressing the circular back arrow on the bottom right.{'\n'} 
                        {'\u2022'} Center: Center yourself to your pin by pressing the pointed arrow button on the bottom right.{'\n\n'} 
                        </Text>

                        <View style={{borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)'}}></View>

                        <Text style={{...styles.guideHeader, textAlign: 'center', marginTop: 36, textDecorationLine: 'underline'}}>Export Tab</Text>

                        <Text style={{ ...styles.guideText, marginTop: 28, marginBottom: 20}}>
                        The Export tab is dedicated to allow for the export of imported images on a pre-designed template to best display necessary information. This tab is intended for those who wish to export their work and share when the team. The available features are as follows:{'\n\n'} 

                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Image selection</Text>: Each imported photo contains info on their cardinal direction, photo station, and date. Selecting an image you wish to export will highlight it blue.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Filter</Text>: Filter through all photo sets to find the ones you need. The filter offers 3 filtering options: Date, Cardinal Direction, and Photo Station.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Select All</Text>: Select all imported images in one go (regardless of whether filters are applied).{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Preview:</Text> Preview how your selected images will display on a document by selecting the eye icon on the top right. You can also export your document on this screen.{'\n'}
                        {'\u2022'} <Text style={{fontFamily: 'Poppins-Medium', color: '#ededed'}}>Export</Text>: Finalize and export your images for sharing via the export icon on the top right. The amount of images selected will be displayed alongside the icon. Selecting the icon will trigger a popup, allowing you to review the images you{'’'}ve selected for export and remove any prior to finalizing. 

                      </Text>
                  </Pressable>
                </ScrollView>
              </SlideUp>
          );

      case 'tos':
        return (
          <SlideUp toggler={() => setSelectedSetting('')} padding={true}>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(56), marginBottom: 26 }}>
                      <View style={{ width: 29 }}>
                        <TouchableOpacity
                          onPress={() => {
                            setSelectedSetting('');
                          }}
                        >
                          <EcoBack />
                        </TouchableOpacity>
                      </View>
                      <Text style={{ ...styles.header }}>Terms of Service</Text>
                    </View>
              <ScrollView style={{height: getResponsiveHeight(700)}}>
                <Pressable>
                    <Text style={{ ...styles.guideText, marginTop: 40 }}>
                      This Master Services Agreement (this “Agreement”) applies to your use of the Services. If you have
                      an active, duly executed contract that covers the Services defined below (“Existing Contract”) and
                      disclaims the applicability of this Agreement, the Existing Contract will govern your use of the
                      Services. UNDER THIS AGREEMENT, YOU AND ECOANALYTICS WAIVE ANY RIGHT TO JURY TRIAL OR TO
                      PARTICIPATE IN A CLASS-ACTION LAWSUIT. You represent that you are authorized to act on behalf of
                      the owner of the account you are registering or using (such owner, “Customer” or “you”) and to
                      bind them to this Agreement. By registering for an account, executing an Order Form, otherwise
                      indicating your agreement to this Agreement and/or using the Services, Customer is entering into
                      this binding Agreement with EcoAnalyticsCorp (“EcoAnalytics” or “we”). We may modify this
                      Agreement to, for example, reflect changes to the law or changes to our Services. Such
                      modifications will take effect on the stated update date unless you have a then-active Order Form
                      disclaiming the applicability of updates, in which case such changes will take effect for any
                      extensions or renewal terms. We will post notice of modifications to this Agreement on this page.
                      Any use of the Services after the effective date of any change to this Agreement shall be deemed
                      to be continued accepted of the revised terms of this Agreement including, without limitation,
                      such amendments and modifications. If you do not agree to the modified Agreement, you should
                      discontinue your use of the Services. Certain Definitions. Available Services. “Services” means
                      the Free Trial Services and Purchased Services. The Services include EcoAnalytics’s cloud-based
                      software platform, EcoAnalytics’s mobile application(s) (“EcoAnalytics Apps”), Implementation
                      Services as described below, and the EcoAnalytics Academy to the extent set forth in an Order Form
                      or Online Purchase Portal. “Free Trial Services” means Services that EcoAnalytics makes available
                      to Customer free of charge. “Purchased Services” means Services that Customer purchases from
                      EcoAnalytics under an Order Form or Online Purchase Portal. Other Definitions. “Affiliate” means
                      any entity that directly or indirectly controls, is controlled by, or is under common control with
                      the subject entity. “Control,” for purposes of this definition, means direct or indirect ownership
                      or control of more than 50% of the voting interests of the subject entity. “Customer Content”
                      means the electronic data, information and other content that Customer uploads to, integrates with
                      or makes available through the Services or otherwise to EcoAnalytics, and any content that
                      Customer collects or generates in its use of the Services, including messages, reviews, video,
                      maps, models, folders, data, text, photographs, images, and data gathered by a Robot or User
                      device. “EcoAnalytics Content” means any data, information and other content that is made
                      available via the Services to Customer, excluding Third Party Services and Customer Content.
                      “Non-EcoAnalytics Apps” means software applications that are not EcoAnalytics branded, including
                      apps in the EcoAnalytics app marketplace. “Online Purchase Portal“ means the EcoAnalytics online
                      portal used to acquire the Services. “Order Form” means an order form signed by both parties.
                      “Robot” means an unmanned aerial vehicle (UAV), drone or other robot that Customer or its Users
                      use in connection with the Services. “Third Party Content” means information obtained by
                      EcoAnalytics from publicly available sources, from its third party content providers, or from
                      third party software providers, and made available to Customer through the Services, including
                      linked information. “Third Party Services” means Non-EcoAnalytics Apps and Third Party Content.
                      “User” means a unique individual end user accessing or using the Services under Customer’s
                      account, also referred to as a “subscriber”. Licenses to Customer. During the subscription term
                      shown in an Order Form or Online Purchase Portal and subject to the terms of this Agreement and
                      such Order Form or Online Purchase Portal, or for the duration of the Free Trial, as applicable,
                      EcoAnalytics grants Customer a limited, revocable, non-exclusive, non-sublicensable and
                      non-transferable right to access and use the Services and to download and use the EcoAnalytics
                      Apps on devices that you own or control, all of the foregoing only for Customer’s own internal
                      business purposes. Restrictions. In addition to the restrictions described in Section 6(3) below,
                      you shall not (and shall not allow any third party or licensee to): (a) modify, copy or create
                      derivative works of the EcoAnalytics App; (b) disassemble, reverse engineer, or decompile or
                      otherwise attempt to extract or derive any aspect or component of the EcoAnalytics App; (c) access
                      the EcoAnalytics App in order to copy any ideas, features, functions or graphics of the
                      EcoAnalytics App; (d) interfere with or disrupt the integrity or performance of the EcoAnalytics
                      App or the data contained therein or otherwise damage, destroy, disrupt, disable, impair,
                      interfere with, or otherwise impeded or harm in any manner the EcoAnalytics App; (e) attempt to
                      gain unauthorized access to the EcoAnalytics App; (g) input, upload, transmit or otherwise provide
                      to or through the EcoAnalytics App, any sensitive information, any information that is subject to
                      a duty of care imposed by, or otherwise regulated by, law, statute, or regulation or any
                      information, data or materials that are unlawful or injurious, or that contain, transmit or
                      activate any harmful code; (f) provide, license, sublicense, sell, resell, rent, lease, transfer,
                      assign, distribute, display, publish, or otherwise commercially exploit or make available to any
                      third party the EcoAnalytics App or use for time sharing or service bureau purposes (i.e.,
                      distributing or making the EcoAnalytics App available over a network where it could be used by
                      multiple devices at the same time), or otherwise transfer or distribute the EcoAnalytics App or
                      any part thereof or use it for the benefit of a third party; (g) access or use the EcoAnalytics
                      App in violation of applicable laws, rules or regulations; (h) copy the EcoAnalytics App or
                      attempt to derive its source code (except as and only to the extent that any foregoing restriction
                      is prohibited by applicable law); or (i) possess or use the EcoAnalytics App, or allow the
                      transfer, transmission, export, or re-export of the EcoAnalytics App or a portion thereof in
                      violation of any export control laws or regulations administered by the U.S. Commerce Department,
                      U.S. Treasury Department’s Office of Foreign Assets Control, or any other government agency.
                      Furthermore, you must comply with, and may not work around, any technical limitations in the
                      EcoAnalytics App that only allow you to use it in certain ways. You may not transfer or
                      redistribute the EcoAnalytics App and, if you sell your device to a third party, you must remove
                      the EcoAnalytics App first. EcoAnalytics Obligations Provision of Services and Support.
                      EcoAnalytics will make the Services available to Customer pursuant to this Agreement and the
                      applicable Order Forms or Online Purchase Portal requirements. EcoAnalytics will provide
                      applicable EcoAnalytics standard support for the Purchased Services to Customer at no additional
                      charge, and/or upgraded support if purchased. EcoAnalytics will use commercially reasonable
                      efforts to make the online Purchased Services available 24 hours a day, 7 days a week, except for:
                      (i) planned downtime (of which EcoAnalytics will usually, but is not obligated to, give advance
                      electronic notice), and (ii) emergency maintenance and any unavailability caused by circumstances
                      beyond EcoAnalytics’s reasonable control, including, for example, an act of God, act of
                      government, flood, fire, earthquake, civil unrest, act of terror, pandemic, strike or other labor
                      problem (other than one involving EcoAnalytics’s employees), Internet service provider failure or
                      delay, Third Party Services or other Customer hardware or systems, or denial of service attack.
                      EcoAnalytics may use third party service providers to provide Services on its behalf. Data Privacy
                      and Security EcoAnalytics will maintain appropriate administrative, physical, and technical
                      safeguards for protection of the security, confidentiality and integrity of Customer Content. If
                      EcoAnalytics obtains or Customer shares Personal Data from the European Economic Area (EEA), the
                      United Kingdom or Switzerland to be processed by EcoAnalytics, then by executing an Order Form,
                      signing up on the Online Purchase Portal or otherwise signing up for the Services, Customer is
                      deemed to enter into the EcoAnalytics Data Processing Agreement at
                      https://EcoAnalytics.com/legal/data-processing-agreement (“DPA”) with EcoAnalytics, and
                      EcoAnalytics will treat such data in accordance with the DPA. Upon request by Customer made within
                      30 days after the effective date of termination or expiration of this Agreement, EcoAnalytics will
                      make Customer Content available to Customer for export or download. After such 30-day period,
                      EcoAnalytics will have no obligation to maintain or provide any Customer Content, and may
                      thereafter remove or delete all Customer Content in its possession or control. If you want
                      EcoAnalytics to delete your account, please send an email to privacy@EcoAnalytics.com. You must
                      provide EcoAnalytics with reasonable identity verification details prior to us processing any
                      deletion requests. EcoAnalytics is not liable in connection with any deletion requests or if your
                      identity cannot be sufficiently verified in EcoAnalytics’s sole discretion. Free Trial Services.
                      EcoAnalytics may suspend or discontinue Free Trial Services at any time for any reason or no
                      reason. Any additional terms and conditions appearing on Free Trial Services registration web
                      pages are incorporated into this Agreement by reference. ALL CUSTOMER CONTENT AND CUSTOMIZATIONS
                      ASSOCIATED WITH FREE TRIAL SERVICES WILL BE PERMANENTLY LOST UNLESS CUSTOMER PURCHASES A
                      SUBSCRIPTION TO THE SAME SERVICES, PURCHASES APPLICABLE UPGRADED SERVICES, OR EXPORTS SUCH
                      CUSTOMER CONTENT BEFORE THE END OF THE FREE TRIAL SERVICES PERIOD. NOTWITHSTANDING THE
                      “REPRESENTATIONS, WARRANTIES, EXCLUSIVE REMEDIES AND DISCLAIMERS” SECTION AND “INDEMNIFICATION BY
                      ECOANALYTICS” SECTION BELOW, (A) ALL FREE TRIAL SERVICES ARE PROVIDED “AS-IS” WITHOUT ANY
                      WARRANTY; AND (B) ECOANALYTICS AND ITS AFFILIATES WILL HAVE NO INDEMNIFICATION OBLIGATIONS NOR
                      LIABILITY OF ANY TYPE WITH RESPECT TO THE FREE TRIAL SERVICES UNLESS SUCH EXCLUSION OF LIABILITY
                      IS NOT ENFORCEABLE UNDER APPLICABLE LAW, IN WHICH CASE ECOANALYTICS’S TOTAL CUMULATIVE LIABILITY
                      WITH RESPECT TO SUCH SERVICES SHALL NOT EXCEED USD $1,000.00. NOTWITHSTANDING ANYTHING TO THE
                      CONTRARY IN THE “LIMITATION OF LIABILITY” SECTION BELOW, CUSTOMER SHALL BE FULLY RESPONSIBLE FOR
                      ANY DAMAGES ARISING OUT OF CUSTOMER’S USE OF FREE TRIAL SERVICES. Customer Usage and Customer
                      Content. Subscription. Unless otherwise provided in an Order Form, (a) Purchased Services and
                      access to all content are purchased as subscriptions for the term stated in the Order Form or
                      Online Purchase Portal, (b) subscriptions for additional Purchased Services may be added during a
                      subscription term, prorated for the portion of that subscription term remaining at the time the
                      subscriptions are added, and (c) any added subscriptions will terminate on the same date as the
                      underlying subscriptions. Purchases are not contingent on the delivery of any future functionality
                      or features. Customer’s Affiliates that have executed Order Forms or signed up via Online Purchase
                      Portal with EcoAnalytics may use the Services for so long as they remain Affiliates. The term
                      “Customer” includes any such Affiliates. Fair Use Policy. This section describes EcoAnalytics’s
                      fair use policy (the “Fair Use Policy”) with respect to the Services. The Fair Use Policy has been
                      created to prevent improper use of the Services so we can offer all our customers an excellent
                      user experience. Each EcoAnalytics license is to be used in accordance with the “Use Limitations”
                      section below, and Customer will ensure that its Users are in compliance. We evaluate the scope of
                      fair use by taking into account your license against the typical usage across the universe of
                      accounts. When we detect out of the ordinary levels of usage in your EcoAnalytics account, we’ll
                      contact you to discuss the situation and potential alternatives. If usage does not come into
                      compliance with our policy, we reserve the right to limit your account, suspend or terminate your
                      license and access to the system, or charge Customer for additional amounts. Use Limitations
                      Customer shall ensure that each User is individually registered and that Users do not share their
                      access credentials with others. In particular (i) Customer will assign a single User for each
                      subscriber seat (multiple Users may not access the Services as the same subscriber); provided that
                      Customers may reassign a subscriber seat to a new User in good faith for a bona fide business
                      purpose (i.e., not as a means to avoid purchasing additional subscriber seats), (ii) the total
                      number of Users may not exceed the number of subscribers (or “subscriber seats”) specified in any
                      Order Form or Online Purchase Portal, (iii) each User is permitted a reasonable amounts of data
                      creation for a single person, (iv) logins may not be shared with any other individual, and (v) use
                      of alias emails is not permitted. If the Order Form or Online Purchase Portal specifies the
                      project, enterprise project, site or location (“Site”) on which the Services are to be used,
                      Customer must use the Services on such Sites and may not use the Services on any other Sites.
                      Notwithstanding the foregoing, machine user accounts that act on behalf of multiple individual
                      Users may be created with prior written consent from EcoAnalytics for the sole purpose of
                      Customers controlling the use of EcoAnalytics’s API. If the EcoAnalytics API is used, additional
                      terms specified in the API online portal apply. Customer Responsibilities. Customer (a) is
                      responsible for all activity occurring in its account and under the access credentials issued to
                      Users and its Affiliates, (b) is responsible for the accuracy, quality and legality of Customer
                      Content, the means by which Customer acquired Customer Content, Customer’s use of Customer Content
                      with the Services, and the interoperation and functioning of any Third Party Services, (c) will
                      use commercially reasonable efforts to prevent unauthorized access to or use of Services, and
                      notify EcoAnalytics promptly of any such unauthorized access or use, (d) will use Services only in
                      accordance with applicable laws and regulations, and (e) will comply with terms of service of any
                      Third Party Service and with the terms and conditions applicable to any Robot or other hardware
                      used in connection with the Services as specified by the manufacturer or distributor of such Robot
                      or other hardware. Usage Restrictions. Customer will not (a) make any Service available to third
                      parties or use any Service for the benefit of anyone other than Customer, unless expressly stated
                      otherwise in an Order Form(s), (b) sell, resell, license, sublicense, distribute, make available,
                      rent or lease any Service, or include any Service in a service bureau or outsourcing offering, (c)
                      use a Service or Third Party Service to store or transmit illegal, infringing, libelous, or
                      otherwise unlawful or tortious material, or material that violates third party rights, including
                      privacy rights, or intentionally use the Service to collect images of people or personal
                      information (as defined by applicable law and regulation), (d) use a Service or Third Party
                      Service to store or transmit malicious code or other code, files, scripts, agents or programs
                      intended to do harm, including, but not limited to, for example, viruses, worms, time bombs and
                      Trojan horses, (e) interfere with or disrupt the integrity or performance of any Services or Third
                      Party Service, (f) attempt to gain unauthorized access to any Services or its related systems or
                      networks, (g) permit direct or indirect access to or use of any Services in a way that circumvents
                      subscriber or site or location limits, or use any Services to access or use any of EcoAnalytics
                      intellectual property except as permitted under this Agreement or Order Form(s), (h) modify, copy,
                      or create derivative works based on a Service or any part, feature, function or user interface
                      thereof, (i) publicly display the output of the Services in a manner that misleads others that
                      such output was generated by Customer’s services and not that of EcoAnalytics for the purpose of
                      promoting Customer’s services, (j) frame or mirror any part of any Service, other than framing on
                      Customer's own intranets or otherwise for its own internal business purposes, (k) except to the
                      extent permitted by applicable law, disassemble, reverse engineer, or decompile a Service or
                      access it to (1) build a competitive product or service, (2) build a product or service using
                      similar ideas, features, functions or graphics of the Service, (3) copy any ideas, features,
                      functions or graphics of the Service, or (4) determine whether the Services are within the scope
                      of any patent, (l) use the Services for or in connection with any military purpose or harm or
                      intimidation of any person or animal, including (1) direct or indirect use by armed forces,
                      paramilitary force, police force or militia, (2) incorporate into weapons, or use in the
                      production, maintenance or testing of weapons or operations or activities of a military or police
                      nature, or (3) use as parts or components of military items, and (m) use or intend to use the
                      Services for any harmful, illegal or hazardous purpose. Removal of Third Party Services and
                      Customer Content. If Customer receives notice that any Third Party Service or Customer Content
                      must be removed, modified and/or disabled to avoid violating applicable law, third-party rights,
                      or any applicable contractual rights, Customer will promptly do so. If Customer does not take
                      required action in accordance with the above, or if in EcoAnalytics’s judgment continued violation
                      is likely to reoccur, EcoAnalytics may disable and/or remove the applicable Third Party Service or
                      Customer Content. If requested by EcoAnalytics, Customer will confirm such deletion and
                      discontinuance of use in writing and EcoAnalytics is authorized to provide a copy of such
                      confirmation to any third party claimant or governmental authority, as applicable. In addition, if
                      EcoAnalytics is required by any third party rights holder, law enforcement or regulatory agency to
                      remove Third Party Services or Customer Content, or receives information that a Third Party
                      Service or Customer Content may violate applicable law or third-party rights, EcoAnalytics may
                      disable, remove or discontinue its integration with such Third Party Service or Customer Content.
                      Robot Operations. Customer is solely responsible for ensuring compliance with all applicable legal
                      requirements for the operation of any Robot, including any requirement to detect and avoid
                      aircrafts and drones and to obtain proper airspace authorizations. Customer must at all times
                      comply with all applicable local, state, national, and international laws and regulations related
                      to the operation of Robots and use of the Services in the territory of operation, including any
                      applicable laws with regard to privacy, any applicable product documentation and the terms of the
                      agreement under which Customer procured any Robot. Customer, and not EcoAnalytics, is responsible
                      for the safety and security of any Robot operations carried out by Customer. Customer and its
                      Users must have any legally required licenses to operate any such Robot. Third Party Services.
                      Third Party Services. EcoAnalytics or third parties may make Third Party Services available to
                      Customer. Customer’s acquisition and use of Third Party Services, including any exchange of data
                      between Customer and any Third Party Service, is solely between Customer and the applicable third
                      party. EcoAnalytics does not warrant or support Third Party Services, whether or not they are
                      available within the Services, unless expressly provided otherwise in an Order Form. EcoAnalytics
                      is not responsible for any disclosure, modification or deletion of Customer Content or Third Party
                      Content resulting from a Third Party Service. Integration with Third Party Services. The Services
                      may interoperate with and allow Customer to export or integrate data to Third Party Services.
                      EcoAnalytics cannot guarantee the continued availability of such functionality and may cease
                      providing it without entitling Customer to any refund, credit, or other compensation (for example
                      and without limitation, if the provider of a Third Party Service ceases to support interoperation
                      in a manner acceptable to EcoAnalytics). Fees and Payment. Fees. Customer will pay all fees
                      specified in the applicable Order Forms or Online Purchase Portal. Except as otherwise specified
                      herein or in an Order Form, (i) fees are based on Services and subscriptions purchased and not
                      actual usage, (ii) payment obligations are non-cancelable and fees paid are non-refundable, and
                      (iii) quantities purchased cannot be decreased during the relevant subscription term. Invoicing
                      and Payment. Customer will provide EcoAnalytics with valid and updated credit card information or
                      an alternative payment source reasonably acceptable to EcoAnalytics (such as bank transfer or
                      ACH). If Customer provides credit card information to EcoAnalytics, Customer authorizes
                      EcoAnalytics (and its third party payment processor) to charge such credit card for all Purchased
                      Services listed in the Order Form or Online Purchase Portal for the initial subscription term and
                      any renewal subscription term(s) as set forth in the “Term of Purchased Subscriptions” section
                      below. Such charges shall be made in advance, either annually or in accordance with any different
                      billing frequency stated in the applicable Order Form or Online Purchase Portal. If the Order Form
                      specifies that payment will be by a method other than a credit card, EcoAnalytics will invoice
                      Customer in advance and otherwise in accordance with the relevant Order Form. Unless otherwise
                      stated in the Order Form, invoiced fees are due net 30 days from the invoice date. Customer is
                      responsible for providing complete and accurate billing and contact information to EcoAnalytics
                      and notifying EcoAnalytics of any changes to such information. Overdue Charges. If any amounts not
                      paid by the due date then, without limiting EcoAnalytics’s rights or remedies, (a) those charges
                      may accrue late interest at the lower of 1.5% per month or the maximum rate permitted by law,
                      and/or (b) EcoAnalytics may condition future subscription renewals and Order Forms on different
                      payment terms. Payment Disputes. EcoAnalytics will not exercise its rights under the “Overdue
                      Charges” or “Suspension” sections if Customer is disputing the applicable charges reasonably and
                      in good faith and is cooperating diligently to resolve the dispute. Taxes. EcoAnalytics’s fees do
                      not include all taxes, levies, duties or similar governmental assessments of any nature,
                      including, for example, value-added, sales, use or withholding taxes, assessable by any
                      jurisdiction whatsoever (collectively, “Taxes”). Customer is responsible for paying all Taxes
                      associated with its purchases hereunder. If EcoAnalytics has the legal obligation to pay or
                      collect Taxes for which Customer is responsible under this section, EcoAnalytics will invoice
                      Customer and Customer will pay that amount unless Customer provides EcoAnalytics with a valid tax
                      exemption certificate authorized by the appropriate taxing authority. For clarity, EcoAnalytics is
                      solely responsible for taxes assessable against it based on its income, property and employees.
                      Proprietary Rights and Licenses. Ownership. As between the parties, EcoAnalytics owns all right,
                      title and interest in the Services and the EcoAnalytics Content, and the applicable third parties
                      own all right title and interest in the Third Party Services. EcoAnalytics and such third parties
                      reserve all rights other than as expressly set forth herein. EcoAnalytics may use any suggestions
                      or feedback without accounting, attribution or compensation to Customer. Customer Content. As
                      between the parties, Customer is the author/creator of and owns all right, title and interest in
                      Customer Content. Except as expressly set forth herein, nothing contained in this Agreement shall
                      be construed as granting EcoAnalytics any right to use Customer Content. To the extent that
                      EcoAnalytics is held to be the author/creator of any Customer Content created via the Services,
                      EcoAnalytics hereby assigns to Customer all right, title and interest in such Customer Content.
                      Customer hereby grants to EcoAnalytics and its Affiliates a license to access, use, process, copy,
                      distribute, perform, export and display any Customer Content (a) to provide, maintain, improve and
                      update EcoAnalytics’s products and services; (b) to prevent or address service, security, support
                      or technical issues; (c) as required or permitted by law or as permitted by our Privacy Policy;
                      and (d) as expressly permitted in writing by Customer. If Customer uses a Third Party Service with
                      or as part of the Service, Customer grants EcoAnalytics permission to allow the Third Party
                      Service and its provider to access Customer Content and information about Customer’s usage of the
                      Third Party Service as appropriate for the interoperation of that Third Party Service with the
                      Service. Customer Content Representations and Warranties. Customer is solely responsible for the
                      Customer Content and the consequences of posting or publishing Customer Content. Customer
                      represents and warrants that: (a) Customer is the creator and owner of, or has the necessary
                      licenses, rights, consents, and permissions to use the Customer Content and to authorize
                      EcoAnalytics to use the Customer Content as described herein; and (b) the Customer Content, and
                      the use thereof as contemplated herein, does not: (i) infringe or misappropriate any third-party
                      right, including any intellectual property, privacy, trade secret or proprietary right; or (ii)
                      slander, defame, libel, or invade the right of privacy, publicity or other property rights of any
                      other person. Customer Content Disclaimer. EcoAnalytics is under no obligation to edit or control
                      Customer Content that Customer and its Users post or publish, and will not be in any way
                      responsible or liable for Customer Content. EcoAnalytics may, however, at any time and without
                      prior notice, screen, remove, edit, or block any Customer Content that in its sole judgment
                      violates this Agreement or is otherwise objectionable. Implementation Services. Performance. If
                      the Order Form or Online Purchase Portal includes services to assist Customer in implementing the
                      Services (“Implementation Services”), then this section applies. Customer will cooperate
                      reasonably and in good faith with EcoAnalytics in its performance of Implementation Services.
                      Customer is responsible for obtaining any licenses or permissions required and for providing
                      EcoAnalytics with access to its equipment, systems and/or facilities as needed for EcoAnalytics to
                      perform the Implementation Services. Any delays in the performance of Implementation Services
                      caused by Customer may result in additional applicable charges for resource time. Customer will
                      reimburse EcoAnalytics for reasonable travel and out-of-pocket expenses incurred in connection
                      with Implementation Services. Warranty. EcoAnalytics warrants that the Implementation Services
                      will be performed in a professional and workmanlike manner in accordance with generally accepted
                      industry standards. For any breach of the above warranty, Customer’s exclusive remedy and
                      EcoAnalytics’s entire liability will be the re-performance of the applicable Implementation
                      Services. Customer expressly waives any indirect, consequential, special or punitive damages for
                      any breach of any warranty or representation made relating in any manner to this Agreement or
                      performance of services pursuant thereto. Disclaimer. THIS WARRANTY IS EXCLUSIVE AND IN LIEU OF
                      ALL OTHER WARRANTIES. ECOANALYTICS MAKES NO OTHER WARRANTY OF ANY KIND WITH RESPECT TO THE
                      IMPLEMENTATION SERVICES, WHETHER EXPRESS, IMPLIED, STATUTORY OR OTHERWISE, AND SPECIFICALLY
                      DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR
                      A PARTICULAR PURPOSE, OR NON-INFRINGEMENT, TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW.
                      Confidentiality. Confidential Information. “Confidential Information” means any information
                      relating to or disclosed in the course of this Agreement, which is or should be reasonably
                      understood to be confidential. The terms of this Agreement are the Confidential Information of
                      each party (not to be disclosed by a party without the written consent of the other) and any
                      non-public EcoAnalytics Content, Third Party Services, and data regarding the performance of the
                      Services is EcoAnalytics Confidential Information. Confidential Information does not include
                      information that (a) is or becomes part of the public domain through no fault of the receiving
                      party, (b) was already in possession of the receiving party, or (c) was independently developed by
                      the receiving party without violation of this section. Mutual Obligations. The receiving party
                      will use the same care to protect Confidential Information as it uses for its own similar
                      information, but in no event less than reasonable care, and will use Confidential Information only
                      for the purpose of fulfilling its obligations and exercising its rights under this Agreement. The
                      receiving party will promptly return or destroy the other party’s Confidential Information upon
                      request of the other party. The receiving party may disclose Confidential Information if required
                      to do so by law, if the receiving party provides the disclosing party with prompt notice if
                      permitted by applicable law and complies with any protective order imposed on such disclosure.
                      Warranties and Disclaimer. EcoAnalytics Warranties. EcoAnalytics warrants that during an
                      applicable subscription term (a) EcoAnalytics will maintain commercially reasonable
                      administrative, physical, and technical safeguards for protection of the security, confidentiality
                      and integrity of Customer Content, (b) EcoAnalytics will not materially decrease the overall
                      security of the Services, (c) subject to the “Third Party Services” section above, EcoAnalytics
                      will not materially decrease the overall functionality of the Services. For any breach of a
                      warranty above, Customer’s exclusive remedies are those described in the “Termination” section
                      below. Customer expressly waives any indirect, consequential, special or punitive damages for any
                      breach of any warranty or representation made relating in any manner to this Agreement or
                      performance of services pursuant thereto. Disclaimers. EXCEPT AS EXPRESSLY PROVIDED HEREIN,
                      NEITHER PARTY MAKES ANY WARRANTY OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY OR OTHERWISE,
                      AND EACH PARTY SPECIFICALLY DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING ANY IMPLIED WARRANTY OF
                      MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE OR NON-INFRINGEMENT, TO THE MAXIMUM EXTENT
                      PERMITTED BY APPLICABLE LAW. ECOANALYTICS MAKES NO WARRANTY AND HAS NO LIABILITY FOR THIRD PARTY
                      SERVICES. FOR THE AVOIDANCE OF DOUBT, ECOANALYTICS SHALL NOT BE RESPONSIBLE FOR ANY LOSS,
                      CORRUPTION OR DESTRUCTION OF CUSTOMER CONTENT OR THIRD-PARTY SERVICES. Mutual Indemnification.
                      Indemnification by EcoAnalytics. Subject to Section 14(1), EcoAnalytics will defend Customer
                      against any claim, demand, suit or proceeding made or brought against Customer by a third party
                      alleging that any Purchased Service infringes or misappropriates such third party’s intellectual
                      property rights (a “Claim Against Customer”), and will indemnify Customer from any damages,
                      reasonable attorney fees and costs finally awarded against Customer as a result of, or for amounts
                      paid by Customer under a settlement approved by EcoAnalytics in writing of, a Claim Against
                      Customer, provided Customer (a) promptly gives EcoAnalytics written notice of the Claim Against
                      Customer, (b) gives EcoAnalytics sole control of the defense and settlement of the Claim Against
                      Customer (except that EcoAnalytics may not settle any Claim Against Customer unless it
                      unconditionally releases Customer of all liability), and (c) gives EcoAnalytics all reasonable
                      assistance, at EcoAnalytics’s expense. If EcoAnalytics receives information about an actual or
                      potential infringement or misappropriation claim related to a Service, EcoAnalytics may in its
                      discretion and at no cost to Customer (i) modify the Services so that they are no longer claimed
                      to infringe or misappropriate, without breaching EcoAnalytics’s warranties under “EcoAnalytics
                      Warranties” above, (ii) obtain a license for Customer’s continued use of that Service in
                      accordance with this Agreement, or (iii) terminate Customer’s subscriptions for that Service upon
                      30 days’ written notice and refund Customer any prepaid, unused fees covering the remainder of the
                      term of the terminated subscriptions. The above defense and indemnification obligations do not
                      apply if (1) the allegation does not state with specificity that the Services are the basis of the
                      Claim Against Customer; (2) a Claim Against Customer arises from the use or combination of the
                      Services or any part thereof with software, hardware, data, or processes not provided by
                      EcoAnalytics, if the Services or use thereof would not infringe without such combination; (3) a
                      Claim Against Customer arises from Services under an Order Form or Online Purchase Portal for
                      which there is no charge; (4) a Claim Against Customer arises from Customer Content, a Third Party
                      Service or Customer’s intentional misconduct, negligence or breach of this Agreement or applicable
                      Order Forms or Online Purchase Portal conditions; (5) any modifications or alterations to the
                      Purchased Service by Customer or any third party other than EcoAnalytics; (6) use of the Purchased
                      Service outside the scope of this Agreement; or (7) continued use of the Purchased Service by
                      Customer, the Users or its agents after receiving notice of a Claim Against Customer and being
                      requested by EcoAnalytics to cease such use. THIS “INDEMNIFICATION BY ECOANALYTICS” SECTION STATES
                      ECOANALYTICS’S SOLE LIABILITY TO, AND CUSTOMER’S EXCLUSIVE REMEDY FOR, INTELLECTUAL PROPERTY
                      CLAIMS. Indemnification by Customer. Customer will defend EcoAnalytics and its Affiliates against
                      any claim, demand, suit or proceeding made or brought against EcoAnalytics by a third party
                      alleging (a) that Customer, its Affiliates or a User violated applicable law, (b) that any
                      Customer Content or Customer’s use of Customer Content with the Services, (c) any Third Party
                      Service used by Customer other than those provided by EcoAnalytics to Customer as part of the
                      Services, or (d) the combination of a Third Party Service and the Services other than the ones
                      provided by EcoAnalytics to Customer as part of the Services, infringes or misappropriates third
                      party intellectual property or trade secret rights, or arising from Customer’s use of the
                      Services, Third Party Services, EcoAnalytics Content or Customer Content in an unlawful manner or
                      in violation of the Agreement, Order Form or Online Purchase Portal conditions (each a “Claim
                      Against EcoAnalytics”), and will indemnify EcoAnalytics and its Affiliates from any damages,
                      reasonable attorney fees and costs finally awarded against EcoAnalytics as a result of, or for any
                      amounts paid by EcoAnalytics under a settlement approved by Customer in writing of, a Claim
                      Against EcoAnalytics, provided EcoAnalytics (a) promptly gives Customer written notice of the
                      Claim Against EcoAnalytics, (b) gives Customer sole control of the defense and settlement of the
                      Claim Against EcoAnalytics (except that Customer may not settle any Claim Against EcoAnalytics
                      unless it unconditionally releases EcoAnalytics of all liability), and (c) gives Customer all
                      reasonable assistance, at Customer’s expense. Limitation of Liability. Liability. IN NO EVENT
                      SHALL THE AGGREGATE LIABILITY OF EACH PARTY TOGETHER WITH ALL OF ITS AFFILIATES TO THE OTHER PARTY
                      AND ITS AFFILIATES ARISING OUT OF OR RELATED TO THIS AGREEMENT EXCEED THE TOTAL AMOUNT PAID BY
                      CUSTOMER AND ITS AFFILIATES HEREUNDER FOR THE SERVICES GIVING RISE TO THE LIABILITY IN THE TWELVE
                      MONTHS PRECEDING THE FIRST INCIDENT OUT OF WHICH THE LIABILITY AROSE. THE FOREGOING LIMITATION
                      WILL APPLY WHETHER AN ACTION IS IN CONTRACT OR TORT AND REGARDLESS OF THE THEORY OF LIABILITY, BUT
                      WILL NOT LIMIT CUSTOMER’S AND ITS AFFILIATES’ PAYMENT OBLIGATIONS UNDER THE “FEES AND PAYMENT”
                      SECTION ABOVE or CUSTOMER’S INDEMNIFICATION OBLIGATIONS UNDER THE “INDEMNIFICATION BY CUSTOMER”
                      SECTION. Consequential Damages. IN NO EVENT WILL EITHER PARTY OR ITS AFFILIATES HAVE ANY LIABILITY
                      ARISING OUT OF OR RELATED TO THIS AGREEMENT FOR ANY LOST PROFITS, REVENUES, GOODWILL, OR INDIRECT,
                      SPECIAL, INCIDENTAL, CONSEQUENTIAL, COVER, BUSINESS INTERRUPTION OR PUNITIVE DAMAGES, WHETHER AN
                      ACTION IS IN CONTRACT OR TORT AND REGARDLESS OF THE THEORY OF LIABILITY, EVEN IF A PARTY OR ITS
                      AFFILIATES HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES OR IF A PARTY’S OR ITS AFFILIATES’
                      REMEDY OTHERWISE FAILS OF ITS ESSENTIAL PURPOSE. THE FOREGOING DISCLAIMER WILL NOT APPLY TO THE
                      EXTENT PROHIBITED BY LAW. Term, Suspension and Termination Term of Agreement. This Agreement
                      commences on the date Customer first accepts it and continues until all subscriptions hereunder
                      have expired or have been terminated. Term of Purchased Subscriptions. The term of each
                      subscription shall be as specified in the applicable Order Form or Online Purchase Portal. Except
                      as otherwise specified in an Order Form or Online Purchase Portal, subscriptions will
                      automatically renew for additional periods equal to the expiring subscription term or one year
                      (whichever is shorter), unless either party gives the other written notice (email acceptable) at
                      least 30 days before the end of the relevant subscription term. Except as expressly provided in
                      the applicable Order Form or Online Purchase Portal, renewal of promotional or one-time priced
                      subscriptions will be at EcoAnalytics’s applicable list price in effect at the time of the
                      applicable renewal. Notwithstanding anything to the contrary, any renewal in which subscription
                      volume or subscription length for any Services has decreased from the prior term will result in
                      re-pricing at renewal without regard to the prior term’s per-unit pricing. Suspension. If any
                      charge owing by Customer under this or any other agreement for services is 30 days or more
                      overdue, (or 10 or more days overdue in the case of amounts Customer has authorized EcoAnalytics
                      to charge to Customer’s credit card), EcoAnalytics may, without limiting its other rights and
                      remedies, accelerate Customer’s unpaid fee obligations under such agreements so that all such
                      obligations become immediately due and payable, and suspend Services until such amounts are paid
                      in full, provided that, other than for Customers paying by credit card or direct debit whose
                      payment has been declined, EcoAnalytics will give Customer at least 10 days’ prior notice that its
                      account is overdue, in accordance with the “Manner of Giving Notice” section below for billing
                      notices, before suspending services to Customer. EcoAnalytics may suspend or terminate the
                      Services upon any breach of the sections “Customer Usage and Customer Content” or “Customer
                      Content Representations and Warranties”, or any other use of the Services that in EcoAnalytics’s
                      judgment threatens the security, integrity or availability of EcoAnalytics’s services, or any
                      other use that may create liability for EcoAnalytics or the providers of Third Party Services.
                      EcoAnalytics will use commercially reasonable efforts under the circumstances to inform Customer
                      of the suspension or termination and will work with Customer in good faith if Customer attempts to
                      resolve the issue. If usage does not come into compliance with this Agreement and any other
                      applicable terms between you and EcoAnalytics, we reserve the right to limit your account or
                      terminate the Services. For the avoidance of doubt, fees will not be tolled during any suspension
                      or termination and no refunds will be given. Termination. A party may terminate this Agreement for
                      cause (i) upon 30 days written notice to the other party of a material breach if such breach
                      remains uncured at the expiration of such period, or (ii) if the other party becomes the subject
                      of a petition in bankruptcy or any other proceeding relating to insolvency, receivership,
                      liquidation or assignment for the benefit of creditors. Payment upon Termination. If this
                      Agreement is terminated by EcoAnalytics in accordance with the “Termination” section above,
                      Customer will pay any unpaid fees covering the remainder of the term of all Order Forms to the
                      extent permitted by applicable law. In no event will termination relieve Customer of its
                      obligation to pay any fees due for the period prior to the effective date of termination.
                      Surviving Provisions. The sections titled “Free Trial Services,” “Removal of Third Party Services
                      and Customer Content” (but not including the license to EcoAnalytics), “Fees and Payment,”
                      “Proprietary Rights and Licenses,” “Confidentiality,” “Disclaimers,” “Mutual Indemnification,”
                      “Limitation of Liability,” “Refund or Payment upon Termination,” “Surviving Provisions” and
                      “General Provisions” will survive any termination or expiration of this Agreement, and the section
                      titled “Data Privacy and Security” will survive any termination or expiration of this Agreement
                      for so long as EcoAnalytics possesses Customer Content. General Provisions. Export Compliance,
                      Anti-Corruption. The Services and the associated content may be subject to export laws and
                      regulations of the United States and other jurisdictions. Customer will not permit any User to
                      access, use or export any of the foregoing in a U.S.-embargoed country or region (currently Cuba,
                      Iran, North Korea, Sudan, Syria or Crimea) or in violation of any U.S. export law or regulation.
                      Each party represents that it is not named on any U.S. government denied-party list. In addition,
                      each party represents that it has not received or been offered any illegal or improper bribe,
                      kickback, payment, gift, or thing of value from an employee or agent of the other party in
                      connection with this Agreement. Reasonable gifts and entertainment provided in the ordinary course
                      of business do not violate the above restriction. Marketing. Unless provided otherwise in the
                      Order Form, EcoAnalytics may publicly refer to Customer orally and in writing, including on
                      EcoAnalytics’s website and sales presentations, as a customer of EcoAnalytics and may use
                      Customer’s logo for such purposes. Entire Agreement and Order of Precedence. This Agreement is the
                      entire agreement between the parties relating to this subject matter and supersedes all other
                      agreements, proposals or representations, written or oral, concerning such subject matter. If
                      Customer purchases additional services or uses the EcoAnalytics API, additional terms may apply.
                      Any restrictions set forth in the Online Purchase Portal apply to the Services purchased through
                      such portal. Any conflicting or additional term or condition stated in a Customer purchase order
                      or in any other Customer order documentation (excluding Order Forms executed by EcoAnalytics) is
                      void. In the event of conflict or inconsistency, the order of precedence shall be: (1) the
                      applicable Order Form, and (2) this Agreement. Titles and headings of sections of this Agreement
                      are for convenience only and shall not affect the construction of any provision of this Agreement.
                      Assignment. This Agreement is not transferable or assignable without prior written consent of the
                      non-assigning party, except that either party may assign this Agreement in its entirety (including
                      all Order Forms) without consent to an Affiliate or in connection with a merger, acquisition,
                      corporate reorganization, or sale of all or substantially all of its assets. Notwithstanding the
                      foregoing, if a party is acquired by, sells substantially all of its assets to, or undergoes a
                      change of control in favor of, a direct competitor of the other party, then such other party may
                      terminate this Agreement upon notice. Subject to the foregoing, this Agreement will bind and inure
                      to the benefit of the parties, their respective successors and permitted assigns. Notice. All
                      notices shall be given and directed to EcoAnalytics, Inc., attention: General Counsel, 20361
                      Hermana Circle, Lake Forest, California 92630, U.S.A., with an email copy to
                      legal@EcoAnalytics.com. All notices to Customer will be addressed to the relevant Services system
                      administrator designated by Customer. Except as otherwise specified in this Agreement, all notices
                      related to this Agreement will be in writing and will be effective upon (a) personal delivery with
                      a copy sent by email on the same day, and (b) the second business day after mailing with a copy
                      sent by my email on the day of mailing. Billing-related notices to Customer will be addressed to
                      the relevant billing contact designated by Customer. Miscellaneous. The parties are independent
                      contractors. This Agreement does not create a partnership, franchise, joint venture, agency,
                      fiduciary or employment relationship between the parties. Each party will be solely responsible
                      for payment of all compensation owed to its employees, as well as all employment-related taxes.
                      There are no third-party beneficiaries under this Agreement. No failure or delay by either party
                      in exercising any right under this Agreement will constitute a waiver of that right. If any
                      provision of this Agreement is unenforceable, the validity of the remaining provisions will not be
                      affected. The parties acknowledge and agree that they have been represented in the negotiation and
                      execution of this Agreement by legal counsel of their own choice or that they have voluntarily
                      declined to seek such counsel. This Agreement cannot be amended except by a writing signed by both
                      parties; provided that EcoAnalytics may update this Agreement as specified in the introductory
                      paragraphs from time to time and Customer agrees to the modified terms by continuing to use the
                      Services after the Agreement has been updated. This Agreement is governed by the laws of the
                      United States of America and the State of California, excluding conflicts of laws principles. The
                      UN Convention on Contracts for the International Sale of Goods is expressly excluded. The parties
                      will address any dispute arising under or related to this Agreement in the federal or state courts
                      in Orange County, California. Each party waives any right to a jury trial and right to participate
                      in any class action lawsuit. All claims arising under or related to this Agreement must be brought
                      in the initiating party’s individual capacity, not as a plaintiff or class member in a class
                      action or similar proceeding. No legal action shall be brought and no cause of action shall be
                      asserted by or in the right of the EcoAnalytics against Customer or by Customer against
                      EcoAnalytics after the expiration of one year from the date of accrual of such cause of action,
                      and any claim or cause of action shall be extinguished and deemed released unless asserted by the
                      timely filing of a legal action within such two-year period; provided, however, that if any
                      shorter period of limitations is otherwise applicable to any such cause of action, such shorter
                      period shall govern. By agreeing to this Agreement, you are consenting to the use of your
                      electronic signature in lieu of an original signature on paper. Each party agrees that any
                      electronic signatures, whether digital or encrypted, of the parties included in this Agreement are
                      intended to authenticate this writing and to have the same force and effect as manual signatures.
                      Electronic signature means any electronic sound, symbol or process attached to or logically
                      associated with a record and executed and adopted by a party with the intent to sign such record.
                      Last Updated January 26, 2023
                    </Text>
                </Pressable>
              </ScrollView>
            </SlideUp>
        );

      case 'privacy':
        return (
          <SlideUp toggler={() => setSelectedSetting('')} padding={true}>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(56), marginBottom: 26 }}>
                      <View style={{ width: 29 }}>
                        <TouchableOpacity
                          onPress={() => {
                            setSelectedSetting('');
                          }}
                        >
                          <EcoBack />
                        </TouchableOpacity>
                      </View>
                      <Text style={{ ...styles.header }}>Privacy Policy</Text>
                    </View>
              <ScrollView style={{height: getResponsiveHeight(700)}}>
                <Pressable>
                    <Text style={{ ...styles.guideText, marginTop: 40, marginBottom: 20 }}>
                      Effective as of February 2, 2023. EcoAnalytics Corp. (alternatively, “EcoAnalytics”, “we”, “us”,
                      or “our”) respects your privacy and is committed to protecting it as set forth in this privacy
                      policy (“Privacy Policy”). This Privacy Policy describes what personal information we collect
                      about you, including how we collect it, how we use it, and with whom we may share it. This Privacy
                      Policy applies to personal information collected on our website located at
                      https://ecoanalytics.com (the “Website”), personal information collected on mobile application
                      (the “Mobile Application”), as well as personal information collected in or through our stores,
                      products, services, and programs, or otherwise through any interaction you have with us
                      (collectively, together with the Website and Mobile Application, the “Services”). Changes to Our
                      Privacy Policy EcoAnalytics may change this Privacy Policy at any time. The most recent version of
                      the Privacy Policy is reflected by the effective date at the top of this Privacy Policy. All
                      amendments to this Privacy Policy will be effective immediately upon notice thereof, which we may
                      give by any means, including by posting a revised version of the Privacy Policy or other notice on
                      the Website. What Is Personal Information? By using the term “personal information” in this
                      Privacy Policy, we mean any information that can be used to directly or indirectly identify a
                      specific individual. What Personal Information Do We Collect? EcoAnalytics collects personal
                      information from a variety of sources, including information that you provide directly and
                      information that we automatically collect when you access and use the Services. Personal
                      Information You Provide. You may provide personal information to us and our third-party service
                      providers through the Services, when you use the Services to apply for a license or permit, when
                      you apply for or inquire about employment with us, or when you e-mail, call, or otherwise
                      communicate with us. The types of personal information you provide differ depending on how you
                      choose to interact with us, but may include name, email, organization name and phone number, or
                      any other personal information you choose to provide to us. Information Collected Automatically.
                      We and our third-party service providers may collect information automatically from you when you
                      access and use the Services. Such information may include personal information and includes the
                      following: Usage Information. We do not track your interaction with our website, nor do we use
                      Google Analytics to gather information about your interaction with our website. In some cases, we
                      may collect information through cookies and similar technologies. To learn more about these
                      technologies, please see the “Cookies and Similar Technologies” section below. Device Information.
                      We may collect information about the devices you use to access the Services, including your device
                      make and model, IP address, inferred geolocation information, operating system, and unique device
                      identifiers. Cookies and Similar Technologies When you visit our Services, we may obtain certain
                      information by automated means, such as cookies, web beacons, and other similar technologies and
                      techniques. A “cookie” is a text file that websites send to a visitor’s computer or other
                      Internet-connected device to uniquely identify the visitor’s browser or to store information or
                      settings in the browser. A “web beacon”, also known as an Internet tag, pixel tag, or clear GIF,
                      links web pages to web servers and cookies and may be used to transmit information collected
                      through cookies back to a web server. The information that we and our third-party service
                      providers may collect through cookies is limited to “Essential cookies”. In other words, the only
                      Cookies we deploy are those that are strictly necessary for the website to function correctly.
                      Most popular Internet browser applications will allow you to adjust the browser so as not to
                      accept cookies. For mobile devices, you can manage how your device and browser share certain data
                      by adjusting the privacy and security settings on your mobile device. However, making such
                      adjustments may, in certain instances, prevent you from taking full advantage of the Services (or
                      some portion thereof) and its capabilities, or cause some features of the Services to function
                      improperly or more slowly. Correspondence EcoAnalytics appreciates your questions and comments
                      about the Services and welcome your messages through our or “Contact Us / Feedback” page. If you
                      correspond with us, we may collect personal information, including the content of, and metadata
                      regarding, any correspondence you may provide us. We may share your messages with those within our
                      organization to address the issues contained in your message. How Can I Opt-Out of Promotional
                      Correspondence? EcoAnalytics or our third-party service providers may send you e-mails with
                      promotional offers. If you would no longer like to receive this information from us, please click
                      the unsubscribe link at the bottom of any such e-mail you receive from us and follow the
                      instructions. Please allow us a reasonable amount of time in order to satisfy your request, as
                      some communications may already be in process. Online Account Management If you elect to subscribe
                      to certain services available on the Services, including the ability to access any
                      password-protected areas of the Services through your account, you may be required to submit
                      personal information for the purposes such as verifying your identity and your authority to manage
                      the account. How Do We Use the Personal Information That We Collect? EcoAnalytics and our
                      third-party service providers collect and use personal information for reasons that include, but
                      are not limited to: 1. providing our Services to you; 2. operating and providing the Website; 3.
                      improving our Services, user experience, and our business; 4. security purposes, including
                      monitoring, risk assessment, addressing integrity and security issues related to the Services, and
                      fraud and crime prevention/detention; 5. sending information that you request from us, including
                      responding to inquiries or requests for information about or from EcoAnalytics; 6. other business
                      purposes, including, without limitation, verifying your identity, age, and/or payment details,
                      investigating complaints about the Services, research and analysis, and dispute resolution; 7. in
                      connection with a merger or similar consolidation of EcoAnalytics into or with another entity; 8.
                      complying with law enforcement, government agencies, or a governmental mandate; 9. complying with
                      or as permitted by any EcoAnalytics policies and any applicable legal requirements; and 10.
                      engaging in other activities discussed under this Privacy Policy or by EcoAnalytics in its
                      discretion. With Whom Do We Share Personal Information That We Collect? In addition to the uses
                      mentioned or described elsewhere in this Privacy Policy, we may add personal information to our
                      database. We may share personal information with our affiliated entities or third parties, such as
                      trusted business partners and service providers, to help provide the Services, deliver our
                      products and services, process payments, perform statistical analysis, protect against potential
                      fraud, or perform any other functions consistent with the operation of the Services. We may also
                      share personal information with professional advisors, such as lawyers, auditors, bankers,
                      regulatory authorities, and insurers, in the course of the professional services they render to
                      us. We may also disclose personal information if we become subject to a subpoena or court order,
                      or if we are otherwise legally required to disclose information. We may also use and disclose
                      personal information to establish or exercise our legal rights, to assert and defend against legal
                      claims, or if we believe such disclosure is necessary to investigate, prevent, or take other
                      action regarding actual or suspected illegal or fraudulent activities or potential threats to the
                      physical safety or well-being of any person. As EcoAnalytics grows and develops its business, it
                      is possible that its corporate structure or organization might change or that it might merge or
                      otherwise combine with, or that it or portions of its business might be acquired by, another
                      company. In any such transactions, personal information generally is, and should be expected to
                      be, one of the transferred business assets. Also, if any bankruptcy, liquidation or reorganization
                      proceeding is brought by or against us, your personal information may be considered a company
                      asset that may be sold or transferred to third parties. How Do We Protect Personal Information
                      Collected About You? EcoAnalytics takes commercially reasonable measures to secure and protect
                      personal information on the Services. EcoAnalytics restricts access to personal information to
                      employees, contractors, and agents who need to know that information in order to process it for
                      us, and who are subject to appropriate confidentiality obligations. Nevertheless, no security
                      system is impenetrable. We cannot guarantee that personal information that users of the Services
                      transmit or otherwise supply will be secure. How Long Do We Keep Your Personal Information?
                      EcoAnalytics will only keep your personal information for so long as it is necessary for the
                      purposes set out in this Privacy Policy, unless a longer retention period is permitted or required
                      by law (such as tax, accounting, or other legal requirements). Linked Websites For your
                      convenience, some hyperlinks may be posted on the Services that link to other websites not under
                      our control. We are not responsible for, and this Privacy Policy does not apply to, the privacy
                      practices of those websites or pages not under our control or of any companies that we do not own
                      or control. We do not endorse any of those websites or pages, the services or products described
                      or offered on such sites or pages, or any of the content contained on those sites or pages.
                      User-Provided Content Except as expressly set forth in this Privacy Policy, any information,
                      communications, or material that you submit to the Services is done at your own risk and without
                      any expectation of privacy. Social Media Platforms Any information, communications, or material
                      that you submit to any pages associated with EcoAnalytics on social media platforms is done at
                      your own risk and without any expectation of privacy. All such submissions are subject to the
                      terms of use and privacy policy of such social media platforms. Children The Services are intended
                      for a general audience and are not intended for use by children under 13 years of age. We do not
                      knowingly collect information about children or sell products to children. Consistent with the
                      Children’s Online Privacy Protection Act, we will not knowingly collect any information from
                      children under the age of 13. Visiting The Services from Outside of the United States If you are
                      visiting the Services, or any part thereof, from outside of the United States, your personal
                      information may be transferred to, stored and processed in the United States. The data protection
                      and other laws of the United States may not be as comprehensive as those in your country. By using
                      any portion of the Services, you consent to the transfer of your personal information to our
                      servers and databases in the United States and those third parties with whom we share such
                      personal information as described in this Privacy Policy. Do Not Track Requests Certain state laws
                      require that we indicate whether we honor “Do Not Track” settings in your browser concerning
                      targeted advertising. We adhere to the standards set out in this Privacy Policy and do not monitor
                      or follow any Do Not Track browser requests. Whom Can You Contact for More Information? If you
                      have any questions regarding this Privacy Policy, please contact us at info@ecoanalytics.com.
                    </Text>
                </Pressable>
              </ScrollView>
            </SlideUp>
        );

      case 'logout':
        return (
          <View
            style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 2, alignItems: 'center', justifyContent: 'center' }}
          >
            <View style={{ ...styles.popup, paddingHorizontal: 16, paddingVertical: 24, width: '100%' }}>
              <Text style={{ ...styles.popupHeader }}>Log Out</Text>
              <Text style={{ marginTop: 20, ...styles.normalText }}>Are you sure you want to log out?</Text>
              <View style={{ marginTop: 52, flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions }}
                  onPress={() => {
                    setSelectedSetting('');
                    setPassword('');
                  }}
                >
                  <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    ...styles.popupButton,
                    backgroundColor: '#cf6679',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...popupButtonDimentions,
                  }}
                  onPress={() => handleLogout()}
                >
                  <Text style={{ ...styles.popupButtonText }}>Log Out</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );
    }
  };

  return (
    <>
      <View style={{ ...gridArea(844, 9, [0, 1, 740, 8]) }}>
        <ScrollView style={{ backgroundColor: '#1e1e1e', zIndex: selectedSetting.length ? 3 : 2 }}>
          <Pressable>
              <View style={{ marginTop: getResponsiveHeight(76) }}>
                <Text style={{ ...styles.header }}>Profile</Text>
              </View>
              <View style={{ marginTop: getResponsiveHeight(36) }}>
                <User />
                <TouchableOpacity
                  onPress={() => setSelectedSetting('profile')}
                  style={{ ...styles.blueIcon, position: 'absolute', right: 20, bottom: 20 }}
                >
                  <EcoUserProfileEdit />
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: getResponsiveHeight(48) }}>
                <Text style={{ ...styles.sectionHeader }}>ACCOUNT</Text>
                <TouchableOpacity onPress={() => setShowOrgPicker(true)}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.topBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPSwitchOrganization />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Switch Organization</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedSetting('logo')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.bottomBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPOrgLogo />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Organization Logo</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: getResponsiveHeight(48) }}>
                <Text style={{ ...styles.sectionHeader }}>ACCOUNT MANAGEMENT</Text>
                <TouchableOpacity onPress={() => setSelectedSetting('password')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.topBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPChangePass />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Change Password</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedSetting('disable')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.middleBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPDisable />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Disable Account</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedSetting('delete')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.bottomBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPDelete />
                      </View>
                      <Text style={{ ...styles.redText, marginLeft: 16 }}>Delete Account</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: getResponsiveHeight(48) }}>
                <Text style={{ ...styles.sectionHeader }}>SUPPORT</Text>
                <TouchableOpacity onPress={() => setSelectedSetting('support')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: 8,
                      backgroundColor: 'rgba(0,0,0,0.3)',
                      paddingVertical: getResponsiveHeight(20),
                      paddingHorizontal: getResponsiveWidth(24),
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoSupport />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Support/Help Desk</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={{ marginTop: getResponsiveHeight(48) }}>
                <Text style={{ ...styles.sectionHeader }}>GUIDES</Text>
                <TouchableOpacity onPress={() => setSelectedSetting('sphereGuide')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.topBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPDocs />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>ecoSphere Guide</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedSetting('snapGuide')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.bottomBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPDocs />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>ecoSnap Guide</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: getResponsiveHeight(48) }}>
                <Text style={{ ...styles.sectionHeader }}>LEGAL</Text>
                <TouchableOpacity onPress={() => setSelectedSetting('tos')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.topBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPDocs />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Terms of Service</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedSetting('privacy')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...styles.bottomBox,
                      top: 8,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ height: 20, width: 28, justifyContent: 'center', flexDirection: 'row' }}>
                        <EcoUPDocs />
                      </View>
                      <Text style={{ ...styles.sectionText, marginLeft: 16 }}>Privacy Policy</Text>
                    </View>
                    <View style={{ justifyContent: 'flex-end' }}>
                      <EcoUPArrow />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: getResponsiveHeight(36), flexDirection: 'row', justifyContent: 'center' }}>
                <TouchableOpacity onPress={() => setSelectedSetting('logout')}>
                  {/* <TouchableOpacity onPress={() => handleLogout()}> */}
                  <Text style={{ ...styles.redText }}>Logout</Text>
                </TouchableOpacity>
              </View>
              {/* {passwordMessage.length ?
                <View style={{ backgroundColor: passwordError ? 'red' : 'green' }}>
                  <Text style={{ color: 'white' }}>{passwordMessage}</Text>
                </View>
              : null} */}
              <View style={{height: getResponsiveHeight(50)}}></View>
          </Pressable>
        </ScrollView>
      </View>
      {selectedSetting.length ?
        <>
          <View
            style={{
              height: deviceHeight,
              width: deviceWidth,
              backgroundColor: 'black',
              paddingTop: 50,
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: 0.5,
            }}
          ></View>
          {renderSetting()}
        </>
      : null}

      {showOrgPicker ?
        <Picker
          name='Switch Organization'
          toggler={setShowOrgPicker}
          set={handleOrgSwitch}
          selected={orgCode}
          items={orgs.map((org, idx) => {
            return { label: org.orgName, value: org.orgCode };
          })}
        />
      : null}
      {showAppDropdown ?
        <Picker
          name='Select App'
          toggler={setShowAppDropdown}
          set={setIssueSelectedApp}
          selected={issueSelectedApp}
          items={[{ label: 'EcoSphere', value: 'ecoSphere' }, { label: 'EcoSnap', value: 'ecoSnap' }]}
        />
      : null}
      {showCategoryDropdown ?
        <Picker
          name={`Category - ${issueSelectedApp}`}
          toggler={setShowCategoryDropdown}
          set={setIssueCategory}
          selected={issueCategory}
          items={issueCategories()}
        />
      : null}
    </>
  );
};

export default Settings;
