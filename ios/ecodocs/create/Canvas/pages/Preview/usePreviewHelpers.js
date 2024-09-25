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
  const [seperatorInfo, setSeperatorInfo] = useState({})
  const [dragType, setDragType] = useState(null)
  const [initialIndex, setInitialIndex] = useState(null)
  const [initialOrder, setInitialOrder] = useState(null)
  const [lastIndex, setLastIndex] = useState(null)
  const [moving, setMoving] = useState(false)
  const [display, setDisplay] = useState(previewElements)
  const [blocks, setBlocks] = useState([])
  const [invalid, setInvalid] = useState(false)
  const [invalidIDX, setInvalidIDX] = useState(null)
  const [shownSeperators, setShownSeperators] = useState({})
  const [displaySeperators, setDisplaySeperators] = useState(
    previewElements.filter((e) => e.elementType === "text").map(e => {
      return {
        elementID: e.elementID,
        elementType: "seperator",
        index: e.index,
      }
    })
  )

  // if theres a visible seperator above a thing add the height to getTop in animatedItem, mark the visible ones by linking the seperator to teh text element and marking it as used, i think i can use a sharedValue
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  const dragY = useSharedValue(0)
  const selectedHeight = useSharedValue(0)


  const drag = Gesture.Pan()
  .minDistance(1)
  .onStart(() => {
    setMoving(true)
    dragY.value = 0
  })
  .onUpdate((event) => {
    const {translationY} = event
    if (!selectedElement) return
    dragY.value = translationY
    const currentY = elementInfo[selectedElement.elementID].y + translationY
    const index = sortedIndex(currentY)
    const newElementsOrder = dragType === "move" ? moveItem([...previewElements], index, lastIndex) : switchItem([...initialOrder], index)
    const newElements = previewElements.map((item) => {
      const newIndex = newElementsOrder.findIndex((element) => element.elementID === item.elementID)

      return {...item, index: newIndex}
    })
    const [newInvalid, invalidIndex] = isInvalid(newElements)
    if (newInvalid !== invalid) {
      setInvalid(newInvalid)
      setInvalidIDX(invalidIndex)
    }
    if (compare(newElements, previewElements)) return
    findSeperators(newElementsOrder)
    setLastIndex(index)
    setPreviewElements(newElements)
  })
  .onEnd(() => {
    if (!selectedElement) return
    const usedElements = invalid ? initialOrder : previewElements
    if (invalid) {
      setPreviewElements(initialOrder)
      setInvalid(false)
      setInvalidIDX(null)
    }
    const newElements = {}
    const ordered = usedElements.sort((a, b) => a.index - b.index)
    for (let i in ordered) {
      i = parseInt(i)
      const element = ordered[i]
      const top = ordered
      .slice(0, i + 1)
      .reduce((acc, el, idx) => {
        if (idx === i) {
          if (shownSeperators[el.elementID]) {
            return acc + getResponsiveHeight(92)
          }
          return acc
        } else {
          return acc
          + elementInfo[el.elementID].height
          + (i + 1 * getResponsiveHeight(4))
          + (shownSeperators[el.elementID] ? getResponsiveHeight(92) : 0)
        }
      }, getResponsiveHeight(4))
      newElements[element.elementID] = {
        ...elementInfo[element.elementID],
        y: top
      }
    }
    setLastIndex(null)
    setElementInfo(newElements)
    setSelectedElement(null)
    dragY.value = 0
    
  }).runOnJS(true)

  
  
  
  
  
  // useEffects

  // useEffect(() => {
  //   console.log("elementInfo", elementInfo)
  // }, [JSON.stringify(elementInfo)])


  // useEffect(() => {
  //   console.log("SEPERATORS", seperatorInfo)
  // }, [JSON.stringify(seperatorInfo)])


  
  
  
  
  
  // FUNCTIONS

  const sortedIndex = (value) => {
    const elements = Object.keys(elementInfo)
    .filter(key => !key.startsWith(`SEPERATOR_`))
    .map((key) => 
      key === selectedElement.elementID 
      ? {...elementInfo[key], y: value + getResponsiveHeight(4)} 
      : elementInfo[key]
    )
    .sort((a, b) => a.y - b.y)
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
    for (const i of newElements) {
      if (i.index !== oldElements.find(e => e.elementID === i.elementID).index) {
        return false
      }
    }
    return true;
  };

  const isInvalid = (elements) => {
    let index = null
    return [elements.some((e, idx) => {
      if (e.elementType === "singleLineText" && (idx === 0 || elements[idx - 1].elementType === "seperator")) {
        index = idx
        return true
      } else {
        return false
      }
    }), index]
  }

  const findSeperators = (elements) => {
    for (let i in elements) {
      i = parseInt(i)
      const e = elements[(i)]
      if (e.elementType === "text") {
        if (elements[(i) + 1] && elements[(i) + 1]?.elementType === "singleLineText" && i !== 0) {
          setShownSeperators(prev => ({
            ...prev,
            [e.elementID]: true
          }))
        } else {
          setShownSeperators(prev => ({
            ...prev,
            [e.elementID]: false
          }))

        }
      }

    }
  }





  
  
  
  
  // HANDLERS
  const handleSelectElement = (element, dragType) => {
    dragY.value = 0
    setLastIndex(previewElements.findIndex(i => i.elementID === element.elementID))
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
        blocks, setBlocks,
        invalid, setInvalid,
        invalidIDX, setInvalidIDX,
        displaySeperators, setDisplaySeperators,
        shownSeperators, setShownSeperators,
        seperatorInfo, setSeperatorInfo,



        drag,
        selectedHeight,
        dragY,



        handleSelectElement,
      }
  }
  
  export default usePreviewHelpers;