import { Image, Text, View } from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import useInitialLoadingHelpers from "./useInitialLoadingHelpers"
import EcoLogo from "../../assets/Eco-logo-short2.png"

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

  const {
    loadState, setLoadState,
  } = helpers


  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "#1E1E1E",
        zIndex: 30,
      }}
    >
      <Image 
        source={require('../../assets/Eco-logo-short2.png')} 
        style={{
          width: getResponsiveWidth(220),
          height: getResponsiveHeight(220),
          marginTop: getResponsiveHeight(244),
          marginLeft: getResponsiveWidth(100),
        }}
      />
      <View
        style={{
          width: getResponsiveWidth(326),
          height: getResponsiveHeight(20),
          marginLeft: getResponsiveWidth(32),
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${loadState}%`,
            backgroundColor: "#76B1CC",
          }}
        />
      </View>
      <Text
        style={{
          color: "#F1F1F1",
          fontSize: getResponsiveWidth(15),
          fontFamily: "Poppins-Regular",
          marginLeft: getResponsiveWidth(95),
          marginTop: getResponsiveHeight(88),
        }}
      >
        Switching to <Text style={{fontFamily: "Poppins-SemiBold"}}>EcoDocs™</Text> . . .
      </Text>
    </View>
  )
}

export default InitialLoading