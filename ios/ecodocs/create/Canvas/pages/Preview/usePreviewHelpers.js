import { useEffect, useRef, useState } from "react"
import { Gesture } from "react-native-gesture-handler"
import { useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"

const usePreviewHelpers = (useCanvasHelpers) => {

  // CONTEXT VALUES
  const {
    previewElements, setPreviewElements,
  } = useCanvasHelpers
  
  
  
  
  // STATE VALUES
  const [selectedElement, setSelectedElement] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(null)
  const [prevIndex, setPrevIndex] = useState(null)
  const [loading, setLoading] = useState(true)
  const [startOrder, setStartOrder] = useState(null)
  
  
  
  // REFS
  const order = useRef(null)
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  const dragY = useSharedValue(0)
  const selectedHeight = useSharedValue(0)

  const dragStyles = useAnimatedStyle(() => ({
    transform: [
      {translateY: dragY.value},
    ]
  }))

  const underStyles = useAnimatedStyle(() => ({
    transform: [
      {translateY: -selectedHeight.value},
    ]
  }))

  const overStyles = useAnimatedStyle(() => ({
    transform: [
      {translateY: selectedHeight.value},
    ]
  }))

  const drag = Gesture.Pan()
  .minDistance(1)
  .onStart(() => {
    dragY.value = 0

  })
  .onUpdate((event) => {
    const {translationY} = event
    if (!selectedElement) return
    dragY.value = translationY
    const currentY = selectedElement.y + translationY
    const newIndex = sortedIndex(currentY)
    console.log(newIndex)
    if (newIndex === currentIndex) return
    setCurrentIndex(newIndex)
  })
  .onEnd(() => {
    const newElements = moveItem([...previewElements])
    for (let i = 0; i < newElements.length; i++) {
      newElements[i].index = i
    }
    setPreviewElements(newElements)
    setCurrentIndex(null)
    setSelectedElement(null)
  }).runOnJS(true)
  
  
  
  
  
  // useEffects

  useEffect(() => {
    const newOrder = {}
    if (!previewElements) return
    for (const element of previewElements) {
      newOrder[element.elementID] = {
        y: 0,
        height: 0,
        index: element.index,
      }
    }
    order.current = newOrder
    setLoading(false)
  }, [JSON.stringify(previewElements)])
  
  
  
  
  
  // FUNCTIONS

  const sortedIndex = (value) => {
    let low = 0,
      high = previewElements.length;
  
    while (low < high) {
      const mid = low + high >>> 1;
      if (startOrder[previewElements[mid].elementID].y + startOrder[previewElements[mid].elementID].height < value) low = mid + 1;
      else high = mid;
    }
    return low;
  }

  const moveItem = (elements) => {
    if (currentIndex >= elements.length) {
        let k = currentIndex - elements.length + 1;
        while (k--) {
            elements.push(undefined);
        }
    }
    elements.splice(currentIndex, 0, elements.splice(prevIndex, 1)[0]);
    return elements; // for testing
};

  
  
  
  
  // HANDLERS
  const handleSelectElement = (element) => {
    const curOrder = order.current
    setStartOrder(curOrder)
    dragY.value = curOrder[element.elementID].y
    setCurrentIndex(element.index)
    setPrevIndex(element.index)
    selectedHeight.value = curOrder[element.elementID].height
    console.log(curOrder[element.elementID].height)
    setSelectedElement(element)
  }
  
  
  
  
      return {
        selectedElement, setSelectedElement,
        currentIndex, setCurrentIndex,
        prevIndex, setPrevIndex,
        loading, setLoading,



        order,




        dragStyles,
        underStyles,
        overStyles,
        drag,
        selectedHeight,



        handleSelectElement,
      }
  }
  
  export default usePreviewHelpers;