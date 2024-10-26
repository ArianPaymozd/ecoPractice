import { Dimensions, Pressable, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"

const TextComponent = ({element, index, useCanvasHelpers}) => {

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    focused, setFocused,
    setMoving,




    dragStyles,


    handleEditElement,
    handleSelectElement,
  } = useCanvasHelpers
  


  const AnimatedPressable = Animated.createAnimatedComponent(TouchableOpacity)

  return (
    <AnimatedItem
      element={element}
      index={index}
      useCanvasHelpers={useCanvasHelpers}
    >
      {selected && selected.elementID === element.elementID && <Pressable 
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 10,
        }}
        onPressIn={() => setMoving(true)}
      />}
      <HighlightableText
        height={element.height}
        focused={focused}
        setFocused={setFocused}
        input={selected && selected.elementID === element.elementID}
        style={{
          fontFamily: element.font,
          fontSize: element.fontSize,
          color: element.color,
          width: "100%",
          height: "100%",
          fontWeight: element.bold ? "bold" : "normal",
          fontStyle: element.italic ? "italic" : "normal",
          textDecorationLine: element.underline ? "underline" : "none",
        }}
        setSelectedText={setSelectedText}
        handler={(value) => handleEditElement(element.elementID, "text", value)}
        text={element.text}
        highlight={true}
        terms={element.highlighted}
      />
    </AnimatedItem>
  )
}

export default TextComponent