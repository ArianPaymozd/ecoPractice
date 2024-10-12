import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput,
  KeyboardAvoidingView,
} from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

const LoadVersion = ({useModalHelpers}) => {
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
    showLoadVersion, setShowLoadVersion,



    handleRename,
    handleLoadVersion,


    styles,
  } = useModalHelpers

  return (
    <KeyboardAvoidingView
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
      behavior='padding'
      keyboardVerticalOffset={getResponsiveHeight(-200)}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          borderRadius: 7, 
          width: getResponsiveWidth(358),
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}>

          <Text style={{
            ...styles.headerText,
            marginBottom: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(16),
          }}>
            Load in different version?
          </Text>

          <Text style={{
            ...styles.description,
            color: '#CCCCCC',
            fontSize: getResponsiveHeight(13),
            marginBottom: getResponsiveHeight(16),
          }}>
            Would you like to reload a different document version onto your current one? Doing so overwrites your current canvas. Edits saved previously can be found under “Version Control”.
          </Text>

          <View style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(52),
            justifyContent: 'space-between',
          }}>
            <TouchableOpacity 
              onPress={() => setShowLoadVersion(false)}
              style={{
                ...styles.cancelButton,
                width: getResponsiveWidth(155),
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
              onPress={ () => {handleLoadVersion()}}
              style={{
                ...styles.fillButton,
                width: getResponsiveWidth(155),
                paddingVertical: getResponsiveHeight(10),
                backgroundColor: '#76b1cc',
              }}>
              <Text style={{
              ...styles.headerText, 
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Bold',
            }}>
                Load
              </Text>
            </TouchableOpacity>
          </View>

      </View>
    </KeyboardAvoidingView>
  )
}

export default LoadVersion