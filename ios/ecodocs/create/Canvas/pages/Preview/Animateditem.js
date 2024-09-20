import { TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import { memo } from "react"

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
    const ordered = previewElements.sort((a, b) => a.index - b.index)
    const index = ordered.findIndex(el => el.elementID === element.elementID)
    const top = ordered.slice(0, index).reduce((acc, el, idx) => acc + elementInfo[el.elementID].height + (idx + 1 * 4), 4)
    return top
  }
  

  

  return (
    <View
      key={element.elementID}
      style={{
        position: elementInfo[element.elementID] ? "absolute" : "relative",
        top: elementInfo[element.elementID] ? getTop() : 0,
        width: "100%",
        marginBottom: getResponsiveHeight(4),
      }}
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
        onPressIn={() => handleSelectElement(element, "switch")}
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
    </View>
  )
})

export default Animateditem;