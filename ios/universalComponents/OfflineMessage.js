import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { gridArea } from '../layoutHelpers';
import { useUniversalState } from '../Context';
import EcoCloseOffline from '../assets/EcoCloseOffline.svg';
import { useDispatch } from 'react-redux';
import { closeOfflinePopup, hideOfflineMessage } from '../slices/globalValuesSlice';

const OfflineMessage = () => {
  const { showOfflineMessage, getResponsiveHeight, getResponsiveWidth } =
    useUniversalState();
  const dispatch = useDispatch()
  return (
    <>
      {showOfflineMessage ?
        <View
          style={{
            ...gridArea(844, 9, [700, 1, 772, 8]),
            ...styles.popupContainer,
            backgroundColor: '#434343',
            paddingHorizontal: getResponsiveWidth(16),
            paddingVertical: getResponsiveHeight(16),
            flexDirection: 'row',
          }}
        >
          <Text
            numberOfLines={2}
            style={{
              ...styles.popupText,
              height: getResponsiveHeight(40),
              width: getResponsiveWidth(288),
              fontSize: getResponsiveHeight(13),
            }}
          >
            No internet connection. Entering offline mode. Your changes will be saved locally.
          </Text>
          <TouchableOpacity
            style={{
              marginTop: getResponsiveHeight(9),
              marginLeft: getResponsiveWidth(16),
            }}
            onPress={() => {
              dispatch(hideOfflineMessage());
              dispatch(closeOfflinePopup());
            }}
          >
            <EcoCloseOffline />
          </TouchableOpacity>
        </View>
      : null}
    </>
  );
};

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

export default OfflineMessage;
