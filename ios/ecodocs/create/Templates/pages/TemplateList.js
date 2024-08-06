import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

const TemplateList = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowTemplateList,
    orgTemplates,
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
      onPress={() => setShowTemplateList(false)}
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
    {
      orgTemplates.map((template, index) => {
        return (
          <TouchableOpacity
            key={index}
          >
            <Text
              style={{
                color: 'white',
                fontSize: getResponsiveWidth(50),
              }}
            >
              {template.templateName}
            </Text>
          </TouchableOpacity>
        )
      })
    }
    </View>
  )
}

export default TemplateList