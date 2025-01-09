import { Text, TextInput, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { gridArea } from '../../../../layoutHelpers';
import Config from '../../../../Config';
import { useUniversalState } from '../../../../Context';
import SlideUp from '../../../../universalComponents/SlideUp';
import EcoButton from '../../../../ecoUI/EcoButton';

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
  } = useUniversalState();


  return (
    <>
      {!sent &&
        <SlideUp toggler={setResetingPassword} padding={true} avoid={true}>
            <Text style={{...styles.headerText, marginTop: getResponsiveHeight(24), fontSize: getResponsiveHeight(18)}}>Forgot password?</Text>
            <Text style={{...styles.bodyText, marginTop: getResponsiveHeight(16), fontSize: getResponsiveHeight(13)}}>
              Please enter the email associated with your account below to begin the recovery process.
            </Text>
            <TextInput
              placeholder='Enter email address'
              placeholderTextColor={'#CCCCCC'}
              style={{ 
                ...styles.inputBox, 
                ...styles.inputText, 
                fontSize: getResponsiveHeight(14), 
                marginTop: getResponsiveHeight(40), 
                paddingVertical: getResponsiveHeight(16), 
                paddingHorizontal: getResponsiveWidth(24), 
                width: getResponsiveWidth(358),
               }}
              value={email}
              onChangeText={lowercaseResetEmail}
            />
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52), marginBottom: getResponsiveHeight(48) }}
            >
              <TouchableOpacity
                onPress={() => setResetingPassword(false)}
              >
                <EcoButton
                  subtext='Cancel'
                  color='#3f3f3f'
                  width={getResponsiveWidth(171)}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleSendEmail()}
              >
                <EcoButton
                  subtext='Send'
                  color='#76b1cc'
                  width={getResponsiveWidth(171)}
                />
              </TouchableOpacity>
            </View>
        </SlideUp>
      }
      {sent && 
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }}>
          <View style={{ ...gridArea(844, 9, [304, 1, 594, 8]) }}>
            <View style={{ ...styles.popup, paddingHorizontal: getResponsiveWidth(16), paddingVertical: getResponsiveHeight(24) }}>
              <Text style={{...styles.popupHeaderText, fontSize: getResponsiveHeight(16)}}>Reset Link Sent</Text>
              <Text style={{...styles.popupBodyText, fontSize: getResponsiveHeight(13), marginTop: getResponsiveHeight(16)}}>
                We've sent an email to{' '}
                <Text style={{ fontSize: getResponsiveHeight(13), color: '#f1f1f1', fontFamily: 'Poppins-SemiBold' }}>{email}</Text> with
                instructions on how to reset your password.
              </Text>
              {/* <Button title='Return' onPress={() => setResetingPassword(false)} /> */}
              <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <TouchableOpacity
                  onPress={() => {
                    setSent(false)
                    setResetingPassword(false);
                    setEmail('');
                  }}
                >
                    <EcoButton
                      subtext='Return'
                      color= '#76B1CC'
                      width={getResponsiveWidth(171)}
                    />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      }
    </>
  );
};

const styles = StyleSheet.create({
  modal: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#1E1E1E',
    borderRadius: 24,
    padding: 16,
    zIndex: 2,
  },
  popup: {
    backgroundColor: '#1E1E1E',
    zIndex: 2,
    borderRadius: 7,
  },
  headerText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  popupHeaderText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  bodyText: {
    fontFamily: 'Poppins-Regular',
    color: '#CCCCCC',
  },
  popupBodyText: {
    fontFamily: 'Poppins-Regular',
    color: '#CCCCCC',
  },
  inputBox: {
    borderColor: 'rgba(204, 204, 204, 0.60)',
    borderWidth: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 9,
  },
  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Regular',
  },

  modalButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PasswordReset;
