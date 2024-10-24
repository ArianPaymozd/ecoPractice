import { TouchableOpacity } from "react-native"
import { useUniversalState } from "../../../../Context"

const DimentionAdjusters = ({useDrawHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    invalid,
    adjustingDimensions, setAdjustingDimensions,
  } = useDrawHelpers

  return (
    <>
      <TouchableOpacity
        pressRetentionOffset={10}
        
        style={{
          position: "absolute",
          left: getResponsiveWidth(0),
          top: getResponsiveHeight(0),
          height: 2.5,
          width: "100%",
          backgroundColor: invalid ? "red" : "#3D97DB",
          zIndex: 1,
        }}
        onPressIn={() => setAdjustingDimensions("T")}
      />
      <TouchableOpacity
        pressRetentionOffset={10}
        style={{
          position: "absolute",
          left: getResponsiveWidth(0),
          bottom: getResponsiveHeight(0),
          height: 2.5,
          width: "100%",
          backgroundColor: invalid ? "red" : "#3D97DB",
          zIndex: 1,
        }}
        onPressIn={() => setAdjustingDimensions("B")}
      />
      <TouchableOpacity
        pressRetentionOffset={10}
        style={{
          position: "absolute",
          left: getResponsiveWidth(0),
          top: getResponsiveHeight(0),
          width: 2.5,
          height: "100%",
          backgroundColor: invalid ? "red" : "#3D97DB",
          zIndex: 1,
        }}
        onPressIn={() => setAdjustingDimensions("L")}
      />
      <TouchableOpacity
        pressRetentionOffset={10}
        style={{
          position: "absolute",
          right: getResponsiveWidth(0),
          top: getResponsiveHeight(0),
          width: 2.5,
          height: "100%",
          backgroundColor: invalid ? "red" : "#3D97DB",
          zIndex: 1,
        }}
        onPressIn={() => setAdjustingDimensions("R")}
      />



      <TouchableOpacity
        pressRetentionOffset={10}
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
        pressRetentionOffset={10}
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
        pressRetentionOffset={10}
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
        pressRetentionOffset={10}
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