import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import EcoButton from '../../../../ecoUI/EcoButton';

const Denying = ({useAlertHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    selectedRequest,
    setDenying,



    handleDenyRequest,
  } = useAlertHelpers


  return (
    <>
      <View
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          backgroundColor: 'rgba(0, 0, 0, 0.83)',
        }}
      />
      <View
        style={{
          ...gridArea(844, 9, [298, 1, 545, 8]),
          backgroundColor: '#171717',
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text
          style={{
            fontFamily: 'Poppins-SemiBold',
            fontSize: getResponsiveHeight(16),
            color: '#F1F1F1',
          }}
        >
          Deny Request
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(13.5),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Are you sure you want to deny{' '}
          <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>{selectedRequest.userName}’s</Text>{' '}
          request? Doing so will require a new request submittal for future merge attempts.
        </Text>
        <View
          style={{
            width: getResponsiveWidth(327),
            position: 'absolute',
            bottom: getResponsiveHeight(24),
            left: getResponsiveWidth(16),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <EcoButton 
            subtext={'Cancel'}
            borderColor='#707070'
            border={true}
            onPress={() => {
              setDenying(false);
            }}
          />
          <EcoButton 
            subtext={'Deny'}
            color={'#cf6679'}
            onPress={() => {
              handleDenyRequest();
            }}
          />
        </View>
      </View>
    </>
  );
};

export default Denying;
