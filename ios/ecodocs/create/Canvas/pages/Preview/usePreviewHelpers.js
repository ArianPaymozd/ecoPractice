import { useEffect, useRef, useState } from "react"
import { View } from "react-native"
import { Gesture } from "react-native-gesture-handler"
import { runOnJS, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import useFetchHelpers from "../../../../useFetchHelpers"
import { useGlobalState } from "../../../../Context"
import { captureRef } from 'react-native-view-shot';
import { useDispatch } from "react-redux"
import { replaceDocInfo, replaceElements, replacePreviewElements, replaceVersions } from "../../../../slices/docsDataSlice"
import { replaceForms } from "../../../../../slices/globalDataSlice"
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice"

const usePreviewHelpers = ({useCanvasHelpers, useCreateHelpers}) => {

  // CONTEXT VALUES
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    docInfo,
    setPopulateModal,
    previewElements,
    cameFromModal, setCameFromModal,
    setShowPreviewMode,
    elements,
  } = useGlobalState()

  const {
    screenshotRefs,
    handleLeaveCanvas,
    emptyTables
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
    updateElements,
  } = useFetchHelpers()
  
  
  

  // STATE VALUES
  const [requiredQuestions, setRequiredQuestions] = useState(0)
  const [optionalQuestions, setOptionalQuestions] = useState(0)
  const [required, setRequired] = useState(true)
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
  const [updateTop, setUpdateTop] = useState(0)
  const [heightsFound, setHeightsFound] = useState({})
  const [totalHeight, setTotalHeight] = useState(0)
  const [showAssignConditional, setShowAssignConditional] = useState(false)
  const [selectedConditional, setSelectedConditional] = useState(null)
  const [displaySeperators, setDisplaySeperators] = useState(
    previewElements.filter((e) => e.elementType === "text").map(e => {
      return {
        elementID: e.elementID,
        elementType: "seperator",
        index: e.index,
      }
    })
  )

  const dispatch = useDispatch()
  // if theres a visible seperator above a thing add the height to getTop in animatedItem, mark the visible ones by linking the seperator to teh text element and marking it as used, i think i can use a sharedValue
  
  
  // REFS
  
  const listRef = useRef(null)
  const listDisplayRef = useRef(null)
  const initialListRef = useRef(null)
  const curNodeRef = useRef(null)
  const lastSwitchedRef = useRef(null)
  const initialNextRef = useRef(null)
  const initialPrevRef = useRef(null) 
  const switchState = useRef(0)
  const undo = useRef([])
  const redo = useRef([])
  
  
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
    cloudCover: true,
    humidity: true,
  }


  class Node {
    constructor(value) {
      this.value = value;
      this.height = null;
      this.top = 0;
      this.next = null;
      this.prev = null;
    }
  }
  
  class List {
    constructor() {
      this.head = null;
      this.tail = null;
      this.size = 0;
      this.seperators = []
      this.height = null
    }
  

    returnList(full = false) {
      let current = this.head;
      let result = [];
      let i = 0
      while (current) {
        result.push(full ? {...current.value, index: i} : current.value.elementID)
        current = current.next;
        i++
      }
      return result
    }

    reOrderList(order) {
      const tempHead = this.head
      this.head = null
      this.tail = null
      this.seperators = []
      this.size = 0
      for (let i of order) {
        let current = tempHead
        while (current && current.value.elementID !== i.elementID) {
          current = current.next;
        }
        this.append(i, current.height)
      }
      this.updateTops()
    }

    // Add a node to the end of the list
    append(value, height = 0) {
      const newNode = new Node(value);
      newNode.height = height
      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
      }
      this.size++;
    }
  
    // Add a node to the beginning of the list
    prepend(value) {
      const newNode = new Node(value);
      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
      }
      this.size++;
    }
  
    // Remove a node by value
    remove(value) {
      if (!this.head) return null;
  
      if (this.head.value === value) {
        this.head = this.head.next;
        if (this.head) {
          this.head.prev = null;
        } else {
          this.tail = null;
        }
        this.size--;
        return;
      }
  
      let current = this.head;
      while (current && current.value !== value) {
        current = current.next;
      }
  
      if (current) {
        if (current.next) {
          current.next.prev = current.prev;
        } else {
          this.tail = current.prev;
        }
        if (current.prev) {
          current.prev.next = current.next;
        }
        this.size--;
      }
    }
  
    // Find a node by value
    find(id) {
      let current = this.head;
      while (current && current.value.elementID !== id) {
        current = current.next;
      }
      return current;
    }

    editNodeValue(value) {
      const node = this.find(value.elementID)
      if (!node) return
      node.value = value
    }


    updateTops() {
      let current = this.head;
      let top = 0;
      let height = 0;
      while (current) {
        current.top = top;
        height += current.height
        animatedList.value[current.value.elementID] = top
        top += current.height + getResponsiveHeight(40);
        height += getResponsiveHeight(40)
        if (current.next?.value.elementType === "text" && !current.next?.value.subID) {
          top += getResponsiveHeight(92)
          height += getResponsiveHeight(92)
          this.seperators.push(current.next)
        }
        current = current.next;
      }
      this.height = height
    }

    moveUp(value, y) {
      const node = this.find(value);
      if (!node || !node.prev) return ;
      if (y > node.prev.top) return ;
  
      const prevNode = node.prev;
      const nextNode = node.next;
  
      // Swap node with prevNode
      node.prev = prevNode.prev;
      node.next = prevNode;
      prevNode.prev = node;
      prevNode.next = nextNode;
  
      if (node.prev) {
        node.prev.next = node;
      } else {
        this.head = node;
      }
  
      if (nextNode) {
        nextNode.prev = prevNode;
      } else {
        this.tail = prevNode;
      }
      this.updateTops()
    }

    moveDown(value) {
      const node = this.find(value);
      if (!node || !node.next) return;
  
      const nextNode = node.next;
      const prevNode = node.prev;
      const nextNextNode = nextNode.next;
  
      // Swap node with nextNode
      node.next = nextNextNode;
      node.prev = nextNode;
      nextNode.next = node;
      nextNode.prev = prevNode;
  
      if (prevNode) {
        prevNode.next = nextNode;
      } else {
        this.head = nextNode;
      }
  
      if (nextNextNode) {
        nextNextNode.prev = node;
      } else {
        this.tail = node;
      }
      this.updateTops()
    }

    switchNodes(value1, value2) {
      if (value1 === value2) return;
  
      const node1 = this.find(value1);
      const node2 = this.find(value2);
  
      if (!node1 || !node2) return;
  
      const node1Prev = node1.prev;
      const node1Next = node1.next;
      const node2Prev = node2.prev;
      const node2Next = node2.next;
  
      if (node1.next === node2) {
        // node1 and node2 are adjacent, node1 comes before node2
        node1.next = node2Next;
        node1.prev = node2;
        node2.next = node1;
        node2.prev = node1Prev;
  
        if (node1Prev) {
          node1Prev.next = node2;
        } else {
          this.head = node2;
        }
  
        if (node2Next) {
          node2Next.prev = node1;
        } else {
          this.tail = node1;
        }
      } else if (node2.next === node1) {
        // node1 and node2 are adjacent, node2 comes before node1
        node2.next = node1Next;
        node2.prev = node1;
        node1.next = node2;
        node1.prev = node2Prev;
  
        if (node2Prev) {
          node2Prev.next = node1;
        } else {
          this.head = node1;
        }
  
        if (node1Next) {
          node1Next.prev = node2;
        } else {
          this.tail = node2;
        }
      } else {
        // node1 and node2 are not adjacent
        if (node1Prev) {
          node1Prev.next = node2;
        } else {
          this.head = node2;
        }
  
        if (node1Next) {
          node1Next.prev = node2;
        } else {
          this.tail = node2;
        }
  
        if (node2Prev) {
          node2Prev.next = node1;
        } else {
          this.head = node1;
        }
  
        if (node2Next) {
          node2Next.prev = node1;
        } else {
          this.tail = node1;
        }
  
        node1.next = node2Next;
        node1.prev = node2Prev;
        node2.next = node1Next;
        node2.prev = node1Prev;
      }
      this.updateTops()
    }


    switchSections(startValue1, endValue1, startValue2, endValue2) {
      const startNode1 = this.find(startValue1);
      const endNode1 = this.find(endValue1);
      const startNode2 = this.find(startValue2);
      const endNode2 = this.find(endValue2);
  
      if (!startNode1 || !endNode1 || !startNode2 || !endNode2) return;
  
      const startNode1Prev = startNode1.prev;
      const endNode2Next = endNode2.next;
  
      // Detach sections
      if (startNode1Prev) {
        startNode1Prev.next = startNode2;
      } else {
        this.head = startNode2;
      }
  
      if (endNode2Next) {
        endNode2Next.prev = endNode1;
      } else {
        this.tail = endNode1;
      }
  
      // Swap sections
      startNode2.prev = startNode1Prev;
      endNode1.next = endNode2Next;
      startNode1.prev = endNode2;
      endNode2.next = startNode1;
      this.updateTops()
    }
  

    addHeight(id, height) {
      const node = this.find(id);
      if (!node) return;
      if (node.value.elementType === "text") {
        node.height = height;
      } else {
        node.height = height + getResponsiveHeight(8);
      }
      setHeightsFound(prev => ({
        ...prev,
        [id]: height
      }))
    }

    getHeights() {
      let current = this.head;
      let result = [];
      while (current) {
        if (current.height) result.push(current.height)
        current = current.next;
      }
      return result
    }

    print() {
      let current = this.head;
      let result = '';
      while (current) {
        result += current.value.elementType + ' -> ';
        current = current.next;
      }
    }
  }
  
  // Example usage:
  
  
  
  
  
  // ANIMATIONs
  const dragY = useSharedValue(0)
  const selectedHeight = useSharedValue(0)
  const animatedList = useSharedValue({})
  const animating = useSharedValue(false)
  const initialY = useSharedValue(0)


  const drag = Gesture.Pan()
  .onStart(() => {
    dragY.value = 0
  })
  .onUpdate(async (event) => {
    if (animating.value) return
    const {translationY} = event
    dragY.value = translationY
    if (!curNodeRef.current) return
    const realY = initialY.value + translationY
    // if (dragType === "move") {
      if (
        curNodeRef.current.prev 
        && realY > curNodeRef.current.prev?.top 
        && realY < curNodeRef.current.prev?.top + curNodeRef.current.prev?.height 
        && curNodeRef.current.prev?.value.elementType === "radio"
        && curNodeRef.current.prev?.value.conditional
        && curNodeRef.current.value.subID !== curNodeRef.current.prev?.value.elementID
      ) handleAddHeight(curNodeRef.current.prev?.value.elementID)
      if (
        curNodeRef.current.next 
        && realY > curNodeRef.current.next?.top 
        && realY < curNodeRef.current.next?.top + curNodeRef.current.next?.height 
        && curNodeRef.current.next?.value.elementType === "radio"
        && curNodeRef.current.next?.value.conditional
        && curNodeRef.current.value.subID !== curNodeRef.current.next?.value.elementID
      ) handleAddHeight(curNodeRef.current.next?.value.elementID)
      if (curNodeRef.current.value.subID) {
        const parent = listRef.current.find(curNodeRef.current.value.subID)
        if (
          realY > (parent.top + parent.height + parent.value.addHeight) - 10
          || realY < parent.top
        ) {
          const newSubElement = {...curNodeRef.current.value}
          delete newSubElement.subID
          const newElement = {...parent.value}
          newElement.addHeight -= curNodeRef.current.height + getResponsiveHeight(8)
          console.log("SUBS", listRef.current.returnList(true).filter(e => e.subID === newElement.elementID).length)
          if (listRef.current.returnList(true).filter(e => e.subID === newElement.elementID).length === 1) {
            delete newElement.addHeight
            delete newElement.toggler
          }
          listRef.current.editNodeValue(newElement)
          listRef.current.editNodeValue(newSubElement)
          setUpdateTop(prev => prev + 1)
        }
      }
      if (curNodeRef.current.prev && realY <= curNodeRef.current.prev?.top ) moveItem("up", realY)
      if (curNodeRef.current.next && realY >= curNodeRef.current.next?.top ) moveItem("down", realY)
      
      
    // }
    // if (dragType === "switch") {
    //   if (curNodeRef.current.prev && realY <= curNodeRef.current.prev?.top ) switchItem("up", realY)
    //   if (curNodeRef.current.next && realY >= curNodeRef.current.next?.top ) switchItem("down", realY)
    // }
    // const currentY = elementInfo[selectedElement.elementID].y + translationY
    // const index = sortedIndex(currentY)
    // const newElementsOrder = dragType === "move" ? moveItem(velocityY) : switchItem([...initialOrder], index)
    // const newElements = previewElements.map((item) => {
    //   const newIndex = newElementsOrder.findIndex((element) => element.elementID === item.elementID)

    //   return {...item, index: newIndex}
    // })
    // const [newInvalid, invalidIndex] = isInvalid(newElements)
    // if (newInvalid !== invalid) {
    //   setInvalid(newInvalid)
    //   setInvalidIDX(invalidIndex)
    // }
    // if (compare(newElements, previewElements)) return
    // findSeperators(newElements.sort((a, b) => a.index - b.index))
    // setLastIndex(index)
    // setPreviewElements(newElements)
    // setSeperatorUpdate(prev => prev + 1)
  })
  .onEnd(() => {
    curNodeRef.current = null
    lastSwitchedRef.current = null
    dragY.value = 0
    switchState.current = 0
    listRef.current.updateTops()
    setUpdateTop(prev => prev + 1)
    undo.current.push(initialOrder)
    // if (!selectedElement) return
    // const usedElements = invalid ? initialOrder : previewElements
    // if (invalid) {
    //   setPreviewElements(initialOrder)
    //   setInvalid(false)
    //   setInvalidIDX(null)
    // }
    // const newElements = {}
    // const ordered = usedElements.sort((a, b) => a.index - b.index)
    // for (let i in ordered) {
    //   i = parseInt(i)
    //   const element = ordered[i]
    //   const top = ordered
    //   .slice(0, i + 1)
    //   .reduce((acc, el, idx) => {
    //     if (idx === i) {
    //       if (shownSeperators[el.elementID]) {
    //         return acc + getResponsiveHeight(92)
    //       }
    //       return acc
    //     } else {
    //       return acc
    //       + elementInfo[el.elementID].height
    //       + (i + 1 * getResponsiveHeight(4))
    //       + (shownSeperators[el.elementID] ? getResponsiveHeight(92) : 0)
    //     }
    //   }, getResponsiveHeight(4))
    //   newElements[element.elementID] = {
    //     ...elementInfo[element.elementID],
    //     y: top
    //   }
    // }
    // const [oldSeperators, oldBlocks] = findSeperators(usedElements, false)
    // setActionIndex(prev => prev + 1)
    // let newArray = actionIndex >= actionArray.length ? [...actionArray] : actionArray.slice(0, actionIndex)
    // const newAction = {
    //   elements: initialOrder,
    //   elementInfo: elementInfo,
    //   seperatorInfo: oldSeperators,
    //   blocks: oldBlocks,
    // }
    // newArray.push(newAction)
    // setActionArray(newArray)
    // setLastIndex(null)
    // setElementInfo(newElements)
    // setSelectedElement(null)
    // setSeperatorUpdate(prev => prev + 1)
    // dragY.value = 0
    
  }).runOnJS(true)

  
  const handleAddHeight = (id) => {
    const newSubElement = {...curNodeRef.current.value}
    newSubElement.subID = id
    const newElement = {...listRef.current.find(id).value}
    if (newElement.addHeight) {
      newElement.addHeight += curNodeRef.current.height + getResponsiveHeight(8)
    } else {
      newElement.addHeight = curNodeRef.current.height + getResponsiveHeight(8)
    }
    listRef.current.editNodeValue(newElement)
    listRef.current.editNodeValue(newSubElement)
    setUpdateTop(prev => prev + 1)
  }
  
  
  
  // useEffects

  // useEffect(() => {
  //   console.log("elementInfo", elementInfo)
  // }, [JSON.stringify(elementInfo)])

  useEffect(() => {
    const list = new List()
    let newOptional = 0 
    let newRequired = 0
    for (let i of previewElements) {
      const newElement = { ...i }
      if (newElement.required === undefined) {
        newElement['required'] = true
        newRequired++
      } else if (newElement.required === true) {
        newRequired++
      } else if (newElement.required === false) {
        newOptional++
      }
      list.append(newElement)
    }
    setRequiredQuestions(newRequired)
    setOptionalQuestions(newOptional)
    list.print()
    listRef.current = list  
    listDisplayRef.current = list
    setDisplay(previewElements)
  }, [])

  useEffect(() => {
    if (Object.keys(heightsFound).length === display.length) {
      listRef.current.updateTops()
      setTotalHeight(listRef.current.height)
      setUpdateTop(prev => prev + 1)
    }
  }, [JSON.stringify(heightsFound)])

  useEffect(() => {
    for (let element in previewElements) {
      element['required'] = true
    }
  }, [previewElements])



  
  
  
  
  
  // FUNCTIONS

  // const getElementInfo = () => {
  //   const newElementInfo = {}
  //   const sortedElements = previewElements.sort((a, b) => a.index - b.index)
  //   for (let i in sortedElements) {
  //     i = parseInt(i)
  //     const element = sortedElements[i]
  //     const top = sortedElements
  //     .slice(0, i + 1)
  //     .reduce((acc, el, idx) => {
  //       if (idx === i) {
  //         if (shownSeperators[el.elementID]) {
  //           return acc + getResponsiveHeight(92)
  //         }
  //         return acc
  //       } else {
  //         return acc
  //         + elementInfo[el.elementID].height
  //         + (i + 1 * getResponsiveHeight(4))
  //         + (shownSeperators[el.elementID] ? getResponsiveHeight(92) : 0)
  //       }
  //     }, getResponsiveHeight(4))
  //     newElementInfo[element.elementID] = {
  //       ...elementInfo[element.elementID],
  //       y: top,
  //       text: element.text
  //     }
  //   }
  //   return newElementInfo
  // }

  // const sortedIndex = (value) => {
  //   const elementInfo = getElementInfo()
  //   const elements = Object.keys(elementInfo)
  //   .map((key) => 
  //     key === selectedElement.elementID 
  //     ? {...elementInfo[key], y: value - getResponsiveHeight(4)} 
  //     : elementInfo[key]
  //   )
  //   .sort((a, b) => a.y - b.y)
  //   const index = elements.findIndex((item) => item.elementID === selectedElement.elementID)
  //   return index
  // }

  const moveItem = async (dir, y) => {
    animating.value = true
    if (dir === "up" && y <= curNodeRef.current.prev.top) {
      listRef.current.moveUp(curNodeRef.current.value.elementID, y)
    } 
    if (dir === "down" && y >= curNodeRef.current.next.top) {
      listRef.current.moveDown(curNodeRef.current.value.elementID, y)
    }
    const newCur = listRef.current.find(curNodeRef.current.value.elementID)
    curNodeRef.current = newCur
    setUpdateTop(prev => prev + 1)
    animating.value = false
  };

  const switchItem = (dir, y) => {
    animating.value = true
    const prevID = curNodeRef.current.prev ? curNodeRef.current.prev.value.elementID : null
    const nextID = curNodeRef.current.next ? curNodeRef.current.next.value.elementID : null
    const prevTop = curNodeRef.current.prev ? curNodeRef.current.prev.top : null
    const nextTop = curNodeRef.current.next ? curNodeRef.current.next.top : null
    if (
      lastSwitchedRef.current 
      && (y <= prevTop || y >= nextTop) 
      && !(dir === "down" && switchState.current === -1) 
      && !(dir === "up" && switchState.current === 1)
    ) {
      listRef.current.switchNodes(curNodeRef.current.value.elementID, lastSwitchedRef.current)
    } 
    if (dir === "up" && y <= prevTop) {
      lastSwitchedRef.current = prevID
      listRef.current.switchNodes(curNodeRef.current.value.elementID, prevID)
      switchState.current -= 1
    } 
    if (dir === "down" && y >= nextTop) {
      lastSwitchedRef.current = nextID
      listRef.current.switchNodes(curNodeRef.current.value.elementID, nextID)
      switchState.current += 1
    }
    const newCur = listRef.current.find(curNodeRef.current.value.elementID)
    curNodeRef.current = newCur
    setUpdateTop(prev => prev + 1)
    animating.value = false
  };

  // const compare = (newElements, oldElements) => {
  //   for (const i of newElements) {
  //     if (i.index !== oldElements.find(e => e.elementID === i.elementID).index) {
  //       return false
  //     }
  //   }
  //   return true;
  // };

  // const isInvalid = (elements) => {
  //   let index = null
  //   return [elements.some((e, idx) => {
  //     if (inputs[e.elementType] === true && (idx === 0 || elements[idx - 1].elementType === "seperator")) {
  //       index = idx
  //       return true
  //     } else {
  //       return false
  //     }
  //   }), index]
  // }

  // const findSeperators = (elements, set = true) => {
  //   const newShown = {}
  //   const newBlocks = {}
  //   let sorted = []
  //   for (let i in elements) {
  //     i = parseInt(i)
  //     const e = elements[i]
  //     if (e.elementType === "text") {
  //       if (elements[(i) + 1] && inputs[elements[(i) + 1]?.elementType] === true && i !== 0) {
  //         sorted.push(e)
  //         newShown[e.elementID] = true
  //       } else if (elements[(i) - 1] && inputs[elements[(i) - 1]?.elementType] === true) {
  //         sorted.push(e)
  //         newShown[e.elementID] = true
  //       }
  //     }
  //   }
  //   sorted = sorted.sort((a, b) => a.index - b.index)
  //   for (let i in sorted) {
  //     i = parseInt(i)
  //     const e = sorted[i]
  //     let bS = 0
  //     let aE = 0
  //     if (i === 0) {
  //       aE = sorted[i + 1] ? sorted[i + 1].index : elements.length
  //       newBlocks[e.elementID] = {
  //         bS: bS,
  //         aE: aE,
  //         index: e.index
  //       }
  //     } else {
  //       bS = sorted[i - 1].index
  //       aE = sorted[i + 1] ? sorted[i + 1].index : elements.length
  //       newBlocks[e.elementID] = {
  //         bS: bS,
  //         aE: aE,
  //         index: e.index
  //       }
  //     }
  //   }
  //   if (set) {
  //     setShownSeperators(newShown)
  //     setBlocks(newBlocks)
  //   }
  //   return [newShown, newBlocks]
  // }

  const handleCheckboxPress = (item) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };





  
  
  
  
  // HANDLERS
  const handleRequirement = (element) => {
    const newElement = {...element}
    if (newElement.required === undefined || newElement.required === false) {
      newElement['required'] =  true;
    } else {
      newElement['required'] = !newElement.required;
    }
    listRef.current.editNodeValue(newElement)
    setUpdateTop(prev => prev + 1)
    setRequiredQuestions(prev => prev + (newElement.required ? 1 : -1))
    setOptionalQuestions(prev => prev + (newElement.required ? -1 : 1))
    //console.log(listRef.current.find(element.elementID))
  };

  const handleSelectElement = (element, dragType) => {
    dragY.value = 0
    curNodeRef.current = element
    initialListRef.current = listRef.current
    initialY.value = element.top
    setUpdateTop(prev => prev + 1)
    const order = listRef.current.returnList(true)
    setInitialOrder(order)
    // if (dragType === "switch") {
    //   initialNextRef.current = element.next?.value.elementID || null
    //   initialPrevRef.current = element.prev?.value.elementID || null
    // }
    // setLastIndex(previewElements.findIndex(i => i.elementID === element.elementID))
    // setSelectedElement(element)
    // setDragType(dragType)
    // setInitialIndex(element.index)
    // setInitialOrder(previewElements)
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
    dispatch(replacePreviewElements(sortedElements))
    setSeperatorUpdate(prev => prev + 1)
  }

  const handleBlockDown = (start, end, start2, end2) => {
    const s = listRef.current.find(start)
    const e = listRef.current.find(end)
    const s2 = listRef.current.find(start2)
    const e2 = listRef.current.find(end2)
    listRef.current.switchSections(start, end, start2, end2)
    setUpdateTop(prev => prev + 1)
  }

  const handleAssignConditional = (option) => {
    const curOrder = listRef.current.returnList(true)
    undo.current.push(curOrder)
    const newElement = {...selectedConditional}
    newElement.toggler = option
    setSelectedConditional(newElement)
    listRef.current.editNodeValue(newElement)
  }


  const handleUndo = () => {
    if (undo.current.length === 0) return
    const order = undo.current.pop()
    const curOrder = listRef.current.returnList(true)
    listRef.current.reOrderList(order)
    setUpdateTop(prev => prev + 1)
    redo.current.push(curOrder)
    // if (actionIndex === actionArray.length) {
    //   const newAction = {
    //     elements: previewElements,
    //     elementInfo: elementInfo,
    //     seperatorInfo: shownSeperators,
    //     blocks: blocks,
    //   }
    //   setActionArray(prev => [...prev, newAction])
    // }
    // if (actionIndex === 0) return
    // const newActionIndex = actionIndex - 1
    // const newAction = actionArray[newActionIndex]
    // setActionIndex(newActionIndex)
    // setPreviewElements(newAction.elements)
    // setElementInfo(newAction.elementInfo)
    // setShownSeperators(newAction.seperatorInfo)
    // setBlocks(newAction.blocks)
    // setSeperatorUpdate(prev => prev + 1)
  }

  const handleRedo = () => {
    if (redo.current.length === 0) return
    const order = redo.current.pop()
    const curOrder = listRef.current.returnList(true)
    listRef.current.reOrderList(order)
    setUpdateTop(prev => prev + 1)
    undo.current.push(curOrder)
  }

  const handleSubmit = async () => {
    if (listRef.current.returnList(true).some(e => {console.log(e.addHeight, e.toggler); return e.addHeight > 5 && isNaN(e.toggler)})) {
      dispatch(replacePopupMsg({ message: `Select an option for your sub questions`, success: false }));
      dispatch(triggerPopupMsgClear())
      return
    }
    const list = listRef.current.returnList(true)
    let create = false
    for (const i in list) {
      const e = list[i]
      if (e.elementID !== previewElements[i].elementID) {
        create = true
        break
      }
    }
    console.log("CREATE", create)
    if (create) {
      const newElements = listRef.current.returnList(true)
      let tablePlaces = {}
      for (let i in newElements) {
        let e = newElements[i]
        if (e.cellID) {
          const table = elements.find(el => el.cells && el.cells.some(c => c.id === e.cellID))
          console.log(elements)
          let tableID = table?.elementID
          if (!tablePlaces[tableID] && table !== undefined) {
            tablePlaces[tableID] = i
          }
        }
      }
      for (const id of Object.keys(tablePlaces)) {
        const table = elements.find(e => e.elementID === id)
        newElements.splice(tablePlaces[id], 0, table)
      }
      for (const table of Object.values(emptyTables)) {
        newElements.push(table)
      }
      const uri = await captureRef(screenshotRefs.current[0], {format: 'png', quality: 1})
      await createVersion(docInfo.formID, newElements, docInfo.height, docInfo.width, uri, true)
      const {template, elements : serverEls} = await getTemplate(docInfo.formID)
      const docs = await getTemplates()
      const versions = await getVersions(docInfo.formID)
      dispatch(replaceVersions(versions))
      dispatch(replaceForms(docs))
      dispatch(replaceElements(serverEls))
      dispatch(replaceDocInfo(template))
    }
    setPopulateModal(true)
    setShowModal(true)
  }
  
  const handleBack = () => {
    const newElements = listRef.current.returnList(true)
    let tablePlaces = {}
    for (let i in newElements) {
      let e = newElements[i]
      if (e.cellID) {
        const table = elements.find(el => el.cells && el.cells.some(c => c.id === e.cellID))
        console.log(elements)
        let tableID = table?.elementID
        if (!tablePlaces[tableID] && table !== undefined) {
          tablePlaces[tableID] = i
        }
      }
    }
    for (const id of Object.keys(tablePlaces)) {
      const table = elements.find(e => e.elementID === id)
      newElements.splice(tablePlaces[id], 0, table)
    }
    for (const table of Object.values(emptyTables)) {
      newElements.push(table)
    }

    dispatch(replacePreviewElements(newElements))
    dispatch(replaceElements(newElements))
    if (cameFromModal) {
      setCameFromModal(false)
      setShowPreviewMode(false)
      handleLeaveCanvas()
    } else {
      setShowPreviewMode(false)
    }
  }

  const handleToggleStatic = () => {
    if (isStatic) {
      setIsStatic(false)
    } else {
      const newDisplay = listRef.current.returnList(true)
      setDisplay(newDisplay)
      setIsStatic(true)
    }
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
    seperatorUpdate, setSeperatorUpdate,
    isStatic, setIsStatic,
    checkedItems,
    updateTop, setUpdateTop,
    heightsFound, setHeightsFound,
    totalHeight, setTotalHeight,
    showAssignConditional, setShowAssignConditional,
    selectedConditional, setSelectedConditional,
    optionalQuestions, setOptionalQuestions,
    requiredQuestions, setRequiredQuestions,
    required, setRequired,


    listRef,
    listDisplayRef,
    curNodeRef,
    animatedList,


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
    handleAssignConditional,
    handleToggleStatic,
    handleRequirement,
  }
}

export default usePreviewHelpers;
