import { Text, TouchableOpacity, View } from "react-native"
import useCanvasHelpers from "./useCanvasHelpers"
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import { useUniversalState } from "../../../Context"
import Animated from "react-native-reanimated"

const Canvas = () => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
 } = useUniversalState()
  const helpers = useCanvasHelpers()
  const { 
    invalid, setInvalid,
    docInfo, setDocInfo,
    moving, setMoving,
    selected, setSelected,




    dragX,
    dragY,




    canvasHeight,
    canvasWidth,
    elementSelection,
    dragStyles,




    drag,




    handleSelectElement,
    handleDropElement,
  } = helpers

  return (
    <GestureHandlerRootView 
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          height: getResponsiveHeight(100),
          width: "100%",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {elementSelection.map((element, index) => {
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleSelectElement(element)}
              style={{
                height: getResponsiveHeight(10),
                width: getResponsiveWidth(20),
                backgroundColor: "white",
                borderRadius: 5,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text>{element.type}</Text>
            </TouchableOpacity>
          )
        })}
      </View>
      <GestureDetector gesture={drag}>
        <View
          style={{
            height: getResponsiveHeight(canvasHeight),
            width: getResponsiveWidth(canvasWidth),
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            position: "relative"
          }}
        >
          {
            docInfo.map((element, index) => {
              return selected && selected.elementID === element.elementID ?  <Animated.View
                  key={index}
                  style={[{
                    height: getResponsiveHeight(element.height),
                    width: getResponsiveWidth(element.width),
                    backgroundColor: "black",
                    position: "absolute",
                    borderColor: invalid ? "red" : "blue",
                    top: getResponsiveHeight(element.y),
                    left: getResponsiveWidth(element.x),
                    borderWidth: 1,
                  }, dragStyles]}
                >
                </Animated.View> : 
                <View
                  key={index}
                  style={{
                    height: getResponsiveHeight(element.height),
                    width: getResponsiveWidth(element.width),
                    backgroundColor: "black",
                    position: "absolute",
                    borderColor: invalid ? "red" : "blue",
                    top: getResponsiveHeight(element.y),
                    left: getResponsiveWidth(element.x),
                  }}
                />
              
              })
          }
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  )
}

export default Canvas