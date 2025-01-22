import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"

const MultiLineTextInput = ({element, index, useCanvasHelpers}) => {

  const {
		getResponsiveWidth,
    getResponsiveHeight,
    isTablet, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight, 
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
    <AnimatedItem element={element} index={index} useCanvasHelpers={useCanvasHelpers}>
      <View 
        style={{
					height: "95%",
					width: "100%",
          overflow: "hidden",
          borderBottomWidth: 1.25,
          borderBottomColor: "#c8c8c8",
        }}
      />
    </AnimatedItem>
  )
}

export default MultiLineTextInput