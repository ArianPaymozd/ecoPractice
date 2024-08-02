import { Text, View } from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import useInitialLoadingHelpers from "./useInitialLoadingHelpers"

const InitialLoading = ({useCreateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  const {
    showLoading
  } = useGlobalState()

  const helpers = useInitialLoadingHelpers(useCreateHelpers)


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
        zIndex: 30,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: getResponsiveWidth(50),
        }}
      >
        Loading...
      </Text>
    </View>
  )
}

export default InitialLoading