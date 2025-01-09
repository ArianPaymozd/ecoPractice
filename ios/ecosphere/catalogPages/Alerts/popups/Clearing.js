import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoButton from '../../../../ecoUI/EcoButton';


const Clearing = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    setClearing,



    
    handleClearAll,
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
          backgroundColor: '#1E1E1E',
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
          Clear All Requests
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(13.5),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Are you sure you want to clear all current requests? Doing so will require new requests for future merge
          or copy attempts.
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
          <TouchableOpacity
            onPress={() => {
              setClearing(false);
              setShowMainNav(true);
            }}
          >
            <EcoButton 
              subtext={'Cancel'}
              borderColor='#707070'
              border={true}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleClearAll();
            }}
          >              
          <EcoButton 
            subtext={'Clear All'}
            color={'#cf6679'}
          />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default Clearing;
