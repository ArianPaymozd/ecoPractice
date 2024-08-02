import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

const Export = () => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()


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
        backgroundColor: '#1E1E1E',
        zIndex: 30,
      }}
    >
      <TouchableOpacity
        onPress={() => setShowExport(false)}
      >
        <Text
          style={{
            color: 'white',
            fontSize: getResponsiveWidth(30),
          }}
        >
          BACK
        </Text>
      </TouchableOpacity>
      <Text
        style={{
          color: 'white',
          fontSize: getResponsiveWidth(50),
        }}
      >
        Export
      </Text>
    </View>
  )
}

export default Export