import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput,
  KeyboardAvoidingView,
} from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"
import EcoButton from "../../../../ecoUI/EcoButton"

const LoadVersion = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState()

  const {
    setShowRename,
    renamedDoc, setRenamedDoc,
    showLoadVersion, setShowLoadVersion,
    previewVersion,



    handleRename,
    handleLoadVersion,
    handleVersionSelection,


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
          backgroundColor: '#171717',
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
            <EcoButton 
              subtext={'Cancel'}
              borderColor='#707070'
              border={true}
              onPress={() => setShowLoadVersion(false)}
            />
            <EcoButton 
              subtext={'Load'}
              color={'#76b1cc'}
              onPress={ () => {handleLoadVersion(); handleVersionSelection(previewVersion)}}
            />
          </View>

      </View>
    </KeyboardAvoidingView>
  )
}

export default LoadVersion