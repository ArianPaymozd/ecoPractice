import { Dimensions, Pressable, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"

const TextComponent = ({element, index, useCanvasHelpers, isSelectedCell = false}) => {

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    focused, setFocused,
    setMoving,




    dragStyles,


    handleEditElementText,
    handleSelectElement,
  } = useCanvasHelpers
  


  const AnimatedPressable = Animated.createAnimatedComponent(TouchableOpacity)

  return (
    <AnimatedItem
      element={element}
      index={index}
      useCanvasHelpers={useCanvasHelpers}
    >
      <HighlightableText
        height={element.height}
        focused={focused}
        setFocused={setFocused}
        selected={(selected && selected.elementID === element.elementID) || isSelectedCell}
        input={(selected && selected.elementID === element.elementID) || isSelectedCell}
        style={{
          fontFamily: element.font,
          fontSize: element.fontSize,
          color: element.color,
          textAlign: element.align,
          width: "100%",
          fontWeight: element.bold ? "bold" : "normal",
          fontStyle: element.italic ? "italic" : "normal",
          borderBottomWidth: element.underline ? 1 : 0,
          borderBottomColor: element.underline ? element.color : 'transparent',
        }}
        setSelectedText={setSelectedText}
        handler={(value) => handleEditElementText("text", value, element.elementID)}
        text={element.text}
        highlighted={element.highlighted}
        vAlign={element.vAlign}
      />
    </AnimatedItem>
  )
}

export default TextComponent