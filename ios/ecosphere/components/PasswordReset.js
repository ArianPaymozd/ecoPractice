import { Button, Text, TextInput, View, StyleSheet, TouchableOpacity, KeyboardAvoidingView } from 'react-native';
import { useGlobalState } from '../Context';
import { useState } from 'react';
import { gridArea } from '../../layoutHelpers';
import Config from '../../Config';
import { useUniversalState } from '../../Context';

const PasswordReset = ({ visible, setVisible }) => {
  if (!visible) return;
  const { deviceHeight, deviceWidth } = useGlobalState();
  const { setPopupMsgState, setClearPopupState } = useUniversalState();
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');
  const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

  const modalStyle = {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    bottom: 0,
    right: 0,
    height: deviceHeight / 4,
    width: deviceWidth,
    backgroundColor: '#37393d',
    borderRadius: 6,
    padding: 10,
    boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
    zIndex: 2,
  };

  const handleSendEmail = async () => {
    const sentData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/reset-link`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        userEmail: email.toLowerCase(),
      }),
    });
    if (sentData.ok) {
      setSent(true);
    } else {
      console.log('FAILED');
      setPopupMsgState({ message: `Error: Invalid Email`, success: false });
      setClearPopupState(true);
    }
  };

  return (
    <>
      {!sent ?
        <KeyboardAvoidingView
          style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={{ ...gridArea(844, 9, [503, 0, 844, 9]), ...styles.modal }}>
            <Text style={styles.headerText}>Forgot password?</Text>
            <Text style={styles.bodyText}>
              Please enter the email associated with your account below to begin the recovery process.
            </Text>
            <TextInput
              placeholder='Enter email address'
              placeholderTextColor={'#CCCCCC'}
              style={{ ...styles.inputBox, ...styles.inputText }}
              value={email}
              onChangeText={setEmail}
            />
            {/* <Button title='Cancel' onPress={() => setVisible(false)} />
            <Button title='Send' onPress={() => handleSendEmail()} /> */}
            <KeyboardAvoidingView
              style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 56 }}
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
              <TouchableOpacity
                onPress={() => setVisible(false)}
                style={{
                  ...styles.modalButton,
                  width: deviceWidth / 2 - 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ ...styles.buttonText }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleSendEmail()}
                style={{
                  ...styles.modalButton,
                  backgroundColor: '#76b1cc',
                  width: deviceWidth / 2 - 24,
                }}
              >
                <Text style={{ ...styles.buttonText }}>Send</Text>
              </TouchableOpacity>
            </KeyboardAvoidingView>
          </View>
        </KeyboardAvoidingView>
      : <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }}>
          <View style={{...gridArea(844, 9, [304, 1, 594, 8])}}>
            <View style={{ ...styles.popup }}>
              <Text style={styles.popupHeaderText}>Reset Link Sent</Text>
              <Text style={styles.popupBodyText}>
                We've sent an email to{' '}
                <Text style={{ fontSize: 13, color: '#f1f1f1', fontFamily: 'Poppins-SemiBold' }}>{email}</Text> with
                instructions on how to reset your password.
              </Text>
              {/* <Button title='Return' onPress={() => setVisible(false)} /> */}
              <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <TouchableOpacity
                  style={{
                    ...styles.modalButton,
                    marginTop: 56,
                    backgroundColor: '#76b1cc',
                    width: deviceWidth / 2 - 40,
                  }}
                  onPress={() => {
                    setVisible(false);
                  }}
                >
                  <Text style={{ ...styles.buttonText }}>Return</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: '#1E1E1E',
    zIndex: 2,
    borderRadius: 7,
  },
  headerText: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
    marginTop: 12,
  },
  popupHeaderText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
    marginTop: 8,
  },
  bodyText: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#CCCCCC',
    marginTop: 16,
  },
  popupBodyText: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#CCCCCC',
    marginTop: 16,
  },
  inputBox: {
    marginTop: 32,
    borderColor: 'rgba(204, 204, 204, 0.60)',
    borderWidth: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 9,
    width: '99%',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  buttonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  inputText: {
    color: '#f1f1f1',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
  },

  modalButton: {
    height: 46,
    backgroundColor: '#3f3f3f',
    borderRadius: 99999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PasswordReset;
