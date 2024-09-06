import { useEffect, useRef, useState } from "react"
import { View } from "react-native"
import { Gesture } from "react-native-gesture-handler"
import { useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"

const usePreviewHelpers = (useCanvasHelpers) => {

  // CONTEXT VALUES
  const {
    previewElements, setPreviewElements,
  } = useCanvasHelpers
  
  
  
  
  // STATE VALUES
  const [selectedElement, setSelectedElement] = useState(null)
  const [elementInfo, setElementInfo] = useState(null)

  
  
  
  // REFS
  // const order = useRef(null)
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  const dragY = useSharedValue(0)
  const selectedHeight = useSharedValue(0)


  const drag = Gesture.Pan()
  .minDistance(1)
  .onStart(() => {
    dragY.value = 0
  })
  .onUpdate((event) => {
    const {translationY} = event
    if (!selectedElement) return
    dragY.value = translationY
    const currentY = elementInfo[selectedElement.elementID].y + translationY
    const index = sortedIndex(currentY)
    const lastIndex = previewElements.findIndex((item) => item === "placeholder")
    if (index === lastIndex) return
    const newElements = moveItem([...previewElements], index, lastIndex)
    setPreviewElements(newElements)
  })
  .onEnd(() => {
    if (!selectedElement) return
    const newElements = [...previewElements].map((item) => item === "placeholder" ? selectedElement : item)
    setPreviewElements(newElements)
    setSelectedElement(null)
    dragY.value = 0
  }).runOnJS(true)
  
  
  
  
  
  // useEffects


  
  
  
  
  
  // FUNCTIONS

  const sortedIndex = (value) => {
    const elements = Object.keys(elementInfo).map((key) => key === selectedElement.elementID ? {...elementInfo[key], y: value} : elementInfo[key]).sort((a, b) => a.y - b.y)
    const index = elements.findIndex((item) => item.elementID === selectedElement.elementID)
    return index
  }

  const moveItem = (elements, currentIndex, prevIndex) => {
    var element = elements[prevIndex];
    elements.splice(prevIndex, 1);
    elements.splice(currentIndex, 0, element);
    return elements;
};

  
  
  
  
  // HANDLERS
  const handleSelectElement = (element) => {
    const newElements = [...previewElements].map((item) => item.elementID === element.elementID ? "placeholder" : item)
    setPreviewElements(newElements)
    setSelectedElement(element)
  }
  
  
  
  
      return {
        selectedElement, setSelectedElement,
        elementInfo, setElementInfo,



        drag,
        selectedHeight,
        dragY,



        handleSelectElement,
      }
  }
  
  export default usePreviewHelpers;