import { Text, TouchableOpacity, View, StyleSheet } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoButton from "../../../../ecoUI/EcoButton"

const ClearTags = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,



    setPopupMsgState,
    setClearPopupState
  } = useUniversalState()

  const {
    modalDoc,
    setShowClearTagsPopup,
    setTagList,



    handleClearTags,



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
            Clear Tags
          </Text>

          <Text style={{
            ...styles.description,
            fontSize: getResponsiveHeight(13),
            marginBottom: getResponsiveHeight(52),
          }}>
            Are you sure you want to clear all your tags from {" "}
            <Text style={{
              ...styles.headerText, 
              fontSize: getResponsiveHeight(13),
            }}>
              {modalDoc.formName}
            </Text>
            ?
          </Text>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
          <EcoButton 
            subtext={'Cancel'}
            borderColor='#707070'
            border={true}
            onPress={() => setShowClearTagsPopup(false)}
          />
          <EcoButton 
            subtext={'Clear Tags'}
            color={'#cf6679'}
            onPress={() => {
              handleClearTags()
            }}
          />                                                        
        </View>   

      </View>
    </View>
  )

}

export default ClearTags;