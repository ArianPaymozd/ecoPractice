import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

const BlankTemplate = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowBlankTemplate,
  } = useTemplateHelpers
  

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
        backgroundColor: '#1E1E1E',
      }}
    >
      <TouchableOpacity
        onPress={() => setShowBlankTemplate(false)}
      >
        <Text
          style={{
            color: 'white',
            fontSize: getResponsiveWidth(30),
          }}
        >
          BACK
        </Text>
      </TouchableOpacity>
      <Text
        style={{
          color: 'white',
          fontSize: getResponsiveWidth(50),
        }}
      >
        BLANK TEMPLATE
      </Text>
    </View>
  )
}

export default BlankTemplate