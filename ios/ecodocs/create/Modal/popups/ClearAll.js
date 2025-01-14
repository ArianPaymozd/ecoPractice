import { Text, TouchableOpacity, View, StyleSheet } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"
import { useDispatch } from "react-redux"
import { replaceClearedElements, replaceElements } from "../../../slices/docsDataSlice"
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../slices/globalValuesSlice"

const ClearAll = ({useModalHelpers, useCreateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    elements,
    clearElements, setClearElements,
  } = useGlobalState()

  const {
    setShowClearAll,


    styles,
  } = useModalHelpers

  const {
    setShowModal
  } = useCreateHelpers

  const dispatch = useDispatch()

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.83)',
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 35
      }}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          width: getResponsiveWidth(358),
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
          borderRadius: 7, 
        }}>
          <Text style={{
            ...styles.headerText,
            fontSize: getResponsiveHeight(16),
            marginBottom: getResponsiveHeight(16),
          }}>
            Clear All
          </Text>

          <Text style={{
            ...styles.description,
            fontSize: getResponsiveHeight(13),
            marginBottom: getResponsiveHeight(52),
          }}>
            Are you sure you want to clear everything in your document?
          </Text>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity 
            onPress={() => setShowClearAll(false)}
            style={{
              ...styles.cancelButton, 
              width: getResponsiveWidth(155),
              paddingVertical: getResponsiveHeight(10),
            }}
          >
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => {
              dispatch(replaceClearedElements(elements));
              setClearElements(true);
              dispatch(replaceElements([]));
              setShowClearAll(false);
              setShowModal(false);
              dispatch(replacePopupMsg({ message: `Document cleared.`, success: true }));
              dispatch(triggerPopupMsgClear())
            }}
            style={{
              ...styles.fillButton,
              width: getResponsiveWidth(155),
              paddingVertical: getResponsiveHeight(10),
            }}
          >
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Clear All
            </Text>                                                                        
          </TouchableOpacity>                                                           
        </View>
      </View>
    </View>
  )
}

export default ClearAll;