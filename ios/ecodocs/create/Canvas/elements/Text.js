import { Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"

const TextComponent = ({element, index, useCanvasHelpers}) => {
  const { 
    invalid,
    selected, setSelected,




    dragStyles,


    handleEditElement,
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
            <TextInput
              textAlign={element.textAlignment}
              style={[
                {
                  fontFamily: element.font,
                  fontSize: element.fontSize,
                  color: element.color,
                  width: element.width - 2,
                  borderColor: "black",
                  borderWidth: 1,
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
            onPress={() => setSelected(element)}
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
                  fontFamily: "Poppins-Regular",
                  fontSize: element.fontSize,
                  color: element.color,
                  fontWeight: element.bold ? 'bold' : "normal",
                  fontStyle: element.italic ? "italic" : "normal",
                  textDecorationLine: element.underline ? "underline" : "none",
                  textAlign: element.textAlignment,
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