import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const Radio = ({element, index, useCanvasHelpers}) => {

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
      {
					Object.keys(element).filter(key => key.startsWith("radio_") && key.endsWith("_label")).map((key, i) => {
						const idx = key.split("_")[1]
						const value = element[`radio_${idx}_value`]

						return (
							<View style={{
								flexDirection: "row",
								alignItems: "center",
							}}>
								<View 
								style={{
									height: getResponsiveHeight(26),
									width: getResponsiveHeight(26),
									borderWidth: 1.75,
									borderColor: "#c6c6c6",
									borderRadius: 4,
									marginRight: getResponsiveWidth(12),
									justifyContent: "center",
									alignItems: "center",
								}}/>
								<TextInput
									value={element[key]}
									onChangeText={(e) => handleCheckBox(key, e, element.elementID)}
									placeholder={`Option ${parseInt(idx) + 1}`}
								/>
							</View>
						)
					})
				}
			</AnimatedItem>
    </>
  )
}

export default Radio