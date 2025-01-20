import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput,
  KeyboardAvoidingView,
 } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoButton from "../../../../ecoUI/EcoButton"
import PopupInputVer from "../../../../ecoUI/PopupInputVer"

const BlankTemplate = ({useTemplateHelpers, useCreateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState()

  const {
    setShowBlankTemplate,
    newDocName, setNewDocName, 



    handleCreateDoc,
    

    styles,
  } = useTemplateHelpers

  const {
    setShowCanvas, 
    setShowTemplatePage
  } = useCreateHelpers
  

  return (
    <PopupInputVer
      title='New Form'
      subtext='Enter a name for your new form below:'
      inputTitle='Form Name'
      placeholder='Enter form name'
      value={newDocName}
      onChangeText={setNewDocName}
    >
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}>
        <EcoButton 
          subtext={'Cancel'}
          borderColor='#707070'
          border={true}
          onPress={() => setShowBlankTemplate(false)}
        />
        <EcoButton
          subtext='Create'
          disabled={newDocName.length === 0} 
          onPress={ () => {handleCreateDoc()}}
          color= {newDocName.length ? '#76B1CC' : '#3F3F3F'}
          textColor={newDocName.length ? '#f1f1f1' : '#727272'}
        />
      </View>
    </PopupInputVer>
  )
}

export default BlankTemplate