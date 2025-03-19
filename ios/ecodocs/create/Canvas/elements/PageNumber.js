import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const PageNumber = ({element, index, useCanvasHelpers}) => {

	const {
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight, 
	} = useUniversalState()

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    focused, setFocused,
    setMoving,




    dragStyles,


    handleEditElementText,
  } = useCanvasHelpers
  



  return (
		<>
      <AnimatedItem element={element} index={index} useCanvasHelpers={useCanvasHelpers}>
        <View style={{
					height: "100%",
					width: "100%",
          alignItems: "center",
          flexDirection: "row",
          justifyContent: 'space-between'
        }}>
          <HighlightableText
            useCanvasHelpers={useCanvasHelpers}
            height={element.height}
            focused={focused}
            setFocused={setFocused}
            isSelected={(selected && selected.elementID === element.elementID)}
            input={(selected && selected.elementID === element.elementID)}
            style={{
              fontFamily: element.font,
              fontSize: element.fontSize,
              color: element.color,
              textAlign: element.align,
              width: "100%",
              fontWeight: element.bold ? "bold" : "normal",
              fontStyle: element.italic ? "italic" : "normal",
              textDecorationLine: element.underline ? "underline" : "none",
            }}
            setSelectedText={setSelectedText}
            handler={(value) => handleEditElementText("text", value, element.elementID)}
            text={element.text}
            highlighted={element.highlighted}
            vAlign={element.vAlign}
            page={element.page + 1}
          />
          </View>
          {/* <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} /> */}
        </AnimatedItem> 
    </>
  )
}

export default PageNumber