import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoDraw from "../../../assets/icons/EcoDraw.svg"

const Drawing = ({element, index, useCanvasHelpers}) => {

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
				<View style={{
					justifyContent: "center",
					alignItems: "center",
					height: "100%",
					width: "100%",
          overflow: "hidden",
					paddingHorizontal: isTablet ? getResponsiveTabletWidth(12) : getResponsiveWidth(12),
          borderRadius: 2, 
					borderWidth: 1.75, 
					borderColor: "#c8c8c8",
				}}>
          <EcoDraw 
            width={isTablet ? getResponsiveTabletWidth(28) : getResponsiveWidth(28)}
            height={isTablet ? getResponsiveTabletHeight(28) : getResponsiveHeight(28)}
          />
        <Text
          style={{
            color: "#A5A5A5",
            fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(13),
            fontFamily: "Poppins-Medium",
            marginTop: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(10),
          }}
        >
          Draw
        </Text>
				</View>
			</AnimatedItem>
    </>
  )
}

export default Drawing