import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useGlobalState } from '../../../Context';
import EcoButton from '../../../../ecoUI/EcoButton';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { useUniversalState } from '../../../../Context';
import Popup from '../../../../ecoUI/Popup';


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
    <Popup 
      title={'Account Disabled'}
      subtext={'Reactivate account by following the prompt below'}
      width={isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(358)}

    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <EcoButton 
          subtext={'Return to Login'}
          color={'#76B1CC'}
          width={isTablet ? getResponsiveTabletWidth(151) : getResponsiveWidth(155)}
          onPress={() => setAccountDisabled(false)}
        />
        <EcoButton 
          subtext={'Reactivate'}
          color={'#3F3F3F'}
          onPress={() => handleReactivate()}
          width={isTablet ? getResponsiveTabletWidth(151) : getResponsiveWidth(155)}
        />
      </View>
    </Popup>
  );
};


export default AccountDisabled;
