import { Text, TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import { memo, useEffect } from "react"

const Seperator = memo(({block, idx, useCanvasHelpers, usePreviewHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

	// const {
	// 	selectedElement, setSelectedElement,
  //   elementInfo, setElementInfo,  


  //   dragY,


	// 	currentIndex,


  //   selectedHeight,

	// 	handleSelectElement,
	// } = usePreviewHelpers

	// const {
	// 	setShowPreviewMode,
	// 	previewElements, setPreviewElements,


	// 	styles,
	// } = useCanvasHelpers


  
  
  

  return (
    <View
      style={{
        height: getResponsiveHeight(40),
        width: "100%",
      }}
    >
      <Text>SEPERATE</Text>
      
    </View>
  )
})

export default Seperator;