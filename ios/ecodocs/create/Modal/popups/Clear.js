import { Text, TouchableOpacity, View, StyleSheet } from "react-native"
import { useUniversalState } from "../../../../Context"

const Clear = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,



    setPopupMsgState,
    setClearPopupState
  } = useUniversalState()

  const {
    setShowClearPopup,
    setTagList,



    styles,
  } = useModalHelpers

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
          width: deviceWidth - 32,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
          borderRadius: 7, 
        }}>
          <Text style={{
            ...styles.headerText,
            fontSize: getResponsiveHeight(16),
            marginBottom: getResponsiveHeight(16),
          }}>
            Clear Tags
          </Text>

          <Text style={{
            ...styles.description,
            fontSize: getResponsiveHeight(13),
            marginBottom: getResponsiveHeight(52),
          }}>
            Are you sure you want to clear all your tags from? 
            <Text style={{
              ...styles.headerText, 
              fontSize: getResponsiveHeight(13),
            }}>
              [PROJECT NAME]
            </Text>
          </Text>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity 
            onPress={() => setShowClearPopup(false)}
            style={{
              ...styles.cancelButton, 
              width: getResponsiveWidth((deviceWidth/2) - 44),
              paddingVertical: getResponsiveHeight(10),
            }}>
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => {
              setTagList([]); 
              setShowClearPopup(false);
              setPopupMsgState({ message: `Tags cleared!`, success: true });
              setClearPopupState(true);
            }}
            style={{
              ...styles.fillButton,
              width: getResponsiveWidth((deviceWidth/2) - 44),
              paddingVertical: getResponsiveHeight(10),
            }}>
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Clear
            </Text>                                                                        
          </TouchableOpacity>                                                           
        </View>   

      </View>
    </View>
  )

}

export default Clear;