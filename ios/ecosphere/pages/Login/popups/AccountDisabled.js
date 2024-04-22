import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useGlobalState } from '../../../Context';


import EcoBack from '../../../assets/icons/EcoBack.svg';

const AccountDisabled = ({useLoginHelpers}) => {
  const {accountDisabled, setAccountDisabled} = useGlobalState();
  if (!accountDisabled) return;
  const {
    handleReactivate,



    styles,
  } = useLoginHelpers

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }}>
      <View style={{ ...gridArea(844, 9, [494, 0, 844, 9]), backgroundColor: '#1E1E1E', borderRadius: 24 }}>
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
          <View style={{ flexDirection: 'row', marginTop: 32, alignItems: 'center' }}>
            <TouchableOpacity onPress={() => setAccountDisabled(false)}>
              <EcoBack />
            </TouchableOpacity>
            <Text style={{ ...styles.headerText }}>Account Disabled</Text>
          </View>
          <Text style={{ ...styles.bodyText }}>Reactivate account by following the prompt below</Text>
          <TouchableOpacity
            style={{ ...styles.modalBtn, backgroundColor: '#76B1CC' }}
            onPress={() => setAccountDisabled(false)}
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


export default AccountDisabled;
