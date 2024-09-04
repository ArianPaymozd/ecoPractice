import { useRef, useState } from "react"
import { Gesture } from "react-native-gesture-handler"
import { useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"

const usePreviewHelpers = (useCanvasHelpers) => {

  // CONTEXT VALUES
  const {
    previewElements,
  } = useCanvasHelpers
  
  
  
  
  // STATE VALUES
  const [selectedElement, setSelectedElement] = useState(null)
  
  
  
  // REFS
  const currentIndex = useRef(null)
  const prevIndex = useRef(null)
  const order = useRef(previewElements)
  
  
  
  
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
  })
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleSelectElement = (element) => {
    dragY.value = 0
    currentIndex.current = element.index
    prevIndex.current = element.index
    selectedHeight.value = element.height
    console.log(currentIndex.current, prevIndex.current)
    setSelectedElement(element)
  }
  
  
  
  
      return {
        selectedElement, setSelectedElement,



        currentIndex,
        prevIndex,




        dragStyles,
        underStyles,
        drag,



        handleSelectElement,
      }
  }
  
  export default usePreviewHelpers;