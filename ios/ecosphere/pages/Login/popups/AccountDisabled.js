import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useGlobalState } from '../../../Context';
import EcoButton from '../../../../ecoUI/EcoButton';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { useUniversalState } from '../../../../Context';


const AccountDisabled = ({useLoginHelpers}) => {
  const {accountDisabled, setAccountDisabled} = useGlobalState();
  const {
    isTablet,
    getResponsiveWidth,
    getResponsiveHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();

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
          <EcoButton 
            subtext={'Return to Login'}
            color={'#76B1CC'}
            width={isTablet ? getResponsiveTabletWidth(151) : getResponsiveWidth(358)}
            onPress={() => setAccountDisabled(false)}
          />
          <EcoButton 
            subtext={'Reactivate Account'}
            color={'#3F3F3F'}
            onPress={() => handleReactivate()}
            width={isTablet ? getResponsiveTabletWidth(151) : getResponsiveWidth(358)}
          />
        </View>
      </View>
    </View>
  );
};


export default AccountDisabled;
