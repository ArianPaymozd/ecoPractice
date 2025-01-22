import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"

const TextInputComponent = ({element, index, useCanvasHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    timeConverter,
    filtered,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState()
  
  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,




    dragStyles,


    handleEditElement,
    handleSelectElement,
  } = useCanvasHelpers
  



  return (
    <AnimatedItem
      element={element}
      index={index}
      useCanvasHelpers={useCanvasHelpers}
      key={index}
      style={[{
        height: element.height,
        width: element.width,
        position: "absolute",
        top: element.y,
        left: element.x,
      }, dragStyles]}
    >
      {selected && selected.elementID === element.elementID ? <Animated.View 
        style={[{width: dragStyles.width}, {
          position: "absolute",
          bottom: 4,
          left: 0,
          width: "100%",
          marginLeft: 3,
          height: 2,
          backgroundColor: "black",
        }]}
      /> : <View 
        style={{
          position: "absolute",
          bottom: 4,
          left: 0,
          width: "100%",
          marginLeft: 3,
          height: 2,
          zIndex: 1,
          backgroundColor: "black",
        }}
      />}
    </AnimatedItem>
  )
}

export default TextInputComponent