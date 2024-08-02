import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

const TemplateTypeSelection = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  
  const {
    showDocUpload, setShowDocUpload,
    showTemplateList, setShowTemplateList,
    showBlankTemplate, setShowBlankTemplate,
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
        onPress={() => setShowDocUpload(true)}
      >
        <Text>
          Upload new doc
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setShowTemplateList(true)}
      >
        <Text>
          Templates
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setShowBlankTemplate(true)}
      >
        <Text>
          Blank Template
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default TemplateTypeSelection