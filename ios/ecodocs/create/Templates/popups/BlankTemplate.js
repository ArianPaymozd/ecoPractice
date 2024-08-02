import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { TextInput } from "react-native-gesture-handler"
import useCreateHelpers from "../../useCreateHelpers"

const BlankTemplate = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowBlankTemplate,
    newDocName, setNewDocName, 
  } = useTemplateHelpers

  const {
    setShowCanvas, 
    setshowTemplatePage
  } = useCreateHelpers
  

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
      }}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}>

          <Text>New Document</Text>
          <Text>Enter a name for your new document below:</Text>
          <Text>Document Name</Text>
          <TextInput 
            placeholder="Enter document name"
            value = {newDocName}
            onChangeText={setNewDocName}
          />

          <View>
            <TouchableOpacity onPress={() => setShowBlankTemplate(false)}>Cancel</TouchableOpacity>
            <TouchableOpacity disable ={newDocName.length === 0} onPress={ () => {setShowCanvas(true); setshowTemplatePage(false)}}>Create</TouchableOpacity>
          </View>

      </View>
    </View>
  )
}

export default BlankTemplate