import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const HorizontalLine = ({element, index, useCanvasHelpers}) => {

	const {
		getResponsiveWidth,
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
    <>
			<AnimatedItem element={element} index={index} useCanvasHelpers={useCanvasHelpers}>
				<View style={{
					justifyContent: "center",
					alignItems: "center",
					height: element.height,
					width: element.width,
					paddingHorizontal: getResponsiveWidth(12),
				}}>
					<View style={{
						height: 1,
						width: "100%",
						backgroundColor: "black",
					}}/>
				</View>
			</AnimatedItem>
      {/* {
        selected && selected.elementID === element.elementID ?  <Animated.View
            key={index}
            style={[{
              height: element.height,
              width: element.width,
              position: "absolute",
              top: element.y,
              left: element.x,
            }, dragStyles]}
          >
            <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} />
            <HighlightableText
              input={true}
              style={{
                fontFamily: element.font,
                fontSize: element.fontSize,
                color: element.color,
                width: "100%",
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
            <HighlightableText
              input={false}
              style={{
                fontFamily: element.font,
                fontSize: element.fontSize,
                color: element.color,
                width: "100%",
                fontWeight: element.bold ? "bold" : "normal",
                fontStyle: element.italic ? "italic" : "normal",
                textDecorationLine: element.underline ? "underline" : "none",
              }}
              setSelectedText={setSelectedText}
              handler={(value) => handleEditElement(element.elementID, "text", value)}
              highlight={true}
              text={element.text}
              terms={element.highlighted}
            />
          </TouchableOpacity>
      } */}
    </>
  )
}

export default HorizontalLine