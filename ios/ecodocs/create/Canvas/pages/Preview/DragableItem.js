import { TouchableOpacity, View } from "react-native"
import Animated, { useAnimatedStyle, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"

const DragableItem = ({element, useCanvasHelpers, usePreviewHelpers}) => {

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
              height: element.height,
              width: "100%",
              position: "absolute",
              top: elementInfo[element.elementID].y,
              left: 0,
            },
            dragStyles,
          ]}
        >
          {element.elementType === "text" && <TextComponent element={element} />}
          {element.elementType === "singleLineText" && <SingleLineInput element={element} />}
        </Animated.View>
    </>
  )
}

export default DragableItem;