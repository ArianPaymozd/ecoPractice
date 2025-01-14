import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput,
  KeyboardAvoidingView,
 } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoButton from "../../../../ecoUI/EcoButton"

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
      }}
      behavior='padding'
      keyboardVerticalOffset={getResponsiveHeight(-120)}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          width: deviceWidth - 32,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
          borderRadius: 7
        }}>

          <Text style={{
            ...styles.headerText,
            fontSize: getResponsiveHeight(16),
            marginBottom: getResponsiveHeight(16),
          }}>
            New Template
          </Text>

          <Text style={{
            ...styles.subText,
            fontSize: getResponsiveHeight(13),
            marginBottom: getResponsiveHeight(52),
          }}>
            Enter a name for your new template below:
          </Text>

          <Text style={{
            ...styles.whiteText,
            fontSize: getResponsiveHeight(12.5),
            marginBottom: getResponsiveHeight(16),
            color: '#ededed',
          }}>Template Name</Text>
          <TextInput 
            placeholder="Enter template name"
            placeholderTextColor= '#cccccc'
            value = {newDocName}
            onChangeText={setNewDocName}
            style={{
              borderBottomColor: '#717171',
              borderBottomWidth: 1.5,
              paddingBottom: getResponsiveHeight(8),
              ...styles.subText,
              fontSize: getResponsiveHeight(14),
              color: '#f1f1f1',
            }}
          />

          <View style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(52),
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

      </View>
    </KeyboardAvoidingView>
  )
}

export default BlankTemplate