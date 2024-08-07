import { Text, TouchableOpacity, View, TextInput } from "react-native"
import { useUniversalState } from "../../../../Context"

const BlankTemplate = ({useTemplateHelpers, useCreateHelpers}) => {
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
            <TouchableOpacity onPress={() => setShowBlankTemplate(false)}>
              <Text>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity disable ={newDocName.length === 0} onPress={ () => {setShowCanvas(true); setshowTemplatePage(false)}}>
            <Text>Create</Text>
            </TouchableOpacity>
          </View>

      </View>
    </View>
  )
}

export default BlankTemplate