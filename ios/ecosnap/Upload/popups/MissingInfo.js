import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import EcoCloseOffline from '../../../assets/EcoCloseOffline.svg';
import { useUniversalState } from "../../../Context";

const MissingInfo = ({useUploadHelpers}) => {
  const {
    showMissingInfoPopup, setShowMissingInfoPopup,
    selectedStation,
  } = useUploadHelpers

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  return (
    <View
      style={{
        height: getResponsiveHeight(selectedStation.numDirections > 1 || selectedStation.oneOff === true ? 112 : 92),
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
        numberOfLines={selectedStation.numDirections > 1 || selectedStation.oneOff === true ? 4 : 3}
        style={{
          ...styles.popupText,
          height: getResponsiveHeight(selectedStation.numDirections > 1 || selectedStation.oneOff === true ? 80 : 60),
          width: getResponsiveWidth(288),
          fontSize: getResponsiveHeight(13),
        }}
      >
        {selectedStation.numDirections > 1 || selectedStation.oneOff === true
        ? "You’re missing some info! Reupload your photos and help keep your photo information accurate by filling out the information above."
        : "Bearing angle not detected. Proceed to upload photo without bearing angle or go back and retry."}
      </Text>
      <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(selectedStation.numDirections > 1 || selectedStation.oneOff === true ? 28 : 18),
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