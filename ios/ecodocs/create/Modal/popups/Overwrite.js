import { Text, TouchableOpacity, View, StyleSheet} from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

const Overwrite = ({useModalHelpers, useCreateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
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
          <TouchableOpacity 
            onPress={() => setShowOverwrite(false)}
            style={{
              ...styles.cancelButton, 
              width: getResponsiveWidth(155),
              paddingVertical: getResponsiveHeight(10),
            }}
          >
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
          onPress={() =>{setShowOverwrite(false); handleSelectDocument()}}
          style={{
            ...styles.fillButton,
            width: getResponsiveWidth(155),
            paddingVertical: getResponsiveHeight(10),
          }}>
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Overwrite
            </Text>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  )
}


export default Overwrite