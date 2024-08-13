import { Text, View } from "react-native"
import { useUniversalState } from "../../../Context"

const ConsumeForm = () => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1E1E1E",
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: 'Poppins-Bold',
          color: 'white',
        }}
      >
        COMSUME FORM
      </Text>
    </View>
  )
}

export default ConsumeForm