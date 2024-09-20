import { TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import { memo, useEffect } from "react"

const Animateditem = memo(({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

	const {
		selectedElement, setSelectedElement,
    elementInfo, setElementInfo,  


    dragY,


		currentIndex,


    selectedHeight,

		handleSelectElement,
	} = usePreviewHelpers

	const {
		setShowPreviewMode,
		previewElements, setPreviewElements,


		styles,
	} = useCanvasHelpers

  const getTop = () => {
    if (!elementInfo[element.elementID]) return 0
    const ordered = previewElements.sort((a, b) => a.index - b.index)
    const index = ordered.findIndex(el => el.elementID === element.elementID)
    const top = ordered.slice(0, index).reduce((acc, el, idx) => acc + elementInfo[el.elementID].height + (idx + 1 * getResponsiveHeight(4)), getResponsiveHeight(4))
    return top
  }

  const getPreviewElement = () => {
    return previewElements.find(el => el.elementID === element.elementID)
  }

  const top = useSharedValue(getTop())

  const dragStyles = useAnimatedStyle(() => ({
    zIndex: 10,
    transform: [
      {translateY: withSpring(dragY.value, {overshootClamping: true})},
      {scaleY: 1.1}
    ]
  }))
  const moveStyles = useAnimatedStyle(() => ({
    top: withTiming(top.value),
    transform: [
      {translateY: withSpring(0, {overshootClamping: true})},
      {scaleY: 1}
    ]
  }))

  useEffect(() => {
    top.value = getTop()
  }, [JSON.stringify(previewElements), JSON.stringify(elementInfo)])

  
  
  

  return (
    <Animated.View
      key={element.elementID}
      style={[
        {
          position: elementInfo[element.elementID] ? "absolute" : "relative",
          width: "100%",
          marginTop: getResponsiveHeight(elementInfo[element.elementID] ? 0 : 4),
          transform: [
            {translateY: 0},
            {scaleY: 1}
          ],
          zIndex: 1,
        }, 
        (selectedElement && selectedElement.elementID === element.elementID) ? dragStyles : moveStyles,
      ]}
      onLayout={(event) => {
        if (selectedElement) return
        const {height, y} = event.nativeEvent.layout
        if (elementInfo[element.elementID]) return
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
        onPressIn={() => handleSelectElement(getPreviewElement(), "switch")}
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
        onPressIn={() => handleSelectElement(element, "move")}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          zIndex: 10,
          justifyContent: "center",
          alignItems: "center",
          paddingLeft: getResponsiveWidth(14),
        }}
      >
        <EcoDragBurger />
      </TouchableOpacity>
      {element.elementType === "text" && <TextComponent element={element} />}
      {element.elementType === "singleLineText" && <SingleLineInput element={element} />}
    </Animated.View>
  )
})

export default Animateditem;