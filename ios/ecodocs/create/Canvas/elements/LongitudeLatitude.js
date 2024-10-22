import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"

const LongitudeLatitude = ({element, index, useCanvasHelpers}) => {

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
        selected && selected.elementID === element.elementID ?  
        <Animated.View
            key={index}
            style={[{
              height: element.height,
              width: element.width,
              position: "absolute",
              top: element.y,
              left: element.x,
            }, dragStyles]}
          >
          <Animated.View 
            style={[{width: dragStyles.width}, {
              position: "absolute",
              bottom: 4,
              left: 0,
              width: "44%",
              marginLeft: 12,
              height: 1.25,
              zIndex: 1,
              backgroundColor: "#c8c8c8",
            }]}
          >
            <Text style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              fontSize: 13,
              color: "#c8c8c8",
            }}>
              Longtitude
            </Text>
          </Animated.View>
          <Animated.View 
            style={[{width: dragStyles.width}, {
              position: "absolute",
              bottom: 4,
              left: 132,
              width: "44%",
              marginLeft: 16,
              marginRight: 12,
              height: 1.25,
              zIndex: 1,
              backgroundColor: "#c8c8c8",
            }]}
          >
            <Text style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              fontSize: 13,
              color: "#c8c8c8",
            }}>
              Latitude
            </Text>
          </Animated.View>
            <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} />
          </Animated.View> : 
          <TouchableOpacity
            onPress={() => {handleSelectElement(element)}}
            key={index}
            style={{
              height: element.height,
              width: element.width,
              position: "absolute",
              // borderColor: "black",
              // borderWidth: 1,
              top: element.y,
              left: element.x,
            }}
          >
          <Animated.View 
            style={[{width: dragStyles.width}, {
              position: "absolute",
              bottom: 4,
              left: 0,
              width: "44%",
              marginLeft: 12,
              height: 1.25,
              zIndex: 1,
              backgroundColor: "#c8c8c8",
            }]}
          >
            <Text style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              fontSize: 13,
              color: "#c8c8c8",
            }}>
              Longtitude
            </Text>
          </Animated.View>
          <Animated.View 
            style={[{width: dragStyles.width}, {
              position: "absolute",
              bottom: 4,
              left: 132,
              width: "44%",
              marginLeft: 16,
              marginRight: 12,
              height: 1.25,
              zIndex: 1,
              backgroundColor: "#c8c8c8",
            }]}
          >
            <Text style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              fontSize: 13,
              color: "#c8c8c8",
            }}>
              Latitude
            </Text>
          </Animated.View>
          </TouchableOpacity>
      }
    </>
  )
}

export default LongitudeLatitude