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
import { useGlobalState } from '../../../Context';
import User from '../components/User';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { editLogo, editProfilePicture } from '../../../helpers/awsHelpers';
import { useUniversalState } from '../../../../Context';
import { checkOrg, checkToken, updateLastOrg } from '../../../helpers/fetchHelpers';

import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoWarning from '../../../assets/icons/EcoWarning.svg';
import EcoSnapDropDownArrow from '../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';

import Picker from '../../../../universalComponents/Picker';
import Config from '../../../../Config';
import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';

const SupportPage = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    setSelectedSetting,
    issueSelectedApp, setIssueSelectedApp,
    issueCategory, setIssueCategory,
    issueMessage, setIssueMessage,
    issueSubject, setIssueSubject,
    supportError, setSupportError,
    appSelectionError, setAppSelectionError,
    categoryError, setCategoryError,
    messageError, setMessageError,
    setShowAppDropdown,
    setShowCategoryDropdown,
    avoidanceOffset, setAvoidanceOffset,



    fullPageButtonDimentions,



    getCategoryName,



    handleSendSupportTicket,



    styles,
  } = useSettingsHelpers;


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
      offset={avoidanceOffset}
      
    >
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginTop: getResponsiveHeight(24) 
      }}>
        <View style={{ marginRight: getResponsiveWidth(14) }}>
          <SvgButton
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
          </SvgButton>
        </View>
        <Text style={{ ...styles.header }}>Support</Text>
      </View>
      <View style={{ marginTop: getResponsiveHeight(24) }}>
        <Text style={{ ...styles.inputQuestion }}>Subject *</Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(12),
          ...styles.supportInputLine,
          borderColor: supportError ? '#CF6679' : 'rgba(204,204,204,0.5)',
          backgroundColor: '#2a2a2a',
        }}
      >
        <TextInput
          placeholder='Subject Title'
          value={issueSubject}
          onChangeText={setIssueSubject}
          style={{ ...styles.inputText, fontFamily: 'Poppins-Regular', flex: 1 }}
          placeholderTextColor={'rgba(204,204,204,0.8)'}
          placeholderStyle={{ fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14) }}
          onFocus={() => {setAvoidanceOffset(-400)}}
          keyboardAppearance="dark"
        />
      </View>
      <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
        {supportError &&
          <>
            <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>Please enter a subject.</Text>
          </>
        }
      </View>
      <View style={{ marginTop: getResponsiveHeight(24) }}>
        <Text style={{ ...styles.inputQuestion }}>Which app did your issue occur in? *</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          Keyboard.dismiss();
          setShowAppDropdown(true);
        }}
        style={{
          marginTop: getResponsiveHeight(12),
          ...styles.supportInputLine,
          backgroundColor: '#2a2a2a',
          borderColor: appSelectionError ? '#CF6679' : 'rgba(204,204,204,0.5)',
        }}
      >
        <Text style={{ fontFamily: 'Poppins-Regular', color: '#CCCCCC', fontSize: getResponsiveHeight(14) }}>
          {issueSelectedApp.length > 0 &&
            issueSelectedApp 
          }
          {issueSelectedApp.length === 0 && 
            'App Name'
          }
        </Text>
        <EcoSnapDropDownArrow />
      </TouchableOpacity>
      <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
        {appSelectionError &&
          <>
            <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>Please select an app</Text>
          </>
        }
      </View>
      {issueSelectedApp.length > 0 &&
        <>
          <View style={{ marginTop: getResponsiveHeight(24) }}>
            <Text style={{ ...styles.inputQuestion }}>Category *</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
              setShowCategoryDropdown(true);
            }}
            style={{
              marginTop: getResponsiveHeight(12),
              backgroundColor: '#2a2a2a',
              ...styles.supportInputLine,
              borderColor: categoryError ? '#CF6679' : 'rgba(204,204,204,0.5)',
            }}
          >
            <Text style={{ fontFamily: 'Poppins-Regular', color: '#CCCCCC', fontSize: getResponsiveHeight(14) }}>
              {issueCategory.length > 0 && 
                getCategoryName()
              }
              {issueCategory.length === 0 && 
                'Category Name'
              }
            </Text>
            <EcoSnapDropDownArrow />
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
            {categoryError &&
              <>
                <EcoWarning />
                <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>Please select a category</Text>
              </>
            }
          </View>
        </>
      }
      <View style={{ marginTop: getResponsiveHeight(24) }}>
        <Text style={{ ...styles.inputQuestion }}>How can we help you today *</Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(12),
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
          style={{
            ...styles.inputText,
            fontFamily: 'Poppins-Regular',
            flex: 1,
            textAlignVertical: 'top',
            height: getResponsiveHeight(117),
          }}
          placeholderTextColor={'rgba(204,204,204,0.8)'}
          placeholderStyle={{ fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14) }}
          onFocus={() => {setAvoidanceOffset(-120)}}
          keyboardAppearance="dark"
        />
      </View>
      <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
        {messageError &&
          <>
            <EcoWarning />
            <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>Please enter a message</Text>
          </>
        }
      </View>

      <View style={{ marginTop: getResponsiveHeight(30), marginBottom: getResponsiveHeight(36) }}>
        <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
          <TouchableOpacity
            disabled={
              !issueSelectedApp.length || !issueSubject.length || !issueMessage.length || !issueCategory.length
            }
            style={
              !issueSelectedApp.length || !issueSubject.length || !issueMessage.length || !issueCategory.length ?
                {
                  ...styles.grayButton,
                  alignItems: 'center',
                  ...fullPageButtonDimentions,
                  backgroundColor: '#3f3f3f',
                  width: getResponsiveWidth(358),
                  borderRadius: 7,
                }
              : {
                  ...styles.blueButton,
                  alignItems: 'center',
                  ...fullPageButtonDimentions,
                  width: getResponsiveWidth(358),
                  borderRadius: 7,
                }
            }
            onPress={() => {
              handleSendSupportTicket();
            }}
          >
            <Text
              style={{
                ...styles.buttonText,
                color:
                  (
                    !issueSelectedApp.length ||
                    !issueSubject.length ||
                    !issueMessage.length ||
                    !issueCategory.length
                  ) ?
                    '#727272'
                  : '#F1F1F1',
              }}
            >
              Send
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SlideUp>
  );
};

export default SupportPage;
