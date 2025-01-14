import { Text, TextInput, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { gridArea } from '../../../../layoutHelpers';
import Config from '../../../../Config';
import { useUniversalState } from '../../../../Context';
import SlideUp from '../../../../universalComponents/SlideUp';
import EcoButton from '../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../ecoUI/PopupInputVer';
import Popup from '../../../../ecoUI/Popup';

const PasswordReset = ({ useLoginHelpers }) => {
  const { 
    resettingPassword, setResetingPassword,
    sent, setSent,
    email, setEmail,



    lowercaseResetEmail,



    handleSendEmail,
  } = useLoginHelpers;
  const { 
    deviceWidth, 
    setPopupMsgState, 
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet,
  } = useUniversalState();


  return (
    <>
      {!sent &&
        <PopupInputVer
          title='Forgot password?'
          subtext='Please enter the email associated with your account below to begin the recovery process.'
          inputTitle='Email Address'
          placeholder={'Enter email address'}
          value={email}
          onChangeText={lowercaseResetEmail}
        >
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
            <EcoButton
              subtext='Cancel'
              borderColor='#707070'
              border={true}
              onPress={() => setResetingPassword(false)}
            />
            <EcoButton
              subtext='Send'
              color= {email.length ? '#76B1CC' : '#3F3F3F'}
              textColor={email.length ? '#f1f1f1' : '#727272'}
              disabled={!email.length}
              onPress={() => handleSendEmail()}
            />
          </View>
        </PopupInputVer>
      }
      {sent && (
        <Popup 
          title='Reset Link Sent'
          subtext={`We've sent an email to ${email} with instructions on how to reset your password.`}
        >
          <View style={{
            flexDirection: 'row',
            justifyContent: 'center',
          }}>
            <EcoButton
              subtext='Return'
              color= '#76B1CC'
              onPress={() => {
                setSent(false)
                setResetingPassword(false);
                setEmail('');
              }}
              width={isTablet ? 162 : 171}
            />
          </View>
        </Popup>
      )}
    </>
  );
};

export default PasswordReset;
