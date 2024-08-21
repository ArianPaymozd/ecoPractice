import { Text, View } from "react-native"
import Animated from "react-native-reanimated"

const TextComponent = ({element, index, useCanvasHelpers}) => {
  const { 
    invalid,
    selected,




    dragStyles,
  } = useCanvasHelpers
  return (
    <>
      {
        selected && selected.elementID === element.elementID ?  <Animated.View
            key={index}
            style={[{
              height: element.height,
              width: element.width,
              backgroundColor: "black",
              position: "absolute",
              borderColor: invalid ? "red" : "blue",
              top: element.y,
              left: element.x,
              borderWidth: 1,
            }, dragStyles]}
          >
            <Text
              style={{
                fontFamily: element.font,
                fontSize: 12,
                color: element.color,
              }}
            >
              {element.text}
            </Text>
          </Animated.View> : 
          <View
            key={index}
            style={{
              height: element.height,
              width: element.width,
              backgroundColor: "black",
              position: "absolute",
              borderColor: invalid ? "red" : "blue",
              top: element.y,
              left: element.x,
            }}
          >
            <Text>
              {element.text}
            </Text>
          </View>
      }
    </>
  )
}

export default TextComponent