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
      <GestureDetector gesture={drag}>
        <View
          style={{
            height: canvasHeight,
            width: canvasWidth,
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            transform: [{scale: 1}]
          }}
        >
          {
            docInfo.map((element, index) => {
              return selected && selected.elementID === element.elementID ?  <Animated.View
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
                />
              
              })
          }
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  )
}

export default Canvas