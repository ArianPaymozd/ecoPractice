import { useEffect } from 'react';
import { View, Text, StyleSheet, Keyboard } from 'react-native';
import { gridArea } from '../layoutHelpers';
import { useUniversalState } from '../Context';
import { useDispatch } from 'react-redux';
import { popupMsgCleared, replacePopupMsg } from '../slices/globalValuesSlice';

const PopupMessage = () => {
  const { 
    popupMsgState, 
    clearPopupState,
    isTablet, 
    getResponsiveHeight,
    getResponsiveWidth,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();

  const dispatch = useDispatch();

  useEffect(() => {
    if (clearPopupState) {
      let timer1 = setTimeout(() => {
        dispatch(replacePopupMsg({ message: '', success: null }));
        dispatch(popupMsgCleared());
      }, 2000);

      return () => {
        clearTimeout(timer1);
      };
    }
  }, [clearPopupState]);

  return (
    <>
      {popupMsgState.success !== null ?
        <View
          style={{
            ...gridArea(844, 9, Keyboard.isVisible() ? [448, 1, 496, 8] : [642, 1, 690, 8]),
            ...styles.popupContainer,
            backgroundColor: popupMsgState.success ? '#7DA632' : '#CF6679',
          }}
        >
          <Text style={{ ...styles.popupText }}>{popupMsgState.message}</Text>
        </View>
      : null}
    </>
  );
};

const styles = StyleSheet.create({
  popupContainer: {
    zIndex: 999999999999999,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  popupText: {
    color: '#F1F1F1',
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
  },
});

export default PopupMessage;
