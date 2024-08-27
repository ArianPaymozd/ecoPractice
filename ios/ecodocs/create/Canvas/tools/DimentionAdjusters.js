import { TouchableOpacity } from "react-native"
import { useUniversalState } from "../../../../Context"

const DimentionAdjusters = ({useCanvasHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    adjustingDimensions, setAdjustingDimensions,
  } = useCanvasHelpers

  return (
    <>
      <TouchableOpacity
        style={{
          position: "absolute",
          left: getResponsiveWidth(-9),
          top: getResponsiveHeight(-9),
          height: getResponsiveHeight(18),
          width: getResponsiveWidth(18),
          backgroundColor: "#F1F1F1",
          borderColor: "#CCCCCC",
          borderWidth: 1,
          zIndex: 1,
          borderRadius: 50
        }}
        onPressIn={() => setAdjustingDimensions("TL")}
      />
      <TouchableOpacity
        style={{
          position: "absolute",
          right: getResponsiveWidth(-9),
          top: getResponsiveHeight(-9),
          height: getResponsiveHeight(18),
          width: getResponsiveWidth(18),
          backgroundColor: "#F1F1F1",
          borderColor: "#CCCCCC",
          borderWidth: 1,
          zIndex: 1,
          borderRadius: 50
        }}
        onPressIn={() => setAdjustingDimensions("TR")}
      />
      <TouchableOpacity
        style={{
          position: "absolute",
          left: getResponsiveWidth(-9),
          bottom: getResponsiveHeight(-9),
          height: getResponsiveHeight(18),
          width: getResponsiveWidth(18),
          backgroundColor: "#F1F1F1",
          borderColor: "#CCCCCC",
          borderWidth: 1,
          zIndex: 1,
          borderRadius: 50
        }}
        onPressIn={() => setAdjustingDimensions("BL")}
      />
      <TouchableOpacity
        style={{
          position: "absolute",
          right: getResponsiveWidth(-9),
          bottom: getResponsiveHeight(-9),
          height: getResponsiveHeight(18),
          width: getResponsiveWidth(18),
          backgroundColor: "#F1F1F1",
          borderColor: "#CCCCCC",
          borderWidth: 1,
          zIndex: 1,
          borderRadius: 50
        }}
        onPressIn={() => setAdjustingDimensions("BR")}
      />
    </>
  )
}

export default DimentionAdjusters