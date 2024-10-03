import { useEffect, useRef, useState } from "react";
import { useUniversalState } from "../../../Context";
import { StyleSheet } from "react-native"

import { RollInRight, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { Gesture } from "react-native-gesture-handler";
import { useGlobalState } from "../../Context";
import useFetchHelpers from "../../useFetchHelpers";

const useCanvasHelpers = () => {

  // CONTEXT VALUES
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    docInfo, setDocInfo,
    elements, setElements
  } = useGlobalState()

  const {
    createVersion
  } = useFetchHelpers()
  
  
  
  // STATE VALUES
  const [showComponentsSlideup, setShowComponentsSlideup] = useState(false)
  const [showPageSlideup, setShowPageSlideup] = useState(false)
  const [showPreviewMode, setShowPreviewMode] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [docDateOrder, setDocDateOrder] = useState("asc")
  const [pageTab, setPageTab] = useState(null)
  const [invalid, setInvalid] = useState(false)
  const [used, setUsed] = useState([])
  const [moving, setMoving] = useState(false)
  const [selected, setSelected] = useState(null)
  const [showTextOptions, setShowTextOptions] = useState(false)
  const [adjustingDimensions, setAdjustingDimensions] = useState(null)
  const [areaSize, setAreaSize] = useState({width: 0, height: 0})
  const [selectedText, setSelectedText] = useState({})
  const [previewElements, setPreviewElements] = useState(null)
  const [newPreview, setNewPreview] = useState([])
  const [cellAdjustment, setCellAdjustment] = useState(null)
  const [selectedCell, setSelectedCell] = useState(null)
  const [editingTable, setEditingTable] = useState(false)
  const [tableElements, setTableElements] = useState([])
  
  
  
  
  // REFS
  const resizeHeight = useSharedValue(0)
  const resizeWidth = useSharedValue(0)
  const moveHistory = useRef([])
  const moveIndex = useRef(0)
  
  
  
  
  // CONSTANTS
  const canvasWidth = getResponsiveWidth(358)
  const canvasHeight = getResponsiveHeight(463)

  const elementSelection = [
    {
      type: "text",
      x: 0,
      y: 0,
      height: 200,
      width: 200
    }
  ]


  const elementTypes = {
    text: {
      elementType: "text",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 200,
      width: 200,
      rotation: 0,
      linkID: null,
      font: "Arial",
      color: "black",
      text: "",
      fontSize: 12,
      highlighted: []
    },
    singleLineText: {
      elementType: "singleLineText",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 40,
      width: 200,
      rotation: 0,
    },
    table: {
      elementType: "table",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 200,
      width: 300,
      rotation: 0,
      columns: 5,
      rows: 5,
      row_0_height: 40,
      column_0_width: 60,
      row_1_height: 40,
      column_1_width: 60,
      row_2_height: 40,
      column_2_width: 60,
      row_3_height: 40,
      column_3_width: 60,
      row_4_height: 40,
      column_4_width: 60,
    }
  }
  
  
  
  
  
  // ANIMATIONs
  const zoomDifference = useSharedValue({x: 0, y: 0})
  const zoomStart = useSharedValue({x: 0, y: 0})
  const panStart = useSharedValue({x: 0, y: 0})
  const startScale = useSharedValue(0);
  const zooming = useSharedValue(false) 
  const scale = useSharedValue(1);
  const zoomX = useSharedValue(0);
  const zoomY = useSharedValue(0);
  const dragX = useSharedValue (0);
  const dragY = useSharedValue(0);
  const cellStartHeight = useSharedValue(0)
  const cellStartWidth = useSharedValue(0)
  const cellSelectHeight = useSharedValue(0)
  const cellSelectWidth = useSharedValue(0)
  const cellSelectTop = useSharedValue(0)
  const cellSelectLeft = useSharedValue(0)
  const cellSelect = useSharedValue({
    topRow: 0,
    bottomRow: 0,
    leftColumn: 0,
    rightColumn: 0
  })


  const zoomStyles = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: zoomX.value },
      { translateY: zoomY.value },
    ],
  }))

  const dragStyles = useAnimatedStyle(() => ({
    transform: [
      { translateX: dragX.value },
      { translateY: dragY.value },
    ],
    height: resizeHeight.value,
    width: resizeWidth.value,
  }));

  const cellStyles = useAnimatedStyle(() => ({
    height: cellSelectHeight.value,
    width: cellSelectWidth.value,
    top: cellSelectTop.value,
    left: cellSelectLeft.value,
  }))



  const zoom = Gesture.Pinch()
  .onStart((event) => {
    // const canvasX = zoomX.value === 0 ? getResponsiveWidth(16) : zoomX.value
    // const canvasY = zoomY.value
    zooming.value = true
    const middleX = areaSize.width / 2
    const middleY = areaSize.height / 2
    startScale.value = scale.value;
    zoomDifference.value = {x: middleX - event.focalX, y: middleY - event.focalY}
    zoomStart.value = {x: zoomX.value, y: zoomY.value}
  })
  .onUpdate((event) => {
    const {velocity} = event
    scale.value = startScale.value * event.scale
    // zoomX + right
    // zoomY + down
    // differenceX - right
    // differenceY - down
    if (velocity > 0) {
      if (Math.abs(zoomX.value - zoomStart.value.x) < Math.abs(zoomDifference.value.x)) {  
        if (zoomDifference.value.x > 0) {
          zoomX.value = zoomX.value + (5 / scale.value)
        } else {
          zoomX.value = zoomX.value - (5 / scale.value)
        }
      }
      if (Math.abs(zoomY.value - zoomStart.value.y) < Math.abs(zoomDifference.value.y)) {
        if (zoomDifference.value.y > 0) {
          zoomY.value = zoomY.value + (5 / scale.value)
        } else {
          zoomY.value = zoomY.value - (5 / scale.value)
        }
      }
    } else {
      if (zoomX.value > 0) {
        zoomX.value = zoomX.value - (5 / scale.value)
      }
      if (zoomY.value > 0) {
        zoomY.value = zoomY.value - (5 / scale.value)
      }
      if (zoomX.value < 0) {
        zoomX.value = zoomX.value + (5 / scale.value)
      }
      if (zoomY.value < 0) {
        zoomY.value = zoomY.value + (5 / scale.value)
      }
    }
  })
  .onEnd(() => {
    panStart.value = {x: zoomX.value, y: zoomY.value}
    zooming.value = false
  })


  const cellResize = Gesture.Pan()
    .minDistance(1)
    .onStart((event) => {
    })
    .onUpdate((event) => {
      const {translationX, translationY, x, y} = event
      if (cellAdjustment) {
        adjustCell(translationX, translationY)
      }
      if (adjustingDimensions) {
        adjustCellSelection(x - getResponsiveWidth(16), y, cellSelectLeft.value + selected.x, cellSelectTop.value + selected.y)
      }
      
    })
    .onEnd(() => {
      if (cellAdjustment) {
        handleDropElement()
      }  
      if (adjustingDimensions) {
        cellStartHeight.value = cellSelectHeight.value
        cellStartWidth.value = cellSelectWidth.value
        setAdjustingDimensions(null)
      }

    })
    .runOnJS(true);

  
    
  const drag = Gesture.Pan()
    .minDistance(1)
    .onStart((event) => {
      const {x, y, translationX, translationY} = event
      if (!selected) {
        if (zooming.value) return
        panStart.value = {x: zoomX.value, y: zoomY.value}
        return
      }
      resizeHeight.value = selected.height
      resizeWidth.value = selected.width
      if (adjustingDimensions || cellAdjustment) return
      for (const range of used) {
        if (x >= range.xMin && x <= range.xMax && y >= range.yMin && y <= range.yMax) {
          const element = elements.find(doc => doc.elementID === range.id)
          dragX.value = translationX
          dragY.value = translationY
          setSelected(element)
          setMoving(true)
        }
      }
    })
    .onUpdate((event) => {
      const {translationX, translationY} = event
      if (zooming.value) return 
      if (!moving && !adjustingDimensions && !cellAdjustment) {
        if (zooming.value) return 
        zoomX.value = (translationX / scale.value) + panStart.value.x
        zoomY.value = (translationY / scale.value) + panStart.value.y
        return
      }
      if (adjustingDimensions) {
        adjustElementHeight(translationX, translationY)
      }

      if (cellAdjustment) {
        adjustCell(translationX, translationY)
      }
      if (!moving) return
      dragX.value = translationX
      dragY.value = translationY
      const newInvalid = isInvalid(selected.x + translationX, selected.y + translationY, selected.width, selected.height)
      if (newInvalid !== invalid) setInvalid(newInvalid)
    })
    .onEnd(() => {
      if (!moving && !adjustingDimensions && !cellAdjustment) {
        panStart.value = {x: zoomX.value, y: zoomY.value}
        return
      }
      if (!selected) return
      handleDropElement()
    })
    .runOnJS(true);

    const gestures = Gesture.Simultaneous(editingTable ? cellResize : drag, zoom)
  
  
  
  
  
  // useEffects
  useEffect(() => {
    let newUsed = []
    for (const element of elements) {
      if (selected && element.elementID === selected.elementID) continue
      const range = {id: element.elementID, xMin: element.x, xMax: element.x + element.width, yMin: element.y, yMax: element.y + element.height}
      newUsed = [...newUsed, range]
    }
    setUsed(newUsed)
  }, [])

  useEffect(() => {
    if (!selected) return
    resizeHeight.value = selected.height
    resizeWidth.value = selected.width
    dragX.value = 0
    dragY.value = 0
  }, [JSON.stringify(selected)])

  useEffect(() => {
    if (!showPreviewMode) {
      setPreviewElements(null)
    }
  }, [JSON.stringify(showPreviewMode)])
  
  
  
  
  
  
  // FUNCTIONS
  const orderElements = () => {
    const newElements = elements.sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)).filter(doc => doc.elementType !== "singleLineText" || doc.elementType !== "text")
    for (const i in newElements) {
      newElements[i].index = i
    }

    return newElements;
  }

  const resizeTable = (translationX, translationY) => {
    const newElements = [...elements]
    const newTable = {...selected}
    for (let i = 0; i < newTable.rows; i++) {
      newTable[`row_${i}_height`] = newTable[`row_${i}_height`] + (translationY / newTable.rows)
    }
    for (let i = 0; i < newTable.columns; i++) {
      newTable[`column_${i}_width`] = newTable[`column_${i}_width`] + (translationX / newTable.columns)
    }
    newElements.splice(newElements.findIndex(doc => doc.elementID === selected.elementID), 1, newTable)
    setElements(newElements)
  }

  const isInvalid = (x, y, width, height) => {
    const maxX = x + width
    const maxY = y + height
    for (const range of used) {
      if (range.id === selected.elementID) continue
      if (maxX >= range.xMin && maxX <= range.xMax && (y >= range.yMin && y <= range.yMax)) return true

      if (x >= range.xMin && x <= range.xMax && (y >= range.yMin && y <= range.yMax)) return true

      if (maxX >= range.xMin && maxX <= range.xMax && (maxY >= range.yMin && maxY <= range.yMax)) return true

      if (x >= range.xMin && x <= range.xMax && (maxY >= range.yMin && maxY <= range.yMax)) return true

      if (maxX >= range.xMin && maxX <= range.xMax && (y <= range.yMin && maxY >= range.yMax)) return true

      if (x >= range.xMin && x <= range.xMax && (y <= range.yMin && maxY >= range.yMax)) return true
      
      if (x <= range.xMin && maxX >= range.xMax && (maxY >= range.yMin && maxY <= range.yMax)) return true

      if (x <= range.xMin && maxX >= range.xMax && (y >= range.yMin && y <= range.yMax)) return true
    }
    return false
  }



  const adjustCell = (translationX, translationY) => {
    translationX = (translationX / scale.value)
    translationY = (translationY / scale.value)
    let newHeight = selected.height + translationY
    const newElements = [...elements]
    const newTable = {...selected}
    switch (cellAdjustment.type) {
      case "row":
        if (newTable[`row_${cellAdjustment.index - 1}_height`] + translationY >= 10) {
          resizeHeight.value = newHeight
          newTable[`row_${cellAdjustment.index - 1}_height`] += translationY
          cellSelectHeight.value = cellStartHeight.value + translationY
          newElements.splice(newElements.findIndex(doc => doc.elementID === selected.elementID), 1, newTable)
          setElements(newElements)
        }
        break;
      case "column":
        if (newTable[`column_${cellAdjustment.index - 1}_width`] + translationX >= 10 && newTable[`column_${cellAdjustment.index}_width`] - translationX >= 10) {
          newTable[`column_${cellAdjustment.index - 1}_width`] += translationX
          newTable[`column_${cellAdjustment.index}_width`] -= translationX
          if (cellAdjustment.index - 1 === cellSelect.value.rightColumn) {
            cellSelectWidth.value = cellStartWidth.value + translationX
          }
          newElements.splice(newElements.findIndex(doc => doc.elementID === selected.elementID), 1, newTable)
          setElements(newElements)
        }
        break;
    }
  }

  const adjustElementHeight = (translationX, translationY) => {
    translationX = (translationX / scale.value)
    translationY = (translationY / scale.value)
    let newWidth = selected.width - translationX
    let newHeight = selected.height - translationY
    let newInvalid = isInvalid(selected.x + translationX, selected.y + translationY, newWidth, newHeight)

    switch (adjustingDimensions) {
      case "T":
        if (newHeight >= 0) {
          dragY.value = translationY
          resizeHeight.value = newHeight
        }
        resizeTable(0, -translationY)
        break;
      case "B":
        if (newHeight >= 0) {
          resizeHeight.value = selected.height + translationY
        }
        resizeTable(0, translationY)
        break;
      case "L":
        if (newHeight >= 0) {
          dragX.value = translationX
          resizeWidth.value = newWidth
        }
        resizeTable(-translationX, 0)
        break;
      case "R":
        if (newWidth >= 0) {
          resizeWidth.value = selected.width + translationX
        }

        resizeTable(translationX, 0)
        break;



      case "TL":
        if (newHeight >= 0) {
          dragY.value = translationY
          resizeHeight.value = newHeight
        }
        if (newWidth >= 0) {
          dragX.value = translationX
          resizeWidth.value = newWidth
        }
        resizeTable(-translationX, -translationY)
        break;
      case "TR":
        newWidth = selected.width + translationX
        if (newHeight >= 0) {
          dragY.value = translationY
          resizeHeight.value = newHeight
        }
        if (newWidth >= 0) {
          resizeWidth.value = newWidth
        }
        resizeTable(translationX, -translationY)
        break;
      case "BL":
        newHeight = selected.height + translationY
        if (newHeight >= 0) {
          resizeHeight.value = newHeight
        }
        if (newWidth >= 0) {
          dragX.value = translationX
          resizeWidth.value = newWidth
        }
        resizeTable(-translationX, translationY)
        newInvalid = isInvalid(selected.x + translationX, selected.y, newWidth, newHeight)
        break;
      case "BR":
        newWidth = selected.width + translationX
        newHeight = selected.height + translationY
        if (newHeight >= 0) {
          resizeHeight.value = newHeight
        }
        if (newWidth >= 0) {
          resizeWidth.value = newWidth
        }
        resizeTable(translationX, translationY)
        newInvalid = isInvalid(selected.x, selected.y, newWidth, newHeight)
    }
    if (newInvalid !== invalid) setInvalid(newInvalid)
  }


  const adjustCellSelection = (x, y, boxX, boxY) => {
    const {topRow, bottomRow, leftColumn, rightColumn} = cellSelect.value
    const growThreshUp = boxY
    const growThreshDown = boxY + cellSelectHeight.value
    const growThreshLeft = boxX
    const growThreshRight = boxX + cellSelectWidth.value
    let shrinkThreshUp = {
      start: (boxY + cellSelectHeight.value) - selected[`row_${[bottomRow]}_height`],
      end: (boxY + cellSelectHeight.value) - selected[`row_${[bottomRow]}_height`]  - selected[`row_${[bottomRow - 1]}_height`]
    }
    let shrinkThreshDown = {
      start: boxY + selected[`row_${[topRow]}_height`],
      end: boxY + selected[`row_${[topRow]}_height`]  + selected[`row_${[topRow + 1]}_height`]
    }
    let shrinkThreshLeft = {
      start: (boxX + cellSelectWidth.value) - selected[`column_${[rightColumn]}_width`],
      end: (boxX + cellSelectWidth.value) - selected[`column_${[rightColumn]}_width`]  - selected[`column_${[rightColumn - 1]}_width`]
    }
    let shrinkThreshRight = {
      start: boxX + selected[`column_${[leftColumn]}_width`],
      end: boxX + selected[`column_${[leftColumn]}_width`] + selected[`column_${[leftColumn + 1]}_width`]
    }

    if (bottomRow === selectedCell.row) {
      shrinkThreshUp = null
    }
    if (topRow === selectedCell.row) {
      shrinkThreshDown = null
    }
    if (leftColumn === selectedCell.column) {
      shrinkThreshRight = null
    }
    if (rightColumn === selectedCell.column) {
      shrinkThreshLeft = null
    }
    

    if (y < growThreshUp && topRow > 0) {
      cellSelect.value.topRow -= 1 
      cellSelectHeight.value += selected[`row_${topRow - 1}_height`]
      cellSelectTop.value -= selected[`row_${topRow - 1}_height`]
    }
    if (y > growThreshDown && bottomRow < selected.rows - 1) {
      cellSelect.value.bottomRow += 1
      cellSelectHeight.value += selected[`row_${bottomRow + 1}_height`]
    }
    if (shrinkThreshDown && y > shrinkThreshDown.start && y < shrinkThreshDown.end) {
      cellSelect.value.topRow += 1 
      cellSelectHeight.value -= selected[`row_${topRow}_height`]
      cellSelectTop.value += selected[`row_${topRow}_height`]
    }
    if (shrinkThreshUp && y < shrinkThreshUp.start && y > shrinkThreshUp.end) {
      cellSelect.value.bottomRow -= 1 
      cellSelectHeight.value -= selected[`row_${bottomRow}_height`]
    }



    if (x < growThreshLeft && leftColumn > 0) {
      cellSelect.value.leftColumn -= 1 
      cellSelectWidth.value += selected[`column_${leftColumn - 1}_width`]
      cellSelectLeft.value -= selected[`column_${leftColumn - 1}_width`]
    }
    if (x > growThreshRight && rightColumn < selected.columns - 1) {
      cellSelect.value.rightColumn += 1
      cellSelectWidth.value += selected[`column_${rightColumn + 1}_width`]
    }
    if (shrinkThreshRight && x > shrinkThreshRight.start && x < shrinkThreshRight.end) {
      cellSelect.value.leftColumn += 1 
      cellSelectWidth.value -= selected[`column_${leftColumn}_width`]
      cellSelectLeft.value += selected[`column_${leftColumn}_width`]
    }
    if (shrinkThreshLeft && x < shrinkThreshLeft.start && x > shrinkThreshLeft.end) {
      console.log("shrink")
      cellSelect.value.rightColumn -= 1
      cellSelectWidth.value -= selected[`column_${rightColumn}_width`]
    } else {
      console.log("shringThreshold", shrinkThreshLeft)
    }
  }

  
  
  
  // HANDLERS

    const handleOpenPreview = () => {
      const newElements = orderElements()
      setPreviewElements(newElements)
      setShowPreviewMode(true)
    }


    const handleAddElement = (elementType) => {
      const element = elementTypes[elementType]
      element.elementID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
      const middleX = (canvasWidth / 2) - (element.width / 2)
      const middleY = (canvasHeight / 2) - (element.height / 2)
      element.x = middleX
      element.y = middleY
      if (elementType === "singleLineText") {
        const linked = elements.find(element => element.elementType === "text")
        element.linkID = linked.elementID
        const newElements = [...elements]
        newElements.push(element)
        newElements.map(doc => {
          if (doc.elementID === linked.elementID) {
            doc.linkID = element.elementID
          }
          return doc
        })
        setElements(newElements)
      } else {
        setElements(prev => ([...prev, element])) 
      }
      const range = {id: element.elementID, xMin: middleX, xMax: middleX + element.width, yMin: middleY, yMax: middleY + element.height}
  
      setUsed(prev => ([...prev, range]))
      moveHistory.current = [...moveHistory.current.slice(0, moveIndex.current), {...element, move: "add"}]
      moveIndex.current = moveHistory.current.length
    }

    const handleDropElement = () => {
      if (invalid) {
        dragX.value = 0
        dragY.value = 0
        resizeHeight.value = selected.height 
        resizeWidth.value = selected.width
        setInvalid(false)
        setMoving(false)
        setAdjustingDimensions(null)
        return
      }
      const newElement = selected.elementType === "table" ? {...elements.find(i => i.elementID === selected.elementID)} : {...selected}
      let x = selected.x + dragX.value
      let y = selected.y + dragY.value
      const newDocInfo = elements.filter(doc => doc.elementID !== selected.elementID)
      if (moving) {
        newElement.x = x
        newElement.y = y
        dragX.value = 0
        dragY.value = 0
      }
      if (adjustingDimensions) {
        if (dragX.value !== 0) {
          newElement.x = x
          dragX.value = 0
        }
        if (dragY.value !== 0) {
          newElement.y = y
          dragY.value = 0
        }
        newElement.width = resizeWidth.value
        newElement.height = resizeHeight.value
        resizeHeight.value = 0
        resizeWidth.value = 0
        setAdjustingDimensions(null)
      }
      if (cellAdjustment) {
        newElement.width = resizeWidth.value
        newElement.height = resizeHeight.value
        resizeHeight.value = 0
        resizeWidth.value = 0
        setCellAdjustment(null)
      }
      newDocInfo.push(newElement)
      setSelected(newElement)
      let newUsed = []
      for (const doc of newDocInfo) {
        const range = {id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height}
        newUsed = [...newUsed, range]
      }
      moveHistory.current = [...moveHistory.current.slice(0, moveIndex.current), selected]
      moveIndex.current = moveHistory.current.length
      setUsed(newUsed)
      setElements(newDocInfo)
      setMoving(false)
    }
  
    const handleSave = async () => {
      const newElements = orderElements()
      await createVersion(docInfo.formID, newElements)
    }

    const handleUndo = () => {
      if (moveIndex.current === 0) return
      const pevState = moveHistory.current[moveIndex.current - 1]
      if (moveIndex.current >= moveHistory.current.length) {
        const element = elements.find(doc => doc.elementID === pevState.elementID)
        moveHistory.current = [...moveHistory.current, element]
      }
      const newElements = elements.filter(doc => doc.elementID !== pevState.elementID)
      if (moveHistory.current[moveIndex.current - 1].move !== "add") {
        newElements.push(pevState)
      }
      moveIndex.current = moveIndex.current - 1
      let newUsed = []
      for (const doc of newElements) {
        const range = {id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height}
        newUsed = [...newUsed, range]
      }
      setUsed(newUsed)
      setElements(newElements)
    }

    const handleRedo = () => {
      if (moveIndex.current + 1 >= moveHistory.current.length) return
      const nextState = moveHistory.current[moveIndex.current + 1]
      const newElements = elements.filter(doc => doc.elementID !== nextState.elementID)
      newElements.push(nextState)
      moveIndex.current = moveIndex.current + 1
      let newUsed = []
      for (const doc of newElements) {
        const range = {id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height}
        newUsed = [...newUsed, range]
      }
      setUsed(newUsed)
      setElements(newElements)

    }



    const handleEditElement = (elementID, key, value) => {
      const newElements = [...elements]
      setElements(newElements.map(doc => {
        if (doc.elementID == elementID) {
          doc[key] = value
        }
        return doc
      }))
    }

    const handleSelectElement = (element) => {
      setSelected({elementType: element.elementType})
      resizeHeight.value = element.height
      resizeWidth.value = element.width
      setTimeout(() => {setSelected(element)}, [100])
    }

    const handleSelectCell = (i, j) => {
      let top = 0
      let left = 0
      for (let k = 0; k < i; k++) {
        top += selected[`row_${k}_height`]
      }
      for (let k = 0; k < j; k++) {
        left += selected[`column_${k}_width`]
      }

      cellStartHeight.value = selected[`row_${i}_height`]
      cellStartWidth.value = selected[`column_${j}_width`]
      cellSelectHeight.value = selected[`row_${i}_height`]
      cellSelectWidth.value = selected[`column_${j}_width`]
      cellSelectTop.value = top
      cellSelectLeft.value = left
      cellSelect.value = {
        topRow: i,
        bottomRow: i,
        leftColumn: j,
        rightColumn: j
      }
      setSelectedCell({
        row: i,
        column: j
      })
    }




    const styles = StyleSheet.create({
      semiBold: {
        fontFamily: 'Poppins-SemiBold',
        color: '#f1f1f1'
      },
      
      grayText: {
        color: '#cccccc',
        fontFamily: 'Poppins-Medium'
      },

      regular: {
        fontFamily: 'Poppins-Regular',
        color: '#f1f1f1',
      },

      italic: {
        fontFamily: 'Poppins-Italic',
        color: '#f1f1f1',
      },


    })

  
  
  
    return {
      showComponentsSlideup, setShowComponentsSlideup,
      showPageSlideup, setShowPageSlideup,
      showPreviewMode, setShowPreviewMode,
      docDateOrder, setDocDateOrder,
      pageTab, setPageTab,
      invalid, setInvalid,
      moving, setMoving,
      selected, setSelected,
      showTextOptions, setShowTextOptions,
      adjustingDimensions, setAdjustingDimensions,
      areaSize, setAreaSize,
      selectedText, setSelectedText,
      previewElements, setPreviewElements,
      newPreview, setNewPreview,
      cellAdjustment, setCellAdjustment,
      selectedCell, setSelectedCell,
      editingTable, setEditingTable,




      dragX,
      dragY,




      canvasHeight,
      canvasWidth,
      elementSelection,
      dragStyles,
      zoomStyles,
      cellStyles,



      drag,
      zoom,
      gestures,
      cellResize,




      handleAddElement,
      handleDropElement,
      handleSave,
      handleUndo,
      handleRedo,
      handleEditElement,
      handleSelectElement,
      handleOpenPreview,
      handleSelectCell,




      styles,
    }
  }
  
  export default useCanvasHelpers;