import { TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"

const Animateditem = ({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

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

  const moveStyles = useAnimatedStyle(() => ({
    marginTop: withSpring(idx === currentIndex ? selectedHeight.value : 0)
  }))
  

  return (
    <>
      {element === "placeholder" 
        ? <Animated.View entering={StretchInY} exiting={StretchOutY} style={{height: elementInfo[selectedElement.elementID].height, width: "100%", backgroundColor: "#F1F1F1"}} />
        : <Animated.View
          key={element.elementID}
          onLayout={(event) => {
            if (selectedElement) return
            const {height, y} = event.nativeEvent.layout
            setElementInfo(prev => ({
              ...prev,
              [element.elementID]: {
                elementID: element.elementID,
                height,
                y,
              }
            }))
          }}
        >
          <TouchableOpacity 
            onPressIn={() => handleSelectElement(element)}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 10,
            }}
          />
          {element.elementType === "text" && <TextComponent element={element} />}
          {element.elementType === "singleLineText" && <SingleLineInput element={element} />}
        </Animated.View>
      }
    </>
  )
}

export default Animateditem;