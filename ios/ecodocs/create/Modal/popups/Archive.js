import { Text, TouchableOpacity, View} from "react-native"
import { useUniversalState } from "../../../../Context"

const Archive = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowArchive,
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
        zIndex: 99999
      }}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}>
        
        <Text>Archive Document</Text>
        <Text>Are you sure you want to archive PLACEHOLDER? This action will move your document into EcoSphere${`’`}s archive. 
          You can access the archive on the main Projects page by selecting the trash icon on the top right. 
          Documents will be permanently deleted within 30 days of being archived.</Text>

        <View>
          <TouchableOpacity onPress={() => setShowArchive(false)}>
            <Text>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Archive
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  )
}

export default Archive