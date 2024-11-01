import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"

const LongitudeLatitude = ({element, index, useCanvasHelpers}) => {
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
					height: "100%",
					width: "100%",
          overflow: "hidden",
          alignItems: "center",
          flexDirection: "row",
          justifyContent: 'space-between'
        }}>
          <View 
            style={{
              borderBottomColor: "#c8c8c8",
              borderBottomWidth: 1.25,
              width: "48%",
            }}
          >
            <Text style={{
              fontSize: 13,
              fontStyle: "italic",
              color: "#c8c8c8",
              paddingBottom: 12,
            }}>
              Longitude
            </Text>
          </View>
          <View
            style={{
              borderBottomColor: "#c8c8c8",
              borderBottomWidth: 1.25,
              width: "48%",
            }}
          >
            <Text style={{
              fontSize: 13,
              fontStyle: "italic",
              color: "#c8c8c8",
              paddingBottom: 12,
            }}>
              Latitude
            </Text>
          </View>
        </View>
          {/* <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} /> */}
        </AnimatedItem> 
    </>
  )
}

export default LongitudeLatitude