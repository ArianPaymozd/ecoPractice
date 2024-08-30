import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"

const TextInputComponent = ({element, index, useCanvasHelpers}) => {

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,




    dragStyles,


    handleEditElement,
    handleSelectElement,
  } = useCanvasHelpers
  



  return (
    <>
      {
        selected && selected.elementID === element.elementID ?  <Animated.View
            key={index}
            style={[{
              height: element.height,
              width: element.width,
              position: "absolute",
              borderColor: invalid ? "red" : "blue",
              top: element.y,
              left: element.x,
              borderWidth: 1,
            }, dragStyles]}
          >
          <Animated.View 
            style={[{width: dragStyles.width}, {
              position: "absolute",
              bottom: 4,
              left: 0,
              width: "100%",
              marginLeft: 3,
              height: 2,
              zIndex: 1,
              backgroundColor: "black",
            }]}
          />
            <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} />
          </Animated.View> : 
          <TouchableOpacity
            onPress={() => {handleSelectElement(element)}}
            key={index}
            style={{
              height: element.height,
              width: element.width,
              position: "absolute",
              borderColor: "black",
              borderWidth: 1,
              top: element.y,
              left: element.x,
            }}
          >
          <View 
            style={{
              position: "absolute",
              bottom: 4,
              left: 0,
              width: element.width - 8,
              marginLeft: 3,
              height: 2,
              zIndex: 1,
              backgroundColor: "black",
            }}
          />
          </TouchableOpacity>
      }
    </>
  )
}

export default TextInputComponent