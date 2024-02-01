import { Button, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useGlobalState } from '../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { gridArea } from '../../layoutHelpers';

import { useUniversalState } from '../../Context';

import EcoBack from '../assets/icons/EcoBack.svg';
import Config from '../../Config';

const AccountDisabled = ({ visible, setVisible, handleLogin, password }) => {
  if (!visible) return;
  const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
  const { deviceHeight, deviceWidth } = useGlobalState();
  const { userEmail, setPopupMsgState, setClearPopupState } = useUniversalState();

  const handleReactivate = async () => {
    try {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/disable`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: userEmail.toLowerCase(),
          password: password,
          status: false,
        }),
      });
      setPopupMsgState({ message: 'Success: Your account has been reactivated.', success: true });
      setClearPopupState(true);
      await handleLogin();
      setVisible(false);
    } catch (error) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
    }
  };

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }}>
      <View style={{ ...gridArea(844, 9, [494, 0, 844, 9]), backgroundColor: '#1E1E1E', borderRadius: 24 }}>
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
          <View style={{ flexDirection: 'row', marginTop: 32, alignItems: 'center' }}>
            <TouchableOpacity onPress={() => setVisible(false)}>
              <EcoBack />
            </TouchableOpacity>
            <Text style={{ ...styles.headerText }}>Account Disabled</Text>
          </View>
          <Text style={{ ...styles.bodyText }}>Reactivate account by following the prompt below</Text>
          <TouchableOpacity
            style={{ ...styles.modalBtn, backgroundColor: '#76B1CC' }}
            onPress={() => setVisible(false)}
          >
            <Text style={{ ...styles.btnText }}>Return to Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ ...styles.modalBtn, backgroundColor: '#3F3F3F' }}
            onPress={() => handleReactivate()}
          >
            <Text style={{ ...styles.btnText }}>Reactivate Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    marginLeft: 16,
  },
  bodyText: {
    color: '#CCCCCC',
    fontFamily: 'Poppins-Regular',
    marginLeft: 30,
    marginTop: 8,
    marginBottom: 28,
  },
  modalBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderRadius: 50,
    marginTop: 24,
  },
  btnText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
});

export default AccountDisabled;
