import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../layoutHelpers';
import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';
import EcoButton from '../../../ecoUI/EcoButton';
import { useDispatch } from 'react-redux';
import { replaceAppState } from '../../../slices/globalValuesSlice';
import { replaceExports } from '../../slices/snapDataSlice';
import { replaceProjectID } from '../../../slices/globalDataSlice';

const Leaving = ({useMainNavHelpers}) => {
  const {
    setLeaving,
    curStation,
    setShowMainNav,
  } = useGlobalState();

  const { 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  
  const dispatch = useDispatch();

  const {
    styles
  } = useMainNavHelpers

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 999 }}>
      <View
        style={{
          ...gridArea(844, 9, [308, 1, 540, 8]),
          ...styles.leavePopup,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
          Leave EcoSnap
        </Text>
        <Text
          style={{
            ...styles.leavePopupBodyText,
            marginTop: getResponsiveHeight(20),
            fontSize: getResponsiveHeight(13),
          }}
        >
          Are you sure you want to leave<Text style={{ fontFamily: 'Poppins-SemiBold' }}> EcoSnap</Text>? You will
          return to <Text style={{ fontFamily: 'Poppins-SemiBold' }}>EcoSphere</Text>.
        </Text>
        <View style={{ marginTop: getResponsiveHeight(52), flexDirection: 'row', justifyContent: 'space-between' }}>
          <EcoButton 
              subtext={'Cancel'}
              borderColor='#707070'
              border={true}
              onPress={() => setLeaving(false)}
            />
          <EcoButton 
              subtext={'Leave'}
              color={'#cf6679'}
              onPress={() => {
                dispatch(replaceExports([]));
                curStation.projectName === 'Unsorted' && dispatch(replaceProjectID(''));
                dispatch(replaceAppState(0));
              }}
            />
        </View>
      </View>
    </View>
  );
};


export default Leaving;
