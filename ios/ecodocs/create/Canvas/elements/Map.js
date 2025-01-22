import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import EcoPin from "../../../assets/icons/EcoPin.svg"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const Map = ({element, index, useCanvasHelpers}) => {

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
          overflow: "hidden",
					justifyContent: 'center',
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
						<EcoPin 
							height={isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(24)}
							width={isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(24)}
						/>
						<Text style={{
							fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(13),
							color: "#a5a5a5",
							marginTop: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
						}}>
							Upload map
						</Text>
					</View>
        </View>
          {/* <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} /> */}
        </AnimatedItem> 
    </>
  )
}

export default Map