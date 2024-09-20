import { TouchableOpacity, View } from "react-native"
import Animated, { useAnimatedStyle, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import { memo } from "react"

const DragableItem = memo(({element, useCanvasHelpers, usePreviewHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

	const {
		selectedElement, setSelectedElement,
    elementInfo, setElementInfo,


    dragY,


		currentIndex,
		prevIndex,


    selectedHeight,

		handleSelectElement,
	} = usePreviewHelpers

	const {
		setShowPreviewMode,
		previewElements, setPreviewElements,


		styles,
	} = useCanvasHelpers

  const dragStyles = useAnimatedStyle(() => ({
    transform: [
      {translateY: withSpring(dragY.value)},
      {scaleY: 1.1}
    ]
  }))
  

  return (
    <>
        <Animated.View
          key={element.elementID}
          style={[
            {
              height: elementInfo[element.elementID].height,
              width: "100%",
              position: "absolute",
              top: elementInfo[element.elementID].y,
              left: 0,
            },
            dragStyles,
          ]}
        >
        <TouchableOpacity 
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: getResponsiveWidth(324),
            height: "100%",
            zIndex: 10,
            borderColor: "#3D97DB",
            borderWidth: 1,
            borderRadius: 4,
          }}
        />
        <TouchableOpacity
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            height: "100%",
            zIndex: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <EcoDragBurger />
        </TouchableOpacity>
          {element.elementType === "text" && <TextComponent element={element} />}
          {element.elementType === "singleLineText" && <SingleLineInput element={element} />}
        </Animated.View>
    </>
  )
})

export default DragableItem;