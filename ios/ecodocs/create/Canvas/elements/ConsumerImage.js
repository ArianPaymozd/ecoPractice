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
					height: element.height,
					width: element.width,
					justifyContent: 'center',
        }}>
					<View style={{
						borderColor: "#a5a5a5",
						borderWidth: 2.5,
						borderRadius: 6, 
						borderStyle: "dashed",
						height: element.height - 24,
						width: element.width - 24,
						alignItems: "center",
						flexDirection: "column",
						justifyContent: 'center',
					}}>
						<EcoImageUpload />
						<Text style={{
							fontSize: getResponsiveHeight(13.5),
							color: "#a5a5a5",
							paddingBottom: getResponsiveHeight(12),
							marginTop: getResponsiveHeight(16),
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