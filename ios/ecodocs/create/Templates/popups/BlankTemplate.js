import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput,
  KeyboardAvoidingView,
 } from "react-native"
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
            <TouchableOpacity 
              onPress={() => setShowBlankTemplate(false)}
              style={{
                ...styles.cancelButton,
                width: getResponsiveWidth((deviceWidth/2) - 48),
                paddingVertical: getResponsiveHeight(10),
              }}>

              <Text style={{
                ...styles.headerText, 
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Bold',
              }}>
                Cancel
              </Text>

            </TouchableOpacity>

            <TouchableOpacity 
              disabled={newDocName.length === 0} 
              onPress={ () => {handleCreateDoc()}}
              style={{
                ...styles.fillButton,
                backgroundColor: newDocName.length === 0 ? '#3f3f3f' : '#76B1CC',
                width: getResponsiveWidth((deviceWidth/2) - 48),
                paddingVertical: getResponsiveHeight(10),
              }}>
            <Text style={{
              ...styles.headerText, 
              color: newDocName.length === 0 ? '#727272' : '#f1f1f1',
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Bold',
            }}>
              Create
            </Text>
            </TouchableOpacity>
          </View>

      </View>
    </KeyboardAvoidingView>
  )
}

export default BlankTemplate