import { useGlobalState } from '../Context';
import { View, StyleSheet, Text, Image } from 'react-native';
import { useUniversalState } from '../../Context';
import useOpeningHelpers from './useHelpersTemplate';

const Opening = () => {
  const {
    setLeaving,
    setShowMainNav,
  } = useGlobalState();

  const helpers = useOpeningHelpers();
  const {
    loadState,
  } = helpers;

  const {
    getResponsiveWidth,
    getResponsiveHeight,
    deviceHeight,
    deviceWidth,
  } = useUniversalState();



  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "#171717",
        zIndex: 30,
      }}
    >
    </View>
  );
};

const styles = StyleSheet.create({
  grayCircle: {
    borderRadius: 99999,
    borderColor: '#cccccc',
    borderWidth: 1.75,
  },

  buttonText: {
    fontFamily: 'Poppins-Medium',
    color: '#cccccc',
  },

  cameraButton: {
    borderRadius: 99999,
  },
});

export default Opening;
