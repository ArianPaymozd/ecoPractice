import { useEffect, useRef, useState } from "react"
import { View } from "react-native"
import { Gesture } from "react-native-gesture-handler"
import { useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import useFetchHelpers from "../../../../useFetchHelpers"
import { useGlobalState } from "../../../../Context"
import { captureRef } from 'react-native-view-shot';

const usePreviewHelpers = ({useCanvasHelpers, useCreateHelpers}) => {

  // CONTEXT VALUES
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    setForms
  } = useUniversalState()

  const {
    docInfo,
    setPopulateModal,
    setDocInfo,
    setElements,
    previewElements, setPreviewElements,
    cameFromModal, setCameFromModal,
    setShowPreviewMode,
    setVersions,
  } = useGlobalState()

  const {
    screenshotRef,
    handleLeaveCanvas,
  } = useCanvasHelpers

  const {
    setShowModal,
    setShowDocs,
    setShowTemplatePage,
  } = useCreateHelpers


  const {
    createVersion,
    getTemplate,
    getTemplates,
    getVersions,
  } = useFetchHelpers()
  
  
  

  // STATE VALUES
  const [showWildlifeSearch, setShowWildlifeSearch] = useState(false)
  const [selectedElement, setSelectedElement] = useState(null)
  const [elementInfo, setElementInfo] = useState({})
  const [seperatorInfo, setSeperatorInfo] = useState({})
  const [dragType, setDragType] = useState(null)
  const [initialIndex, setInitialIndex] = useState(null)
  const [initialOrder, setInitialOrder] = useState(null)
  const [lastIndex, setLastIndex] = useState(null)
  const [moving, setMoving] = useState(false)
  const [display, setDisplay] = useState(previewElements)
  const [blocks, setBlocks] = useState({})
  const [invalid, setInvalid] = useState(false)
  const [invalidIDX, setInvalidIDX] = useState(null)
  const [shownSeperators, setShownSeperators] = useState({})
  const [seperatorUpdate, setSeperatorUpdate] = useState(0)
  const [actionArray, setActionArray] = useState([])
  const [actionIndex, setActionIndex] = useState(0)
  const [isStatic, setIsStatic] = useState(true)
  const [checkedItems, setCheckedItems] = useState({})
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
  const inputs = {
    singleLineText: true,
    checkBox: true,
    drawing: true,
    slider: true,
    longitudeLatitude: true,
    timestamp: true,
    date: true,
    temperature: true,
    windSpeed: true,
    windDirection: true,
    precipitation: true,
    address: true,
    map: true,
    wildlifeSearch: true,
    // plantSearch: true,
    signature: true,
    consumerImage: true,
    radio: true,
    multiLineText: true,
    image: true,
  }
  
  
  
  
  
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
    findSeperators(newElements.sort((a, b) => a.index - b.index))
    setLastIndex(index)
    setPreviewElements(newElements)
    setSeperatorUpdate(prev => prev + 1)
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
    const [oldSeperators, oldBlocks] = findSeperators(usedElements, false)
    setActionIndex(prev => prev + 1)
    let newArray = actionIndex >= actionArray.length ? [...actionArray] : actionArray.slice(0, actionIndex)
    const newAction = {
      elements: initialOrder,
      elementInfo: elementInfo,
      seperatorInfo: oldSeperators,
      blocks: oldBlocks,
    }
    newArray.push(newAction)
    setActionArray(newArray)
    setLastIndex(null)
    setElementInfo(newElements)
    setSelectedElement(null)
    setSeperatorUpdate(prev => prev + 1)
    dragY.value = 0
    
  }).runOnJS(true)

  
  
  
  
  
  // useEffects

  // useEffect(() => {
  //   console.log("elementInfo", elementInfo)
  // }, [JSON.stringify(elementInfo)])


  useEffect(() => {
    findSeperators(display.sort((a, b) => a.index - b.index))
    setSeperatorUpdate(prev => prev + 1)
  }, [JSON.stringify(display)])



  
  
  
  
  
  // FUNCTIONS

  const getElementInfo = () => {
    const newElementInfo = {}
    const sortedElements = previewElements.sort((a, b) => a.index - b.index)
    for (let i in sortedElements) {
      i = parseInt(i)
      const element = sortedElements[i]
      const top = sortedElements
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
      newElementInfo[element.elementID] = {
        ...elementInfo[element.elementID],
        y: top,
        text: element.text
      }
    }
    return newElementInfo
  }

  const sortedIndex = (value) => {
    const elementInfo = getElementInfo()
    const elements = Object.keys(elementInfo)
    .map((key) => 
      key === selectedElement.elementID 
      ? {...elementInfo[key], y: value - getResponsiveHeight(4)} 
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
      if (inputs[e.elementType] === true && (idx === 0 || elements[idx - 1].elementType === "seperator")) {
        index = idx
        return true
      } else {
        return false
      }
    }), index]
  }

  const findSeperators = (elements, set = true) => {
    const newShown = {}
    const newBlocks = {}
    let sorted = []
    for (let i in elements) {
      i = parseInt(i)
      const e = elements[i]
      if (e.elementType === "text") {
        if (elements[(i) + 1] && inputs[elements[(i) + 1]?.elementType] === true && i !== 0) {
          sorted.push(e)
          newShown[e.elementID] = true
        } else if (elements[(i) - 1] && inputs[elements[(i) - 1]?.elementType] === true) {
          sorted.push(e)
          newShown[e.elementID] = true
        }
      }
    }
    sorted = sorted.sort((a, b) => a.index - b.index)
    for (let i in sorted) {
      i = parseInt(i)
      const e = sorted[i]
      let bS = 0
      let aE = 0
      if (i === 0) {
        aE = sorted[i + 1] ? sorted[i + 1].index : elements.length
        newBlocks[e.elementID] = {
          bS: bS,
          aE: aE,
          index: e.index
        }
      } else {
        bS = sorted[i - 1].index
        aE = sorted[i + 1] ? sorted[i + 1].index : elements.length
        newBlocks[e.elementID] = {
          bS: bS,
          aE: aE,
          index: e.index
        }
      }
    }
    if (set) {
      setShownSeperators(newShown)
      setBlocks(newBlocks)
    }
    return [newShown, newBlocks]
  }

  const handleCheckboxPress = (item) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };





  
  
  
  
  // HANDLERS
  const handleSelectElement = (element, dragType) => {
    dragY.value = 0
    setLastIndex(previewElements.findIndex(i => i.elementID === element.elementID))
    setSelectedElement(element)
    setDragType(dragType)
    setInitialIndex(element.index)
    setInitialOrder(previewElements)
  }

  const handleBlockUp = (element) => {
    const info = blocks[element.elementID]
    const after = previewElements.slice(info.index, info.aE)
    let newElements = [...previewElements]
    for (let i = info.index; i < info.aE; i++) {
      newElements[i] = "DELETE"
    }
    newElements.splice(info.bS , 0, ...after)
    newElements = newElements.filter(e => e !== "DELETE")
    
    
    const sortedElements = newElements.map((item, idx) => {
      return {...item, index: idx}
    })
    
    const newElementInfo = {}

    setActionIndex(prev => prev + 1)
    let newArray = actionIndex >= actionArray.length ? [...actionArray] : actionArray.slice(0, actionIndex)
    const newAction = {
      elements: previewElements,
      elementInfo: elementInfo,
      seperatorInfo: shownSeperators,
      blocks: blocks,
    }
    newArray.push(newAction)
    setActionArray(newArray)
    const [newShown, newBlocks] = findSeperators(sortedElements)
    for (let i in sortedElements) {
      i = parseInt(i)
      const element = sortedElements[i]
      const top = sortedElements
      .slice(0, i + 1)
      .reduce((acc, el, idx) => {
        if (idx === i) {
          if (newShown[el.elementID]) {
            return acc + getResponsiveHeight(92)
          }
          return acc
        } else {
          return acc
          + elementInfo[el.elementID].height
          + (i + 1 * getResponsiveHeight(4))
          + (newShown[el.elementID] ? getResponsiveHeight(92) : 0)
        }
      }, getResponsiveHeight(4))
      newElementInfo[element.elementID] = {
        ...elementInfo[element.elementID],
        y: top
      }
    }
    setElementInfo(newElementInfo)
    setPreviewElements(sortedElements)
    setSeperatorUpdate(prev => prev + 1)
  }

  const handleBlockDown = (element) => {
    const info = blocks[element.elementID]
    const before = previewElements.slice(info.bS, info.index)
    let newElements = [...previewElements]
    for (let i = info.bS; i < info.index; i++) {
      newElements[i] = "DELETE"
    }
    newElements.splice(info.aE , 0, ...before)
    newElements = newElements.filter(e => e !== "DELETE")
    
    
    const newElementInfo = {}
    setActionIndex(prev => prev + 1)
    let newArray = actionIndex >= actionArray.length ? [...actionArray] : actionArray.slice(0, actionIndex)
    const newAction = {
      elements: previewElements,
      elementInfo: elementInfo,
      seperatorInfo: shownSeperators,
      blocks: blocks,
    }
    newArray.push(newAction)
    setActionArray(newArray)

    const sortedElements = newElements.map((item, idx) => {
      return {...item, index: idx}
    })
    

    const [newShown, newBlocks] = findSeperators(sortedElements)
    for (let i in sortedElements) {
      i = parseInt(i)
      const element = sortedElements[i]
      const top = sortedElements
      .slice(0, i + 1)
      .reduce((acc, el, idx) => {
        if (idx === i) {
          if (newShown[el.elementID]) {
            return acc + getResponsiveHeight(92)
          }
          return acc
        } else {
          return acc
          + elementInfo[el.elementID].height
          + (i + 1 * getResponsiveHeight(4))
          + (newShown[el.elementID] ? getResponsiveHeight(92) : 0)
        }
      }, getResponsiveHeight(4))
      newElementInfo[element.elementID] = {
        ...elementInfo[element.elementID],
        y: top
      }
    }
    setElementInfo(newElementInfo)
    setPreviewElements(sortedElements)
    setSeperatorUpdate(prev => prev + 1)
  }


  const handleUndo = () => {
    if (actionIndex === actionArray.length) {
      const newAction = {
        elements: previewElements,
        elementInfo: elementInfo,
        seperatorInfo: shownSeperators,
        blocks: blocks,
      }
      setActionArray(prev => [...prev, newAction])
    }
    if (actionIndex === 0) return
    const newActionIndex = actionIndex - 1
    const newAction = actionArray[newActionIndex]
    console.log(newActionIndex, actionIndex)
    setActionIndex(newActionIndex)
    setPreviewElements(newAction.elements)
    setElementInfo(newAction.elementInfo)
    setShownSeperators(newAction.seperatorInfo)
    setBlocks(newAction.blocks)
    setSeperatorUpdate(prev => prev + 1)
  }

  const handleRedo = () => {
    if (actionIndex === actionArray.length) return
    if (actionIndex === actionArray.length - 1) {
      setActionIndex(actionIndex + 1)
      return

    }
    const newActionIndex = actionIndex + 1
    const newAction = actionArray[newActionIndex]
    setActionIndex(newActionIndex)
    setPreviewElements(newAction.elements)
    setElementInfo(newAction.elementInfo)
    setShownSeperators(newAction.seperatorInfo)
    setBlocks(newAction.blocks)
    setSeperatorUpdate(prev => prev + 1)
  }

  const handleSubmit = async () => {
    const uri = await captureRef(screenshotRef, {format: 'png', quality: 1})
    await createVersion(docInfo.formID, previewElements, uri, false)
    const {template, elements} = await getTemplate(docInfo.formID)
    const docs = await getTemplates()
    const versions = await getVersions(docInfo.formID)
    setVersions(versions)
    setForms(docs)
    setElements(elements)
    setDocInfo(template)
    setPopulateModal(true)
    setShowModal(true)
  }
  
  const handleBack = () => {
    if (cameFromModal) {
      setCameFromModal(false)
      setShowPreviewMode(false)
      handleLeaveCanvas()
    } else {
      setShowPreviewMode(false)
    }
  }
  
  

  return {
    showWildlifeSearch, setShowWildlifeSearch,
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
    seperatorUpdate, setSeperatorUpdate,
    isStatic, setIsStatic,
    checkedItems,

    drag,
    selectedHeight,
    dragY,

    handleCheckboxPress,
    handleSelectElement,
    handleBlockUp,
    handleBlockDown,
    handleRedo,
    handleUndo,
    handleSubmit,
    handleBack,
  }
}

export default usePreviewHelpers;
