import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import EcoImageUpload from "../../../assets/icons/EcoImageUpload.svg"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const ConsumerImage = ({element, index, useCanvasHelpers}) => {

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
					height: "100%",
					width: "100%",
					justifyContent: 'center',
					overflow: "hidden",
        }}>
					<View style={{
						borderColor: "#a5a5a5",
						borderWidth: 2.5,
						borderRadius: 4, 
						borderStyle: "dashed",
						height: "100%",
						width: "100%",
						alignItems: "center",
						flexDirection: "column",
						justifyContent: 'center',
					}}>
						<EcoImageUpload 
							height={isTablet ? getResponsiveTabletHeight(32) : getResponsiveHeight(32)}
							width={isTablet ? getResponsiveTabletWidth(32) : getResponsiveWidth(32)}
						/>
						<Text style={{
							fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(13.5),
							color: "#a5a5a5",
							marginTop: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
						}}>
							Image upload
						</Text>
					</View>
        </View>
          {/* <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} /> */}
        </AnimatedItem> 
    </>
  )
}

export default ConsumerImage