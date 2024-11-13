import { Text, TouchableOpacity, View, StyleSheet} from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

const Archive = ({useModalHelpers, useCreateHelpers}) => {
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
    modalDoc,
    setShowArchive,


    handleArchive,
    handleLeaveCanvas,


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
          Archive Document
        </Text>

        <Text style={{
          ...styles.description,
          fontSize: getResponsiveHeight(13),
          marginBottom: getResponsiveHeight(52),
        }}>
          Are you sure you want to archive{' '}

          <Text style={{
            fontFamily: 'Poppins-SemiBold',
          }}>
            {modalDoc.formName}
          </Text>
          
          ? This action will move your document into EcoSphere{`’`}s archive. 
          You can access the archive on the main Projects page by selecting the trash icon on the top right. 
          {'\n\n'}
          Documents will be permanently deleted after 30 days of being archived.
        </Text>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity 
            onPress={() => setShowArchive(false)}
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
          onPress={() =>{{handleArchive(); handleLeaveCanvas()}}}
          style={{
            ...styles.fillButton,
            width: getResponsiveWidth(155),
            paddingVertical: getResponsiveHeight(10),
          }}>
            <Text style={{
              ...styles.buttonText,
              fontSize: getResponsiveHeight(13),
            }}>
              Archive
            </Text>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  )
}


export default Archive