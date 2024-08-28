import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"

const TextComponent = ({element, index, useCanvasHelpers}) => {

  const { 
    invalid,
    selected, setSelected,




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
            <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} />
            <TextInput
              textAlign={element.textAlignment}
              multiline={true}
              style={[
                {
                  fontFamily: element.font,
                  fontSize: element.fontSize,
                  color: element.color,
                  width: "100%",
                  fontWeight: element.bold ? "bold" : "normal",
                  fontStyle: element.italic ? "italic" : "normal",
                  textDecorationLine: element.underline ? "underline" : "none",
                },
              ]}
              value={element.text}
              onChangeText={(value) => handleEditElement(element.elementID, "text", value)}
            />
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
            <Text
              style={
                {
                  width: element.width,
                  fontFamily: element.font,
                  fontSize: element.fontSize,
                  color: element.color,
                  fontWeight: element.bold ? 'bold' : "normal",
                  fontStyle: element.italic ? "italic" : "normal",
                  textDecorationLine: element.underline ? "underline" : "none",
                  textAlign: element.textAlignment,
                  width: "100%",
                  height: "100%",
                }
              }
            >
              {element.text}  
            </Text>
          </TouchableOpacity>
      }
    </>
  )
}

export default TextComponent