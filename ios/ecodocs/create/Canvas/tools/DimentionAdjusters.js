import { TouchableOpacity } from "react-native"
import { useUniversalState } from "../../../../Context"
import Animated, { useAnimatedStyle, withSpring } from "react-native-reanimated"

const DimentionAdjusters = ({useCanvasHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    invalid,
    adjustingDimensions, setAdjustingDimensions,
    selected,
  } = useCanvasHelpers

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)
  const borderStyle = useAnimatedStyle(() => ({
    backgroundColor: invalid.value ? "red" : "#3D97DB"
  }))

  return (
    <>
      <Animated.View
        // hitSlop={selected.elementType === "horizontalLine" ? 0 : getResponsiveHeight(10)}
        style={[{
          position: "absolute",
          left: getResponsiveWidth(0),
          top: getResponsiveHeight(0),
          height: 2.5,
          width: "100%",
          zIndex: 1,
        }, borderStyle]}
        // onPressIn={() => setAdjustingDimensions("T")}
      />
      <Animated.View
        // hitSlop={selected.elementType === "horizontalLine" ? 0 : getResponsiveHeight(10)}
        style={[{
          position: "absolute",
          left: getResponsiveWidth(0),
          bottom: getResponsiveHeight(0),
          height: 2.5,
          width: "100%",
          zIndex: 1,
        }, borderStyle]}
        // onPressIn={() => setAdjustingDimensions("B")}
      />
      <Animated.View
        // hitSlop={selected.elementType === "verticalLine" ? 0 : getResponsiveHeight(10)}
        style={[{
          position: "absolute",
          left: getResponsiveWidth(0),
          top: getResponsiveHeight(0),
          width: 2.5,
          height: "100%",
          zIndex: 1,
        }, borderStyle]}
        // onPressIn={() => setAdjustingDimensions("L")}
      />
      <Animated.View
        // hitSlop={selected.elementType === "verticalLine" ? 0 : getResponsiveHeight(10)}
        style={[{
          position: "absolute",
          right: getResponsiveWidth(0),
          top: getResponsiveHeight(0),
          width: 2.5,
          height: "100%",
          zIndex: 1,
        }, borderStyle]}
        // onPressIn={() => setAdjustingDimensions("R")}
      />



      <AnimatedTouchable
        hitSlop={getResponsiveHeight(10)}
        style={[{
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
        }]}
        onPressIn={() => setAdjustingDimensions("TL")}
      />
      <AnimatedTouchable
        hitSlop={getResponsiveHeight(10)}
        style={[{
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
        }]}
        onPressIn={() => setAdjustingDimensions("TR")}
      />
      <AnimatedTouchable
        hitSlop={getResponsiveHeight(10)}
        style={[{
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
        }]}
        onPressIn={() => setAdjustingDimensions("BL")}
      />
      <AnimatedTouchable
        hitSlop={getResponsiveHeight(10)}
        style={[{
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
        }]}
        onPressIn={() => setAdjustingDimensions("BR")}
      />
    </>
  )
}

export default DimentionAdjusters