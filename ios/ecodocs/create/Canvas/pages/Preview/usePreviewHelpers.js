import { useEffect, useRef, useState } from "react"
import { View } from "react-native"
import { Gesture } from "react-native-gesture-handler"
import { useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"

const usePreviewHelpers = (useCanvasHelpers) => {

  // CONTEXT VALUES
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    previewElements, setPreviewElements,
  } = useCanvasHelpers
  
  
  
  
  // STATE VALUES
  const [selectedElement, setSelectedElement] = useState(null)
  const [elementInfo, setElementInfo] = useState({})
  const [dragType, setDragType] = useState(null)
  const [initialIndex, setInitialIndex] = useState(null)
  const [initialOrder, setInitialOrder] = useState(null)
  const [lastIndex, setLastIndex] = useState(null)
  const [moving, setMoving] = useState([])

  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  const dragY = useSharedValue(0)
  const selectedHeight = useSharedValue(0)


  const drag = Gesture.Pan()
  .minDistance(1)
  .onStart(() => {
    dragY.value = 0
    setMoving(true)
  })
  .onUpdate((event) => {
    const {translationY} = event
    if (!selectedElement) return
    dragY.value = translationY
    const currentY = elementInfo[selectedElement.elementID].y + translationY
    const index = sortedIndex(currentY)
    const newElementsOrder = dragType === "move" ? moveItem([...previewElements], index, lastIndex ? lastIndex : 0) : switchItem([...initialOrder], index)
    const newElements = previewElements.map((item) => {
      const newIndex = newElementsOrder.findIndex((element) => element.elementID === item.elementID)

      return {...item, index: newIndex}
    })
    if (JSON.stringify(newElements) === JSON.stringify(previewElements)) return
    setLastIndex(index)
    setPreviewElements(newElements)
  })
  .onEnd(() => {
    setMoving(false)
    if (!selectedElement) return
    for (const element of previewElements) {
      const ordered = previewElements.sort((a, b) => a.index - b.index)
      const index = ordered.findIndex(el => el.elementID === element.elementID)
      const top = ordered.slice(0, index).reduce((acc, el) => acc + elementInfo[el.elementID].height, 0)
      setElementInfo((prev) => ({
        ...prev,
        [element.elementID]: {
          ...elementInfo[element.elementID],
          y: top
        }
      }))
    }
    setSelectedElement(null)
    dragY.value = 0
  }).runOnJS(true)
  
  
  
  
  
  // useEffects
  useEffect(() => {
    console.log(moving)
  }, [moving])


  
  
  
  
  
  // FUNCTIONS

  const sortedIndex = (value) => {
    const elements = Object.keys(elementInfo).map((key) => key === selectedElement.elementID ? {...elementInfo[key], y: value + getResponsiveHeight(4)} : elementInfo[key]).sort((a, b) => a.y - b.y)
    const index = elements.findIndex((item) => item.elementID === selectedElement.elementID)
    return index
  }

  const moveItem = (elements, currentIndex, prevIndex) => {
    const element = elements[prevIndex];
    elements.splice(prevIndex, 1);
    elements.splice(currentIndex, 0, element);
    return elements;
  };

  const switchItem = (elements, currentIndex) => {
    elements[initialIndex] = elements[currentIndex];
    elements[currentIndex] = selectedElement;
    return elements;
  };






  
  
  
  
  // HANDLERS
  const handleSelectElement = (element, dragType) => {
    setDragType(dragType)
    setInitialIndex(element.index)
    setInitialOrder(previewElements)
    setSelectedElement(element)
  }
  
  
  
  
      return {
        selectedElement, setSelectedElement,
        elementInfo, setElementInfo,
        moving, setMoving,



        drag,
        selectedHeight,
        dragY,



        handleSelectElement,
      }
  }
  
  export default usePreviewHelpers;