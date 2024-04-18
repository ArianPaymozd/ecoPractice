import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../layoutHelpers';
import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';

const Leaving = ({useMainNavHelpers}) => {
  const {
    setLeaving,
  } = useGlobalState();

  const { 
    setAppState, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();

  const {
    styles
  } = useMainNavHelpers

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 999 }}>
      <View
        style={{
          ...gridArea(844, 9, [308, 1, 535, 8]),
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
          {/* <Button title="Cancel" onPress={() => setLeaving(false)} />
        <Button title="Leave" onPress={() => {
          setAppState(0);
          setProjectID("")
        }} /> */}
          <TouchableOpacity
            style={{
              ...styles.leavePopupCancel,
              width: getResponsiveWidth(155),
              paddingVertical: getResponsiveHeight(12),
            }}
            onPress={() => setLeaving(false)}
          >
            <Text style={{ ...styles.leavePopupBtnText, fontSize: getResponsiveHeight(14) }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              ...styles.leavePopupBtn,
              width: getResponsiveWidth(155),
              paddingVertical: getResponsiveHeight(12),
            }}
            onPress={() => {
              setAppState(0);
            }}
          >
            <Text style={{ ...styles.leavePopupBtnText, fontSize: getResponsiveHeight(14) }}>Leave</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};


export default Leaving;
