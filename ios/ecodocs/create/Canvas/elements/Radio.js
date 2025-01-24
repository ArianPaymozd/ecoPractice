import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoCheck from "../../../assets/icons/EcoCheck"

const Radio = ({element, index, useCanvasHelpers}) => {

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




    dragStyles,


    handleEditElement,
    handleSelectElement,
  } = useCanvasHelpers
  



  return (
    <>
			<AnimatedItem element={element} index={index} useCanvasHelpers={useCanvasHelpers}>
				<View
					style={{
						height: "100%",
						width: "100%",
						overflow: "hidden",
					}}
				>
				{
					Object.keys(element).filter(key => key.startsWith("radio_") && key.endsWith("_label")).map((label, i) => {
						const idx = label.split("_")[1]
						const value = element[`radio_${idx}_label`]
						const bold = element[`radio_${idx}_bold`]
						const italic = element[`radio_${idx}_italic`]
						const underline = element[`radio_${idx}_underline`]
						const font = element[`radio_${idx}_font`]
						const size = element[`radio_${idx}_size`]

						return (
							<View style={{
								flexDirection: "row",
								alignItems: "center",
								marginBottom: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
							}}>
								<View 
								style={{
									height: isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(26),
									width: isTablet ? getResponsiveTabletWidth(20) : getResponsiveHeight(26),
									borderWidth: isTablet ? 1.5 : 1.75,
									borderColor: "#c6c6c6",
									borderRadius: 9999,
									marginRight: isTablet ? getResponsiveTabletWidth(12) : getResponsiveWidth(12),
									justifyContent: "center",
									alignItems: "center",
								}}/>
								{/* <TextInput
									value={element[key]}
									onChangeText={(e) => handleCheckBox(key, e, element.elementID)}
									placeholder={`Option ${parseInt(idx) + 1}`}
								/> */}
								<Text style={{
									fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(16),
									fontFamily: font,
									fontSize: size,
									fontWeight: bold ? 'bold' : 'normal',
									fontStyle: italic ? 'italic' : 'normal',
									textDecorationLine: underline ? 'underline' : 'none',
									color: 'black',
								}}>
									{value === '' ? `Option ${parseInt(idx) + 1}` : value}
								</Text>
							</View>
						)
					})
				}
				</View>
			</AnimatedItem>
    </>
  )
}

export default Radio