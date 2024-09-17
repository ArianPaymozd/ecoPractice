import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import EcoCloseOffline from '../../../assets/EcoCloseOffline.svg';
import { useUniversalState } from "../../../Context";

const MissingInfo = ({useUploadHelpers}) => {
  const {
    showMissingInfoPopup, setShowMissingInfoPopup,
  } = useUploadHelpers

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  return (
    <View
      style={{
        height: getResponsiveHeight(92),
        width: getResponsiveWidth(358),
        position: 'absolute',
        top: getResponsiveHeight(708),
        left: getResponsiveWidth(16),
        ...styles.popupContainer,
        backgroundColor: '#434343',
        paddingHorizontal: getResponsiveWidth(16),
        paddingVertical: getResponsiveHeight(16),
        flexDirection: 'row',
      }}
    >
      <Text
        numberOfLines={3}
        style={{
          ...styles.popupText,
          height: getResponsiveHeight(60),
          width: getResponsiveWidth(288),
          fontSize: getResponsiveHeight(13),
        }}
      >
        You’re missing some info! Help keep your photo information accurate by filling out the information above.
      </Text>
      <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(18),
          marginLeft: getResponsiveWidth(16),
        }}
        onPress={() => {
          setShowMissingInfoPopup(false);
        }}
      >
        <EcoCloseOffline />
      </TouchableOpacity>
    </View>
  )
}


const styles = StyleSheet.create({
  popupContainer: {
    zIndex: 999999999999999,
    borderRadius: 8,
  },
  popupText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default MissingInfo;