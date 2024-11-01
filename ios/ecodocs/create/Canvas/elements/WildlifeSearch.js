import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const WildlifeSearch = ({element, index, useCanvasHelpers}) => {

	const {
		getResponsiveWidth,
    getResponsiveHeight,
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
          paddingHorizontal: getResponsiveWidth(12),
					paddingVertical: getResponsiveHeight(12),
          height: "100%",
          width: "100%",
          overflow: "hidden",
          flexDirection: "row",
					borderRadius: 7, 
					borderWidth: 1, 
					borderColor: "#c8c8c8",
        }}>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						fontStyle: "italic",
						color: "#c8c8c8",
					}}>
						Search for wildlife
					</Text>
        </View>
          {/* <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} /> */}
        </AnimatedItem> 
    </>
  )
}

export default WildlifeSearch