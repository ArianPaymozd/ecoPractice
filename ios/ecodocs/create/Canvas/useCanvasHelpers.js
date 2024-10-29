import { useEffect, useRef, useState } from "react";
import { useUniversalState } from "../../../Context";
import { StyleSheet } from "react-native"

import { RollInRight, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { Gesture } from "react-native-gesture-handler";
import { useGlobalState } from "../../Context";
import useFetchHelpers from "../../useFetchHelpers";
import { captureRef } from 'react-native-view-shot';
import * as ImagePicker from 'expo-image-picker';

const useCanvasHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    setForms,
  } = useUniversalState()

  const {
    docInfo, setDocInfo,
    elements, setElements,
    setVersions,
    shownPages, setShownPages,
  } = useGlobalState()

  const {
    createVersion,
    getTemplates,
    getVersions,
    updateShowCanvasDelete,
    getShowPages
  } = useFetchHelpers()

  const {
    setShowDocs,
    setShowCanvas,
    setShowTemplatePage
  } = useCreateHelpers
  
  
  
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
  const [showDeleteComponent, setShowDeleteComponent] = useState(false)
  const [focused, setFocused] = useState(false)
  
  
  
  
  // REFS
  const resizeHeight = useSharedValue(0)
  const resizeWidth = useSharedValue(0)
  const moveHistory = useRef([])
  const moveIndex = useRef(0)
  const screenshotRef = useRef(null)
  
  
  
  
  // CONSTANTS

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
      font: "Inter",
      color: "black",
      text: "",
      fontSize: 12,
      highlighted: [],
      elementName: "Text"
    },
    singleLineText: {
      elementType: "singleLineText",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Single-line Input"
    },
    radio: {
      elementType: "radio",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 40,
      width: 200,
      rotation: 0,
      radio_0_label: "",
      radio_0_value: false,
      radio_1_label: "",
      radio_1_value: false,
      elementName: "Radio"
    },
    image: {
      elementType: "image",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 178,
      width: 318,
      rotation: 0,
      uri: "",
      elementName: "Add your own photo"
    },
    consumerImage: {
      elementType: "consumerImage",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 178,
      width: 318,
      rotation: 0,
      uri: "",
      elementName: "Image"
    },
    multiLineText: {
      elementType: "multiLineText",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 100,
      width: 200,
      rotation: 0,
      elementName: "Multi-line Input"
    },
    table: {
      elementType: "table",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 180,
      width: 300,
      rotation: 0,
      columns: 5,
      rows: 5,
      row_0_height: 20,
      column_0_width: 60,
      row_1_height: 40,
      column_1_width: 60,
      row_2_height: 40,
      column_2_width: 60,
      row_3_height: 40,
      column_3_width: 60,
      row_4_height: 40,
      column_4_width: 60,
      elementName: "Table"
    },
    horizontalLine: {
      elementType: "horizontalLine",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 24,
      width: 200,
      rotation: 0,
      elementName: "Horizontal Line"
    },
    verticalLine: {
      elementType: "verticalLine",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 200,
      width: 24,
      rotation: 0,
      elementName: "Vertical Line"
    },
    checkBox: {
      elementType: "checkBox",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 122,
      width: 104,
      rotation: 0,
      layout: "column",
      check_0_label: "",
      check_0_value: false,
      check_1_label: "",
      check_1_value: false,
      elementName: "Checkbox"
    },
    drawing: {
      elementType: "drawing",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 100,
      width: 200,
      rotation: 0,
      elementName: "Drawing"
    },
    wildlifeSearch: {
      elementType: "wildlifeSearch",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 109,
      width: 294,
      rotation: 0,
      elementName: "Wildlife Search"
    },
    plantSearch: {
      elementType: "plantSearch",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 109,
      width: 294,
      rotation: 0,
      elementName: "Plant Search"
    },
    longitudeLatitude:{
      elementType: "longitudeLatitude",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 53,
      width: 304,
      rotation: 0,
      elementName: "Longitude/Latitude",
    },
    timestamp: {
      elementType: "timestamp",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Timestamp"
    },
    date: {
      elementType: "date",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Date"
    },
    temperature: {
      elementType: "temperature",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Temperature"
    },
    precipitation: {
      elementType: "precipitation",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Precipitation"
    },
    windSpeed: {
      elementType: "windSpeed",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Wind Speed"
    },
    windDirection: {
      elementType: "windDirection",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 200,
      rotation: 0,
      elementName: "Wind Direction"
    },
    map: {
      elementType: "map",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 178,
      width: 294,
      rotation: 0,
      elementName: "Map"
    },
    address: {
      elementType: "address",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 294,
      rotation: 0,
      elementName: "Address"
    },
    signature: {
      elementType: "signature",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 56,
      width: 294,
      rotation: 0,
      elementName: "Signature"
    },
    slider: {
      elementType: "slider",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 49,
      width: 297,
      rotation: 0,
      elementName: "Slider",
      maxValue: 10,
    },
  }
  
  
  
  
  
  // ANIMATIONs
  const curCell = useSharedValue(null)
  const cellInfo = useSharedValue([])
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
  const tableData = useSharedValue({})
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

  const cellWidthAdjuster = useAnimatedStyle(() => ({
    left: cellSelectLeft.value,
    width: cellSelectWidth.value,
  }))

  const cellHeightAdjuster = useAnimatedStyle(() => ({
    top: cellSelectTop.value,
    height: cellSelectHeight.value,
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
      if (adjustingDimensions || cellAdjustment || selected.elementType !== "text") return
      const proportionX = x + zoomX.value
      const proportionY = y + zoomY.value
      // for (const range of used) {
      //   if (proportionX >= range.xMin && proportionX <= range.xMax && proportionY >= range.yMin && proportionY <= range.yMax) {
      //     const element = elements.find(doc => doc.elementID === range.id)
      //     dragX.value = translationX
      //     dragY.value = translationY
      //     setMoving(true)
      //   }
      // }
    })
    .onUpdate((event) => {
      const {translationX, translationY} = event
      if (zooming.value) return 
      if (!moving && !adjustingDimensions && !cellAdjustment && !selected) {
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
    const newTable = {...selected}
    for (let i = 0; i < newTable.rows; i++) {
      newTable[`row_${i}_height`] = newTable[`row_${i}_height`] + (translationY / newTable.rows)
    }
    for (let i = 0; i < newTable.columns; i++) {
      newTable[`column_${i}_width`] = newTable[`column_${i}_width`] + (translationX / newTable.columns)
    }
    tableData.value = newTable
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
    
    switch (cellAdjustment) {
      case "row":
        if (newTable[`row_${cellSelect.value.bottomRow}_height`] + translationY >= 10) {
          resizeHeight.value = newHeight
          newTable[`row_${cellSelect.value.bottomRow}_height`] += translationY
          let height = 0
          for (let i = cellSelect.value.topRow; i <= cellSelect.value.bottomRow; i++) {
            height += selected[`row_${i}_height`]
          }
          cellSelectHeight.value = height + translationY
          cellInfo.value = cellInfo.value.map((cell, idx) => {
            if (cell.rowEnd === cellSelect.value.bottomRow) {
              cell.height = tableElements[idx].height + translationY
            }
            if (cell.rowStart === cellSelect.value.bottomRow + 1) {
              cell.top = tableElements[idx].top + translationY
            }
            return cell
          })
          tableData.value = newTable
          resizeHeight.value = tableData.value.height + translationY
          // setElements(newElements)
        }
        break;
      case "column":
        console.log(newTable[`column_${cellSelect.value.rightColumn}_width` + translationX], newTable[`column_${cellSelect.value.rightColumn + 1}_width` - translationX])
        if (newTable[`column_${cellSelect.value.rightColumn}_width`] + translationX >= 10 && newTable[`column_${cellSelect.value.rightColumn + 1}_width`] - translationX >= 10) {
          
          newTable[`column_${cellSelect.value.rightColumn}_width`] += translationX
          newTable[`column_${cellSelect.value.rightColumn + 1}_width`] -= translationX
          let width = 0
          for (let i = cellSelect.value.leftColumn; i <= cellSelect.value.rightColumn; i++) {
            width += selected[`column_${i}_width`]
          }
          cellSelectWidth.value = width + translationX
          cellInfo.value = cellInfo.value.map((cell, idx) => {
            if (cell.columnEnd === cellSelect.value.rightColumn) {
              cell.height = tableElements[idx].width + translationX
            }
            if (cell.columnStart === cellSelect.value.rightColumn + 1) {
              cell.height = tableElements[idx].width - translationX
              cell.left = tableElements[idx].left + translationX
            }
            return cell
          })
          tableData.value = newTable

        }
        break;
      default:
        console.log("cellAdjustment")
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


  const expandCell = (info, tR, bR, lC, rC) => {
    const expandUp = info.filter((c) => {
      return c.rowEnd >= tR && c.rowStart < tR
      && (
        (c.columnEnd >= lC && c.columnEnd <= rC)
        || (c.columnStart <= rC && c.columnStart >= lC)
      )
    })
    const expandDown = cellInfo.value.filter((c) => {
      return c.rowStart <= bR && c.rowEnd > bR
      && (
        (c.columnEnd >= lC && c.columnEnd <= rC)
        || (c.columnStart <= rC && c.columnStart >= lC)
      )
    })
    const expandLeft = cellInfo.value.filter((c) => {
      return c.columnEnd >= lC && c.columnStart < lC
      && (
        (c.rowEnd >= tR && c.rowEnd <= bR)
        || (c.rowStart <= bR && c.rowStart >= tR)
      )
    })
    const expandRight = cellInfo.value.filter((c) => {
      return c.columnStart <= rC && c.columnEnd > rC
      && (
        (c.rowEnd >= tR && c.rowEnd <= bR)
        || (c.rowStart <= bR && c.rowStart >= tR)
      )
    })
    for (const e of expandUp) {
      tR = e.rowStart
      if (e.columnStart < lC) lC = e.columnStart
      if (e.columnEnd > rC) rC = e.columnEnd
      return expandCell(info, tR, bR, lC, rC)
    }
    for (const e of expandDown) {
      bR = e.rowEnd
      if (e.columnStart < lC) lC = e.columnStart
      if (e.columnEnd > rC) rC = e.columnEnd
      return expandCell(info, tR, bR, lC, rC)
    }
    for (const e of expandLeft) {
      lC = e.columnStart
      if (e.rowStart < tR) tR = e.rowStart
      if (e.rowEnd > bR) bR = e.rowEnd
      return expandCell(info, tR, bR, lC, rC)
    }
    for (const e of expandRight) {
      rC = e.columnEnd
      if (e.rowStart < tR) tR = e.rowStart
      if (e.rowEnd > bR) bR = e.rowEnd
      return expandCell(info, tR, bR, lC, rC)
    }
    return {tR, bR, lC, rC}
  }


  const adjustCellSelection = (x, y, boxX, boxY) => {
    let topRow = cellSelect.value.topRow
    let bottomRow = cellSelect.value.bottomRow
    let leftColumn = cellSelect.value.leftColumn
    let rightColumn = cellSelect.value.rightColumn
    const realX = x - selected.x
    const realY = y - selected.y
    let top = 0
    let left = 0
    let row = 0
    let column = 0
    for (let i = 0; i < selected.rows; i++) {
      top += selected[`row_${i}_height`]
      if (realY < top) {
        row = i
        break
      }
    }
    for (let i = 0; i < selected.columns; i++) {
      left += selected[`column_${i}_width`]
      if (realX < left) {
        column = i
        break
      }
    }
    const cell = cellInfo.value.find(cell => {
      return cell.rowStart <= row
      && cell.rowEnd >= row
      && cell.columnStart <= column
      && cell.columnEnd >= column
    })
    const growUp = cell.rowEnd < topRow 
    const growDown = cell.rowStart > bottomRow
    const growLeft = cell.columnEnd < leftColumn
    const growRight = cell.columnStart > rightColumn
    if (growUp) {
      topRow = cell.rowStart
    }
    if (growLeft) {
      leftColumn = cell.columnStart
    }
    if (growDown) {
      bottomRow = cell.rowEnd
    }if (growRight) {
      rightColumn = cell.columnEnd
    }
    if (growUp || growDown || growLeft || growRight) {
      const {tR, bR, lC, rC} = expandCell([...tableElements], topRow, bottomRow, leftColumn, rightColumn)
      cellSelect.value = {topRow: tR, bottomRow: bR, leftColumn: lC, rightColumn: rC}
      const topLeft = cellInfo.value.find(cell => {
        return cell.rowStart === tR
        && cell.columnStart === lC
      })
      const bottomRight = cellInfo.value.find(cell => {
        return cell.rowEnd === bR
        && cell.columnEnd === rC
      })
      cellSelectTop.value = topLeft?.top
      cellSelectLeft.value = topLeft?.left
      let height = 0
      let width = 0
      for (let i = tR; i <= bR; i++) {
        height += selected[`row_${i}_height`]
      }
      for (let i = lC; i <= rC; i++) {
        width += selected[`column_${i}_width`]
      }
      cellSelectHeight.value = height
      cellSelectWidth.value = width
      return
    }
    
    const cS = curCell.value
    if (row > topRow && row <= bottomRow && cS.rowStart >= row) {
      let shrinkDown = true
      for (const i in cellInfo.value) {
        const cell = cellInfo.value[i]
        if (cell.rowStart > bottomRow || cell.rowEnd < row || cell.columnStart > rightColumn || cell.columnEnd < leftColumn) continue
        if (cell.rowStart < row && cell.rowStart !== cell.rowEnd) {
          // console.log(i)
          shrinkDown = false
          break
        }
      }
      if (shrinkDown) {
        let heightDifference = 0
        for (let i = topRow; i < row; i++) {
          heightDifference += tableData.value[`row_${i}_height`]
        }
        if (cS.rowEnd < row) {
          let nextCur = cellInfo.value.find(cell => cell.rowStart === row && cell.columnStart === cS.columnStart)
          if (nextCur !== undefined) {
            curCell.value = nextCur
          } else {
            const potential = cellInfo.value.filter(cell => cell.rowStart === row)
            let difference = Infinity
            let closest = null
            for (const cell of potential) {
              const diff = Math.abs(cell.columnStart - cS.columnStart)
              if (diff < difference) {
                difference = diff
                closest = cell
              }
            }
            curCell.value = closest
          }
        }
        cellSelect.value.topRow = row
        cellSelectTop.value = cellSelectTop.value + heightDifference
        cellSelectHeight.value = cellSelectHeight.value - heightDifference
      }
    }
    if (row < bottomRow && row >= topRow && cS.rowEnd <= row) {
      let shrinkUp = true
      for (const i in cellInfo.value) {
        const cell = cellInfo.value[i]
        if (cell.rowStart > row || cell.rowEnd < topRow || cell.columnStart > rightColumn || cell.columnEnd < leftColumn) continue
        if (cell.rowEnd > row && cell.rowStart !== cell.rowEnd) {
          shrinkUp = false
          break
        }
      }
      if (shrinkUp) {
        let heightDifference = 0
        for (let i = row; i < bottomRow; i++) {
          heightDifference += tableData.value[`row_${i}_height`]
        }
        if (cS.rowStart > row) {
          let nextCur = cellInfo.value.find(cell => cell.rowStart === row && cell.columnStart === cS.columnStart)
          if (nextCur !== undefined) {
            curCell.value = nextCur
          } else {
            const potential = cellInfo.value.filter(cell => cell.rowStart === row)
            let difference = Infinity
            let closest = null
            for (const cell of potential) {
              const diff = Math.abs(cell.columnStart - cS.columnStart)
              if (diff < difference) {
                difference = diff
                closest = cell
              }
            }
            curCell.value = closest
          }
        }
        cellSelect.value.bottomRow = row
        cellSelectHeight.value = cellSelectHeight.value - heightDifference
      }
    }
    if (column > leftColumn && column <= rightColumn && cS.columnStart >= column) {
      let shrinkRight = true
      for (const i in cellInfo.value) {
        const cell = cellInfo.value[i]
        if (cell.rowStart > bottomRow || cell.rowEnd < topRow || cell.columnStart > rightColumn || cell.columnEnd < column) continue
        if (cell.columnStart < column && cell.columnStart !== cell.columnEnd) {
          shrinkRight = false
          break
        }
      }
      if (shrinkRight) {
        let widthDifference = 0
        for (let i = leftColumn; i < column; i++) {
          widthDifference += tableData.value[`column_${i}_width`]
        }
        if (cS.columnEnd < column) {
          let nextCur = cellInfo.value.find(cell => cell.columnStart === column && cell.rowStart === cS.rowStart)
          if (nextCur !== undefined) {
            curCell.value = nextCur
          } else {
            const potential = cellInfo.value.filter(cell => cell.columnStart === column)
            let difference = Infinity
            let closest = null
            for (const cell of potential) {
              const diff = Math.abs(cell.rowStart - cS.rowStart)
              if (diff < difference) {
                difference = diff
                closest = cell
              }
            }
            curCell.value = closest
          }
        }
        cellSelect.value.leftColumn = column
        cellSelectLeft.value = cellSelectLeft.value + widthDifference
        cellSelectWidth.value = cellSelectWidth.value - widthDifference
      }
    }
    if (column < rightColumn && column >= leftColumn && cS.columnEnd <= column) {
      let shrinkLeft = true
      for (const i in cellInfo.value) {
        const cell = cellInfo.value[i]
        if (cell.rowStart > bottomRow || cell.rowEnd < topRow || cell.columnStart > column || cell.columnEnd < leftColumn) continue
        if (cell.columnEnd > column && cell.columnStart !== cell.columnEnd) {
          shrinkLeft = false
          break
        }
      }
      if (shrinkLeft) {
        let widthDifference = 0
        for (let i = column; i < rightColumn; i++) {
          widthDifference += tableData.value[`column_${i}_width`]
        }
        if (cS.columnStart > column) {
          let nextCur = cellInfo.value.find(cell => cell.columnStart === column && cell.rowStart === cS.rowStart)
          if (nextCur !== undefined) {
            curCell.value = nextCur
          } else {
            const potential = cellInfo.value.filter(cell => cell.columnStart === column)
            let difference = Infinity
            let closest = null
            for (const cell of potential) {
              const diff = Math.abs(cell.rowStart - cS.rowStart)
              if (diff < difference) {
                difference = diff
                closest = cell
              }
            }
            curCell.value = closest
          }
        }
        cellSelect.value.rightColumn = column
        cellSelectWidth.value = cellSelectWidth.value - widthDifference
      }
    }
  }

  
  
  
  // HANDLERS

    const handleSelectImage = async (elementID) => {
      await ImagePicker.requestMediaLibraryPermissionsAsync()
      const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
      if (!allowed.granted) return
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        exif: true,
        allowsMultipleSelection: false,
      });
      const larger = result.assets[0].width > result.assets[0].height ? result.assets[0].width : result.assets[0].height
      const scale = 300 / larger
      const newElements = [...elements].map(doc => {
        if (doc.elementID === elementID) {
          console.log(result)
          doc.uri = result.assets[0].uri
          doc.width = result.assets[0].width * scale
          doc.height = result.assets[0].height * scale
        }
        return doc
      })
      setElements(newElements)
    }

    const handleOpenPreview = () => {
      const newElements = orderElements()
      setPreviewElements(newElements)
      setShowPreviewMode(true)
    }


    const handleAddElement = (elementType) => {
      const element = elementTypes[elementType]
      element.elementID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
      const middleX = (docInfo.width / 2) - (element.width / 2)
      const middleY = (docInfo.height / 2) - (element.height / 2)
      element.x = middleX
      element.y = middleY
      if (elementType === "table") {
        const cells = []
        for (let i = 0; i < element.rows; i++) {
          for (let j = 0; j < element.columns; j++) {
            cells.push({rowStart: i, columnStart: j, rowEnd: i, columnEnd: j})
          }
        }
        setTableElements(cells)
      }
      setElements(prev => ([...prev, element])) 
      const range = {id: element.elementID, xMin: middleX, xMax: middleX + element.width, yMin: middleY, yMax: middleY + element.height}
      setUsed(prev => ([...prev, range]))
      moveHistory.current = [...moveHistory.current.slice(0, moveIndex.current), {...element, move: "add"}]
      moveIndex.current = moveHistory.current.length
      setShowComponentsSlideup(false)
      if (elementType !== "table") setSelected(element)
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
      const newElement = selected.elementType === "table" ? tableData.value : {...selected}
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
        if (newElement.elementType === "table") {
          const newTableCells = [...tableElements].map(cell => {
            let top = 0
            let left = 0
            let height = 0
            let width = 0
            for (let i = 0; i < cell.rowStart; i++) {
              top += selected[`row_${i}_height`]
            }
            for (let i = 0; i < cell.columnStart; i++) {
              left += selected[`column_${i}_width`]
            }
            for (let i = cell.rowStart; i <= cell.rowEnd; i++) {
              height += selected[`row_${i}_height`]
            }
            for (let i = cell.columnStart; i <= cell.columnEnd; i++) {
              width += selected[`column_${i}_width`]
            }
            return {...cell, top, left, height, width}
          })
          setTableElements(newTableCells)
          cellInfo.value = newTableCells
        }
        setAdjustingDimensions(null)
      }
      if (cellAdjustment) {
        newElement.width = resizeWidth.value
        newElement.height = resizeHeight.value
        resizeHeight.value = 0
        resizeWidth.value = 0
        setTableElements(cellInfo.value)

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

    const handleDeleteElement = () => {
      const newElements = elements.filter(doc => doc.elementID !== selected.elementID)
      const newUsed = used.filter(range => range.id !== selected.elementID)
      setUsed(newUsed)
      setElements(newElements)
      setSelected(null)
      setShowDeleteComponent(false)
    }

    const handleShowDeleteElement = async () => {
      const status = shownPages['show_canvas_delete'] === true
      await updateShowCanvasDelete(!status)
      const newShown = await getShowPages()
      console.log(newShown, status)
      setShownPages(newShown)
    }
  
    const handleSave = async () => {
      setSelected(null)
      setTimeout(async () => {
        const newElements = orderElements()
        const uri = await captureRef(screenshotRef, {format: 'png', quality: 1})
        await createVersion(docInfo.formID, newElements, uri)
        const docs = await getTemplates()
        const doc = docs.find(doc => doc.formID === docInfo.formID)
        const versions = await getVersions(docInfo.formID)
        setVersions(versions)
        setDocInfo(doc)
        setForms(docs)
      }, [500])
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
      if (element.elementType === "table") {
        tableData.value = element
      }
      resizeHeight.value = element.height
      resizeWidth.value = element.width
      cellInfo.value = tableElements
      setTimeout(() => {setSelected(element)}, [100])
    }

    const handleSelectCell = (cell) => {
      curCell.value = cell
      console.log(cell)

      cellStartHeight.value = cell.height
      cellStartWidth.value = cell.width
      cellSelectHeight.value = cell.height
      cellSelectWidth.value = cell.width
      cellSelectTop.value = cell.top
      cellSelectLeft.value = cell.left
      cellSelect.value = {
        topRow: cell.rowStart,
        bottomRow: cell.rowEnd,
        leftColumn: cell.columnStart,
        rightColumn: cell.columnEnd
      }
      setSelectedCell(cell)
    }

    const handleUnselectElement = () => {
      setSelected(null)
      setAdjustingDimensions(null)
      setMoving(false)
      setCellAdjustment(null)
      setInvalid(false)
      resizeHeight.value = 0
      resizeWidth.value = 0
    }

    const handleMergeCells = () => {
      const cells = []
      for (const cell of tableElements) {
        if (cell.rowStart > cellSelect.value.bottomRow || cell.rowEnd < cellSelect.value.topRow || cell.columnStart > cellSelect.value.rightColumn || cell.columnEnd < cellSelect.value.leftColumn) {
          cells.push(cell)
        } else {
          if (cell.rowStart === cellSelect.value.topRow && cell.columnStart === cellSelect.value.leftColumn) {
            cells.push({
              ...cell,
              rowStart: cellSelect.value.topRow,
              rowEnd: cellSelect.value.bottomRow,
              columnStart: cellSelect.value.leftColumn,
              columnEnd: cellSelect.value.rightColumn,
              top: cellSelectTop.value,
              left: cellSelectLeft.value,
              height: cellSelectHeight.value,
              width: cellSelectWidth.value
            })
          } else {
            console.log(cell.rowStart, cell.columnStart, "ASDASD")
          }
        }
      }
      setTableElements(cells)
      cellInfo.value = cells
    }

    const handleLeaveCanvas = () => {
      setDocInfo({})
      setElements([])
      setVersions([])
      setShowDocs(true)
      setShowTemplatePage(true)
      setShowCanvas(false)
    }

    const handleCheckBox = (key, value, elementID) => {
      const newElements = [...elements].map(doc => {
        if (doc.elementID === elementID) {
          doc[key] = value
        }
        return doc
        
      })
      setElements(newElements)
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
      tableElements, setTableElements,
      showDeleteComponent, setShowDeleteComponent,
      focused, setFocused,
      setMoving,



      screenshotRef,



      elementTypes,
      




      dragX,
      dragY,
      cellInfo,
      curCell,
      tableData,
      resizeHeight,
      screenshotRef,




      elementSelection,
      dragStyles,
      zoomStyles,
      cellStyles,
      cellWidthAdjuster,
      cellHeightAdjuster,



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
      handleMergeCells,
      handleLeaveCanvas,
      handleCheckBox,
      handleDeleteElement,
      handleShowDeleteElement,
      handleSelectImage,
      handleUnselectElement,




      styles,
    }
  }
  
  export default useCanvasHelpers;