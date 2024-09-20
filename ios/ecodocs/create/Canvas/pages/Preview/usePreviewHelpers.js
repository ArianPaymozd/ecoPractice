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
  const [moving, setMoving] = useState(false)
  const [display, setDisplay] = useState(previewElements)

  
  
  
  // REFS
  
  
  
  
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
    const newElementsOrder = dragType === "move" ? moveItem([...previewElements], index, lastIndex ? lastIndex : 0) : switchItem([...initialOrder], index)
    const newElements = previewElements.map((item) => {
      const newIndex = newElementsOrder.findIndex((element) => element.elementID === item.elementID)

      return {...item, index: newIndex}
    })
    if (compare(newElements, previewElements)) return
    setLastIndex(index)
    setPreviewElements(newElements)
  })
  .onEnd(() => {
    dragY.value = 0
    if (!selectedElement) return
    const newElements = {}
      const ordered = previewElements.sort((a, b) => a.index - b.index)
    for (const i in ordered) {
      const element = ordered[i]
      const top = ordered.slice(0, i).reduce((acc, el, idx) => acc + elementInfo[el.elementID].height + (idx + 1 * getResponsiveHeight(4)), getResponsiveHeight(4))
      newElements[element.elementID] = {
        ...elementInfo[element.elementID],
        y: top
      }
    }
    const difference = newElements[selectedElement.elementID].y - elementInfo[selectedElement.elementID].y
    dragY.value = difference
    setElementInfo(newElements)
    setTimeout(() => {
      setSelectedElement(null)
    }, 1000)
    
  }).runOnJS(true)
  
  
  
  
  
  // useEffects




  
  
  
  
  
  // FUNCTIONS

  const sortedIndex = (value) => {
    const elements = Object.keys(elementInfo).map((key) => key === selectedElement.elementID ? {...elementInfo[key], y: value + getResponsiveHeight(4)} : elementInfo[key]).sort((a, b) => a.y - b.y)
    console.log(elements.length, elements)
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

  const compare = (newElements, oldElements) => {
    for (const i in newElements) {
      if (newElements[i].index !== oldElements[i].index) return false
    }
    return true;
  };






  
  
  
  
  // HANDLERS
  const handleSelectElement = (element, dragType) => {
    setSelectedElement(element)
    setDragType(dragType)
    setInitialIndex(element.index)
    setInitialOrder(previewElements)
  }
  
  
  
  
      return {
        selectedElement, setSelectedElement,
        elementInfo, setElementInfo,
        moving, setMoving,
        display, setDisplay,



        drag,
        selectedHeight,
        dragY,



        handleSelectElement,
      }
  }
  
  export default usePreviewHelpers;