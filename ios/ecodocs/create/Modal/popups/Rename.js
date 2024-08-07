import { Text, TouchableOpacity, View, TextInput } from "react-native"
import { useUniversalState } from "../../../../Context"

const Rename = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowRename,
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

          <Text>Rename Document</Text>
          <Text>Document Name</Text>
          <TextInput 
            placeholder="Current Document Name"
          />

          <View>
            <TouchableOpacity onPress={() => setShowRename(false)}>
              <Text>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text>
                Rename
              </Text>
            </TouchableOpacity>
          </View>

      </View>
    </View>
  )
}

export default Rename