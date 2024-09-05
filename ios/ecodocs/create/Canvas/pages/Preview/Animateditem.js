import { TouchableOpacity, View } from "react-native"
import Animated from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"

const Animateditem = ({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

	const {
		selectedElement, setSelectedElement,


		currentIndex,
		prevIndex,
		order,


		dragStyles,
		underStyles,
    overStyles,


		drag,


		handleSelectElement,
	} = usePreviewHelpers

	const {
		setShowPreviewMode,
		previewElements, setPreviewElements,


		styles,
	} = useCanvasHelpers
  return (
    <Animated.View
      key={element.elementID}
      onPressIn={() => handleSelectElement(element)}
      style={[
        {
          width: '100%',
        },
        selectedElement && selectedElement.elementID === element.elementID ? dragStyles : {},
        currentIndex.current > idx && idx < prevIndex.current && overStyles,
      ]}
      onLayout={(event) => {
        const {layout} = event.nativeEvent
        order.current[element.elementID] = {
          ...order.current[element.elementID],
          height: layout.height,
          y: layout.y,
        }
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
    
  )
}

export default Animateditem;