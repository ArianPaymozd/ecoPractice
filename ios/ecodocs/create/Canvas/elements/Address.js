import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

const Address = ({element, index, useCanvasHelpers}) => {

	const {
		getResponsiveWidth,
    isTablet, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight, 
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
					height: "100%",
					width: "100%",
          alignItems: "center",
          flexDirection: "row",
          justifyContent: 'space-between'
        }}>
          <View 
            style={{
              borderBottomColor: "#c8c8c8",
              borderBottomWidth: 1.25,
              width: "100%",
            }}
          >
            <Text style={{
              fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(13),
              fontStyle: "italic",
              color: "#c8c8c8",
              paddingBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(12),
            }}>
              Street, City, State, Zip, Country
            </Text>
          </View>
        </View>
          {/* <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} /> */}
        </AnimatedItem> 
    </>
  )
}

export default Address