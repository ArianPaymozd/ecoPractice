import { Text, TouchableOpacity, View, StyleSheet} from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"
import EcoButton from "../../../../ecoUI/EcoButton"

const Overwrite = ({useModalHelpers, useCreateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState()

  const {
    docInfo,
  } = useGlobalState()

  const {
    setShowArchive,
    showOverwrite, setShowOverwrite,



    handleSelectDocument,
    handleArchive,


    styles,
  } = useModalHelpers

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
        zIndex: 35
      }}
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
          Overwrite Existing Content
        </Text>

        <Text style={{
          ...styles.description,
          color: '#CCCCCC',
          fontSize: getResponsiveHeight(13),
          marginBottom: getResponsiveHeight(52),
        }}>
          Uploading a document to a template containing content will clear it and replace it with the uploaded document. Are you sure you want to proceed?
        </Text>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
          <EcoButton 
            subtext={'Cancel'}
            borderColor='#707070'
            border={true}
            onPress={() => setShowOverwrite(false)}
          />
          <EcoButton 
            subtext={'Overwrite'}
            color={'#cf6679'}
            onPress={() =>{setShowOverwrite(false); handleSelectDocument()}}
          />
        </View>

      </View>
    </View>
  )
}


export default Overwrite