import { Text, TouchableOpacity, View, TextInput } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

const Rename = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    docInfo, setDocInfo
  } = useGlobalState()

  const {
    setShowRename,
    renamedDoc, setRenamedDoc,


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
          borderRadius: 7, 
          width: deviceWidth - 32,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}>

          <Text style={{
            ...styles.headerText,
            marginBottom: getResponsiveHeight(40),
            fontSize: getResponsiveHeight(16),
          }}>
            Rename Document
          </Text>

          <Text style={{
            ...styles.question,
            fontSize: getResponsiveHeight(12.5),
            marginBottom: getResponsiveHeight(16),
          }}>
            Document Name
          </Text>
          
          <TextInput 
            placeholder={docInfo.formName}
            placeholderTextColor= '#cccccc'
            value = {renamedDoc}
            onChangeText={setRenamedDoc}
            style={{
              borderBottomColor: '#717171',
              borderBottomWidth: 1.5,
              paddingBottom: getResponsiveHeight(8),
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(14),
              color: '#f1f1f1',
            }}
          />

          <View style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(52),
            justifyContent: 'space-between',
          }}>
            <TouchableOpacity 
              onPress={() => setShowRename(false)}
              style={{
                ...styles.cancelButton,
                width: getResponsiveWidth((deviceWidth/2) - 44),
                paddingVertical: getResponsiveHeight(10),
              }}
            >
              <Text style={{
                ...styles.headerText, 
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Bold',
              }}>
                Cancel
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              numberOfLines={1}
              onPress={ () => {}}
              style={{
                ...styles.fillButton,
                width: getResponsiveWidth((deviceWidth/2) - 44),
                paddingVertical: getResponsiveHeight(10),
                backgroundColor: '#76b1cc',
              }}>
              <Text style={{
              ...styles.headerText, 
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Bold',
            }}>
                Rename
              </Text>
            </TouchableOpacity>
          </View>

      </View>
    </View>
  )
}

export default Rename