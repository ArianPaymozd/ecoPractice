import { useEffect, useRef, useState } from "react";
import { useUniversalState } from "../../../Context";
import { StyleSheet } from "react-native"
import Fuse from 'fuse.js';
import { clamp, RollInRight, runOnJS, runOnUI, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Gesture } from "react-native-gesture-handler";
import { useGlobalState } from "../../Context";
import useFetchHelpers from "../../useFetchHelpers";
import { captureRef } from 'react-native-view-shot';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch } from "react-redux";
import { editElement, replaceClearedElements, replaceDocInfo, replaceElements, replacePreviewElements, replaceShownPages, replaceVersions } from "../../slices/docsDataSlice";
import { replaceAppState, replaceDocsCreateType, replacePopupMsg, selectDocsCreateType, startBuffering, stopBuffering, triggerPopupMsgClear } from "../../../slices/globalValuesSlice";
import { replaceDocID, replaceDocUserState, replaceForms, replaceProjectID } from "../../../slices/globalDataSlice";
import Config from "../../../Config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScreenWidth } from "@rneui/base";

const useCanvasHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    timeConverter,
    filtered,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    docsCreateType,
    projects,
  } = useUniversalState()

  const {
    docInfo,
    elements,
    shownPages,
    showPreviewMode, setShowPreviewMode,
    clearElements, setClearElements,
    clearedElements,
    replaceText, setReplaceText,
    replacedText, setReplacedText,
  } = useGlobalState()

  const {
    createVersion,
    getTemplates,
    getVersions,
    updateShowCanvasDelete,
    getShowPages,
    updateELementImage,
    getTemplate,
    updateForm,
    moveDoc,
  } = useFetchHelpers()

  const {
    setShowDocs,
    setShowCanvas,
    setShowTemplatePage,
  } = useCreateHelpers

  const dispatch = useDispatch()


  // STATE VALUES
  const [showComponentsSlideup, setShowComponentsSlideup] = useState(false)
  const [showPageSlideup, setShowPageSlideup] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [docDateOrder, setDocDateOrder] = useState("asc")
  const [pageTab, setPageTab] = useState(null)
  const [used, setUsed] = useState([])
  const [moving, setMoving] = useState(false)
  const [selected, setSelected] = useState(null)
  const [showTextOptions, setShowTextOptions] = useState(false)
  const [adjustingDimensions, setAdjustingDimensions] = useState(null)
  const [areaSize, setAreaSize] = useState({ width: 0, height: 0 })
  const [selectedText, setSelectedText] = useState({})
  const [newPreview, setNewPreview] = useState([])
  const [cellAdjustment, setCellAdjustment] = useState(null)
  const [selectedCell, setSelectedCell] = useState(null)
  const [editingTable, setEditingTable] = useState(false)
  const [tableElements, setTableElements] = useState([])
  const [showDeleteComponent, setShowDeleteComponent] = useState(false)
  const [focused, setFocused] = useState(false)
  const [selectingCells, setSelectingCells] = useState(false)
  const [editingCheckbox, setEditingCheckbox] = useState(false)
  const [editingRadio, setEditingRadio] = useState(false)
  const [showEditTable, setShowEditTable] = useState(false)
  const [showLeaveDoc, setShowLeaveDoc] = useState(false)
  const [componentSearch, setComponentSearch] = useState('')
  const [filteredComponents, setFilteredComponents] = useState([])
  const [canvasHeight, setCanvasHeight] = useState(docInfo.height)
  const [canvasWidth, setCanvasWidth] = useState(docInfo.width)
  const [showFontOptions, setShowFontOptions] = useState(false)
  const [canvasPage, setCanvasPage] = useState(0)
  const [showPageControl, setShowPageControl] = useState(false)
  const [pagePreviews, setPagePreviews] = useState([])
  const [selectedPage, setSelectedPage] = useState(null)
  const [tabletNavOpened, setTabletNavOpened] = useState(true)
  const [multipleCellsSelected, setMultipleCellsSelected] = useState(false)
  const [pageNumber, setPageNumber] = useState(1)
  const [inView, setInView] = useState(true)
  const [selectedCells, setSelectedCells] = useState({})
  const [showSetTable, setShowSetTable] = useState(false)
  const [showAssignUnsorted, setShowAssignUnsorted] = useState(false)
  const [showUnsortedWarning, setShowUnsortedWarning] = useState(false)
  const [showProjectPicker, setShowProjectPicker] = useState(false)
  const [selectedProject, setSelectedProject] = useState("")
  const [unsortedName, setUnsortedName] = useState('')
  const [cameFromSave, setCameFromSave] = useState(false)
  const [showCanvasContent, setShowCanvasContent] = useState(true)
  const [showPageComponents, setShowPageComponents] = useState(false)
  const [allProjectNames, setAllProjectNames] = useState([
    {label: '(Optional) Select Project Location', value: ''},
    ...projects.map(project => ({label: project.projectName, value: project.projectName})), 
  ]);
  const [emptyTables, setEmptyTables] = useState({})
  const [stationThumbnails , setStationThumbnails] = useState({})
  const [stationImages, setStationImages] = useState([])
  


  // REFS
  const resizeHeight = useSharedValue(0)
  const resizeWidth = useSharedValue(0)
  const undo = useRef([])
  const redo = useRef([])
  const lastTextEditTime = useRef(null)
  const screenshotRef = useRef(null)
  const screenshotRefs = useRef([])




  // CONSTANTS

  const nativeFonts = [
    "Arial",
    "Helvetica",
    "Times New Roman",
    "Trebuchet MS",
    "Garamond",
    "Georgia",
  ]

  const nonNativeFonts = [
    "Calibri",
    "Roboto",
    "Aptos",
  ]

  const pageElementTypes = {
    text: {
      elementType: "text",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 30,
      rotation: 0,
      linkID: null,
      font: "Arial",
      color: "black",
      align: "left",
      vAlign: "flex-start",
      text: "",
      fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
      highlighted: [],
      elementName: "Text"
    },
    pageNumber: {
      elementType: "pageNumber",
      x: 0,
      y: 0,
      height: 30,
      width: 60,
      rotation: 0,
      linkID: null,
      font: "Arial",
      color: "black",
      align: "left",
      vAlign: "flex-start",
      text: "",
      fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
      highlighted: [],
      elementName: "Page Number"
    },
    image: {
      elementType: "image",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? getResponsiveTabletHeight(75) : 100,
      width: isTablet ? getResponsiveTabletWidth(142.5) : 190,
      rotation: 0,
      image: null,
      elementName: "Add your own photo"
    },
    horizontalLine: {
      elementType: "horizontalLine",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 40,
      width: isTablet ? 180 : 200,
      rotation: 0,
      elementName: "Horizontal Line"
    },
    verticalLine: {
      elementType: "verticalLine",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 40,
      width: 40,
      rotation: 0,
      elementName: "Vertical Line"
    },
    date: {
      elementType: "date",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Date"
    },

  }


  const elementTypes = {
    text: {
      elementType: "text",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 30,
      rotation: 0,
      linkID: null,
      font: "Arial",
      color: "black",
      align: "left",
      vAlign: "flex-start",
      text: "",
      fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
      highlighted: [],
      elementName: "Text"
    },
    singleLineText: {
      elementType: "singleLineText",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? getResponsiveTabletHeight(28) : getResponsiveHeight(28),
      width: isTablet ? 180 : 200,
      rotation: 0,
      elementName: "Single-line Input"
    },
    radio: {
      elementType: "radio",
      conditional: false,
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? 55 : 70,
      width: isTablet ? 100 : 100,
      rotation: 0,
      radio_0_label: "",
      radio_0_value: false,
      radio_0_font: "Arial",
      radio_0_size: isTablet ? getResponsiveTabletHeight(12) : 14,
      radio_0_underline: false,
      radio_0_bold: false,
      radio_0_italic: false,
      radio_1_font: "Arial",
      radio_1_size: isTablet ? getResponsiveTabletHeight(12) : 14,
      radio_1_underline: false,
      radio_1_bold: false,
      radio_1_label: "",
      radio_1_italic: false,
      radio_1_value: false,
      elementName: "Radio",
    },
    conditional: {
      elementName: "Conditional",
      elementType: "conditional",
    },
    image: {
      elementType: "image",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? getResponsiveTabletHeight(75) : 100,
      width: isTablet ? getResponsiveTabletWidth(142.5) : 190,
      rotation: 0,
      image: null,
      elementName: "Add your own photo"
    },
    consumerImage: {
      elementType: "consumerImage",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? getResponsiveTabletHeight(75) : 100,
      width: isTablet ? getResponsiveTabletWidth(142.5) : 190,
      rotation: 0,
      image: null,
      elementName: "Image"
    },
    multiLineText: {
      elementType: "multiLineText",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(80),
      width: isTablet ? 180 : 200,
      rotation: 0,
      elementName: "Multi-line Input"
    },
    table: {
      elementType: "table",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 200,
      width: 300,
      rotation: 0,
      hiddenHorizontalBorders: [],
      hiddenVerticalBorders: [],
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
      elementName: "Table"
    },
    horizontalLine: {
      elementType: "horizontalLine",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 40,
      width: isTablet ? 180 : 200,
      rotation: 0,
      elementName: "Horizontal Line"
    },
    verticalLine: {
      elementType: "verticalLine",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? 180 : 200,
      width: 40,
      rotation: 0,
      elementName: "Vertical Line"
    },
    checkBox: {
      elementType: "checkBox",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? 55 : 66,
      width: isTablet ? 100 : 100,
      rotation: 0,
      layout: "column",
      check_0_label: "",
      check_0_value: false,
      check_0_font: "Arial",
      check_0_size: isTablet ? getResponsiveTabletHeight(12) : 14,
      check_0_underline: false,
      check_0_bold: false,
      check_0_italic: false,
      check_1_font: "Arial",
      check_1_size: isTablet ? getResponsiveTabletHeight(12) : 14,
      check_1_underline: false,
      check_1_bold: false,
      check_1_label: "",
      check_1_italic: false,
      check_1_value: false,
      elementName: "Checkbox"
    },
    drawing: {
      elementType: "drawing",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? 160 : 160,
      width: isTablet ? 120 : 120,
      rotation: 0,
      elementName: "Drawing"
    },
    wildlifeSearch: {
      elementType: "wildlifeSearch",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 90,
      width: 200,
      rotation: 0,
      elementName: "Wildlife Search"
    },
    // plantSearch: {
    //   elementType: "plantSearch",
    //   formID: docInfo.formID,
    //   x: 0,
    //   y: 0,
    //   height: 109,
    //   width: 294,
    //   rotation: 0,
    //   elementName: "Plant Search"
    // },
    longitudeLatitude: {
      elementType: "longitudeLatitude",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Longitude/Latitude",
    },
    timestamp: {
      elementType: "timestamp",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Timestamp"
    },
    date: {
      elementType: "date",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Date"
    },
    temperature: {
      elementType: "temperature",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Temperature"
    },
    precipitation: {
      elementType: "precipitation",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Precipitation"
    },
    cloudCover: {
      elementType: "cloudCover",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "% Cloud Cover"
    },
    humidity: {
      elementType: "humidity",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "% Humidity"
    },
    windSpeed: {
      elementType: "windSpeed",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Wind Speed"
    },
    windDirection: {
      elementType: "windDirection",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
      rotation: 0,
      elementName: "Wind Direction"
    },
    map: {
      elementType: "map",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: isTablet ? getResponsiveTabletHeight(75) : 100,
      width: isTablet ? getResponsiveTabletWidth(142.5) : 190,
      rotation: 0,
      elementName: "Map"
    },
    address: {
      elementType: "address",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: isTablet ? 220 : 220,
      rotation: 0,
      elementName: "Address"
    },
    signature: {
      elementType: "signature",
      formID: docInfo.formID,
      x: 0,
      y: 0,
      height: 30,
      width: 200,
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

  const fuseOptions = {
    keys: ['elementType', 'elementName'],
  };

  const fuseComponents = new Fuse (
    Object.values(elementTypes),
    fuseOptions
  )

  const tableOptions = {
    text: true,
    singleLineText: true,
    checkBox: true,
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
    plantSearch: true,
    signature: true,
    consumerImage: true,
    radio: true,
    conditional: true,
    cloudCover: true, 
    humidity: true, 
  }

  const initialScale = docInfo.width > docInfo.height ? getResponsiveWidth(358) / docInfo.width : getResponsiveHeight(403) / docInfo.height




  // ANIMATIONs

  //values
  const snappingXLeft = useSharedValue(null)
  const snappingXRight = useSharedValue(null)
  const snappingYTop = useSharedValue(null)
  const snappingYBottom = useSharedValue(null)
  const snapLeftX = useSharedValue(null)
  const snapLeftY = useSharedValue(null)
  const snapRightX = useSharedValue(null)
  const snapRightY = useSharedValue(null)
  const snapTopX = useSharedValue(null)
  const snapTopY = useSharedValue(null)
  const snapBottomX = useSharedValue(null)
  const snapBottomY = useSharedValue(null)
  const snapTopWidth = useSharedValue(null)
  const snapBottomWidth = useSharedValue(null)
  const snapLeftHeight = useSharedValue(null)
  const snapRightHeight = useSharedValue(null)
  const hitMarginV = useSharedValue(null)
  const hitMarginH = useSharedValue(null)
  const invalid = useSharedValue(false)
  const curCell = useSharedValue(null)
  const cellInfo = useSharedValue([])
  const zoomDifference = useSharedValue({ x: 0, y: 0 })
  const zoomStart = useSharedValue({ x: 0, y: 0 })
  const canvasFocal = useSharedValue({ x: 0, y: 0 })
  const pageFocal = useSharedValue({ x: 0, y: 0 })
  const panStart = useSharedValue({ x: 0, y: 0 })
  const startScale = useSharedValue(0);
  const zooming = useSharedValue(false)
  const scale = useSharedValue(initialScale);
  const zoomX = useSharedValue(-((docInfo.width - (docInfo.width * scale.value)) / 2) / initialScale);
  const zoomY = useSharedValue(-((docInfo.height - (docInfo.height * scale.value)) / 2) / initialScale);
  const dragX = useSharedValue(0);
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
  const canvasOpacity = useSharedValue(1)
  const pagesY = useSharedValue(0)
  const lastPageY = useSharedValue(0)

  //styles
  const pageStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: pagesY.value },
    ],
  }))

  const zoomStyles = useAnimatedStyle(() => ({
    transform: [
      { scale: isTablet ? scale.value * 1.6 : scale.value },
      { translateX: zoomX.value },
      { translateY: isTablet ? zoomY.value * 0.61 : zoomY.value },
    ],
    opacity: canvasOpacity.value,
  }))


  const nonActiveZoomStyles = useAnimatedStyle(() => ({
    transform: [
      { scale: isTablet ? scale.value * 1.6 : scale.value },
      // { translateX: zoomX.value },
      // { translateY: isTablet ? zoomY.value * 0.61 : zoomY.value },
    ],
    opacity: canvasOpacity.value,
  }))

  const horizontalMarginStyles = useAnimatedStyle(() => {
    let top = 0
    if (hitMarginH.value === "T") top = docInfo.marginTop
    if (hitMarginH.value === "B") top = docInfo.height - docInfo.marginBottom
    if (hitMarginH.value === "C") top = docInfo.height / 2

    return ({
    position: 'absolute',
    width: docInfo.width,
    height: 3,
    top: top,
    left: 0,
    opacity: hitMarginH.value === "T" || hitMarginH.value === "B" || hitMarginH.value === "C" ? .2 : 0,
    backgroundColor: "#007AFF"
  })})

  const verticalMarginStyles = useAnimatedStyle(() => {
    let left = 0
    if (hitMarginV.value === "L") left = docInfo.marginLeft
    if (hitMarginV.value === "R") left = docInfo.width - docInfo.marginRight
    if (hitMarginV.value === "C") left = docInfo.width / 2
    return ({
      position: 'absolute',
      width: 3,
      height: docInfo.height,
      top: 0,
      left: left,
      opacity: hitMarginV.value === "L" || hitMarginV.value === "R" || hitMarginV.value === "C" ? .2 : 0,
      backgroundColor: "#007AFF"
    })
  })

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

  const xSnapLeftStyles = useAnimatedStyle(() => ({
    height: snapLeftHeight.value,
    width: 2,
    backgroundColor: "#007AFF",
    position: "absolute",
    top: snapLeftY.value,
    left: snapLeftX.value,
    opacity: snappingXLeft.value ? 1 : 0,
    zIndex: 100
  }))

  const xSnapRightStyles = useAnimatedStyle(() => ({
    height: snapRightHeight.value,
    width: 2,
    backgroundColor: "#007AFF",
    position: "absolute",
    top: snapRightY.value,
    left: snapRightX.value,
    opacity: snappingXRight.value ? 1 : 0,
    zIndex: 100
  }))

  const ySnapTopStyles = useAnimatedStyle(() => ({
    height: 2,
    width: snapTopWidth.value,
    backgroundColor: "#007AFF",
    position: "absolute",
    top: snapTopY.value,
    left: snapTopX.value,
    opacity: snappingYTop.value ? 1 : 0,
    zIndex: 100
  }))

  const ySnapBottomStyles = useAnimatedStyle(() => ({
    height: 2,
    width: snapBottomWidth.value,
    backgroundColor: "#007AFF",
    position: "absolute",
    top: snapBottomY.value,
    left: snapBottomX.value,
    opacity: snappingYBottom.value ? 1 : 0,
    zIndex: 100
  }))

  //functions
  const addAction = (action, value) => {
    if (action === "typing") {
      if (lastTextEditTime.current === null || new Date() - lastTextEditTime.current < 500) {
        if (lastTextEditTime.current === null) {
          const newAction = {
            action: action,
            value: value,
          }
          undo.current.push(newAction)
        }
        lastTextEditTime.current = new Date()
        return
      } else {
        const newAction = {
          action: action,
          value: value,
        }
        lastTextEditTime.current = null
        undo.current.push(newAction)
      }
    } else {
      const newAction = {
        action: action,
        value: value,
      }
      undo.current.push(newAction)
    }
    if (redo.current.length > 0) redo.current = []
  }

  const isInvalid = (x, y, width, height) => {
    'worklet';
    const middleX = docInfo.width / 2
    const middleY = docInfo.height / 2
    const elementMiddleX = x + (width / 2)
    const elementMiddleY = y + (height / 2)
    const maxX = x + width
    const maxY = y + height
    hitMarginV.value = null
    hitMarginH.value = null
    let closestXLeft = null
    let closestXRight = null
    let xLeft = null
    let xRight = null
    let xLeftDiff = Infinity
    let xRightDiff = Infinity
    let closestYTop = null
    let closestYBottom = null
    let yTop = null
    let yBottom = null
    let yTopDiff = Infinity
    let yBottomDiff = Infinity


    if (x <= docInfo.marginLeft && selected.pageLocation === undefined) {
      hitMarginV.value = "L"
    }
    if (maxX >= docInfo.width - docInfo.marginRight && selected.pageLocation === undefined) {
      hitMarginV.value = "R"
    }
    if (y <= docInfo.marginTop && selected.pageLocation === undefined) {
      hitMarginH.value = "T"
    }
    if (maxY >= docInfo.height - docInfo.marginBottom && selected.pageLocation === undefined) {
      hitMarginH.value = "B"
    }
    if (x > middleX - 5 && x < middleX + 5) {
      dragX.value = middleX - selected.x
      hitMarginV.value = "C"
    }
    if (maxX > middleX - 5 && maxX < middleX + 5) {
      dragX.value = (middleX - selected.width) - selected.x
      hitMarginV.value = "C"
    }
    if (y > middleY - 5 && y < middleY + 5) {
      dragY.value = middleY - selected.y
      hitMarginH.value = "C"
    }
    if (maxY > middleY - 5 && maxY < middleY + 5) {
      dragY.value = (middleY - selected.height) - selected.y
      hitMarginH.value = "C"
    }
    if (elementMiddleX > middleX - 5 && elementMiddleX < middleX + 5) {
      dragX.value = (middleX - (selected.width / 2)) - selected.x
      hitMarginV.value = "C"
    }
    if (elementMiddleY > middleY - 5 && elementMiddleY < middleY + 5) {
      dragY.value = (middleY - (selected.height / 2)) - selected.y
      hitMarginH.value = "C"
    }

    // if (x < docInfo.marginLeft || maxX > docInfo.width - docInfo.marginRight || y < docInfo.marginTop || maxY > docInfo.height - docInfo.marginBottom) return false
    for (const range of used) {
      if (range.id === selected.elementID) continue
      const found = elements.find(element => element.elementID === range.id)
      if (found.page !== canvasPage) continue

      if (Math.abs(x - range.xMin) < xLeftDiff) {
        xLeftDiff = Math.abs(x - range.xMin)
        closestXLeft = range
        xLeft = "L"
      }
      if (Math.abs(x - range.xMax) < xLeftDiff) {
        xLeftDiff = Math.abs(x - range.xMax)
        closestXLeft = range
        xLeft = "R"
      }
      if (Math.abs(maxX - range.xMax) < xRightDiff) {
        xRightDiff = Math.abs(maxX - range.xMax)
        closestXRight = range
        xRight = "R"
      }
      if (Math.abs(maxX - range.xMin) < xRightDiff) {
        xRightDiff = Math.abs(maxX - range.xMin)
        closestXRight = range
        xRight = "L"
      }
      if (Math.abs(y - range.yMin) < yTopDiff) {
        yTopDiff = Math.abs(y - range.yMin)
        closestYTop = range
        yTop = "T"
      }
      if (Math.abs(y - range.yMax) < yTopDiff) {
        yTopDiff = Math.abs(y - range.yMax)
        closestYTop = range
        yTop = "B"
      }
      if (Math.abs(maxY - range.yMax) < yBottomDiff) {
        yBottomDiff = Math.abs(maxY - range.yMax)
        closestYBottom = range
        yBottom = "B"
      }
      if (Math.abs(maxY - range.yMin) < yBottomDiff) {
        yBottomDiff = Math.abs(maxY - range.yMin)
        closestYBottom = range
        yBottom = "T"
      }

      if (xLeftDiff <= 4 && moving) {
        snappingXLeft.value = true
        if (xLeft === "L") {
          const newX = closestXLeft.xMin - selected.x
          dragX.value = newX
          snapLeftX.value = closestXLeft.xMin
          snapLeftY.value = closestXLeft.yMin > y ? y : closestXLeft.yMin
          snapLeftHeight.value = closestXLeft.yMin > y ? Math.abs(closestXLeft.yMax - y) : Math.abs(closestXLeft.yMin - maxY)
        }
        if (xLeft === "R") {
          const newX = closestXLeft.xMax - selected.x
          dragX.value = newX
          snapLeftX.value = closestXLeft.xMax
          snapLeftY.value = closestXLeft.yMin > y ? y : closestXLeft.yMin
          snapLeftHeight.value = closestXLeft.yMin > y ? Math.abs(closestXLeft.yMax - y) : Math.abs(closestXLeft.yMin - maxY)
        }
      }
      if (xRightDiff <= 4 && moving) {
        snappingXRight.value = true
        if (xRight === "R") {
          const newX = closestXRight.xMax - selected.width - selected.x
          dragX.value = newX
          snapRightX.value = closestXRight.xMax
          snapRightY.value = closestXRight.yMin > y ? y : closestXRight.yMin
          snapRightHeight.value = closestXRight.yMin > y ? Math.abs(closestXRight.yMax - y) : Math.abs(closestXRight.yMin - maxY)
        }
        if (xRight === "L") {
          const newX = closestXRight.xMin - selected.width - selected.x
          dragX.value = newX
          snapRightX.value = closestXRight.xMin
          snapRightY.value = closestXRight.yMin > y ? y : closestXRight.yMin
          snapRightHeight.value = closestXRight.yMin > y ? Math.abs(closestXRight.yMax - y) : Math.abs(closestXRight.yMin - maxY)
        }
      }
      if (yTopDiff <= 4 && moving) {
        snappingYTop.value = true
        if (yTop === "T") {
          const newY = closestYTop.yMin - selected.y
          dragY.value = newY
          snapTopY.value = closestYTop.yMin
          snapTopX.value = closestYTop.xMin > x ? x : closestYTop.xMin
          snapTopWidth.value = closestYTop.xMin > x ? Math.abs(closestYTop.xMax - x) : Math.abs(closestYTop.xMin - maxX)
        }
        if (yTop === "B") {
          const newY = closestYTop.yMax - selected.y
          dragY.value = newY
          snapTopY.value = closestYTop.yMax
          snapTopX.value = closestYTop.xMin > x ? x : closestYTop.xMin
          snapTopWidth.value = closestYTop.xMin > x ? Math.abs(closestYTop.xMax - x) : Math.abs(closestYTop.xMin - maxX)
        }
      }
      if (yBottomDiff <= 4 && moving) {
        snappingYBottom.value = true
        if (yBottom === "B") {
          const newY = closestYBottom.yMax - selected.height - selected.y
          dragY.value = newY
          snapBottomY.value = closestYBottom.yMax
          snapBottomX.value = closestYBottom.xMin > x ? x : closestYBottom.xMin
          snapBottomWidth.value = closestYBottom.xMin > x ? Math.abs(closestYBottom.xMax - x) : Math.abs(closestYBottom.xMin - maxX)
        }
        if (yBottom === "T") {
          const newY = closestYBottom.yMin - selected.height - selected.y
          dragY.value = newY
          snapBottomY.value = closestYBottom.yMin
          snapBottomX.value = closestYBottom.xMin > x ? x : closestYBottom.xMin
          snapBottomWidth.value = closestYBottom.xMin > x ? Math.abs(closestYBottom.xMax - x) : Math.abs(closestYBottom.xMin - maxX)
        }
      }
      if (xLeftDiff > 4) {
        snappingXLeft.value = null
        snapLeftX.value = null
        snapLeftY.value = null
        snapLeftHeight.value = null
      }
      if (xRightDiff > 4) {
        snappingXRight.value = null
        snapRightX.value = null
        snapRightY.value = null
        snapRightHeight.value = null
      }
      if (yTopDiff > 4) {
        snappingYTop.value = null
        snapTopX.value = null
        snapTopY.value = null
        snapTopWidth.value = null
      }
      if (yBottomDiff > 4) {
        snappingYBottom.value = null
        snapBottomX.value = null
        snapBottomY.value = null
        snapBottomWidth.value = null
      }

      if (maxX > range.xMin && maxX < range.xMax && (y > range.yMin && y < range.yMax)) return true

      if (x > range.xMin && x < range.xMax && (y > range.yMin && y < range.yMax)) return true

      if (maxX > range.xMin && maxX < range.xMax && (maxY > range.yMin && maxY < range.yMax)) return true

      if (x > range.xMin && x < range.xMax && (maxY > range.yMin && maxY < range.yMax)) return true

      if (maxX > range.xMin && maxX < range.xMax && (y < range.yMin && maxY > range.yMax)) return true

      if (x > range.xMin && x < range.xMax && (y < range.yMin && maxY > range.yMax)) return true

      if (x < range.xMin && maxX > range.xMax && (maxY > range.yMin && maxY < range.yMax)) return true

      if (x < range.xMin && maxX > range.xMax && (y > range.yMin && y < range.yMax)) return true

      if (x < range.xMin && maxX > range.xMax && (y < range.yMin && maxY > range.yMax)) return true
    }

    return false
  }

  const placeElement = (newDocInfo) => {
    dragX.value = 0
    dragY.value = 0
    dispatch(replaceElements(newDocInfo))
    setMoving(false)
  }

  //move
  const updateMove = (translationX, translationY) => {
    'worklet'
    translationX = (translationX / scale.value)
    translationY = (translationY / scale.value)
    if (!moving || adjustingDimensions || !selected || selected.locked === true) return
    const newInvalid = isInvalid(selected.x + translationX, selected.y + translationY, selected.width, selected.height)
    if (newInvalid !== invalid.value) invalid.value = newInvalid
    if (selected.pageLocation === "header") {
      let newY = selected.y + translationY
      let newX = selected.x + translationX
      let middleX = docInfo.width / 2
      dragX.value = translationX
      dragY.value = translationY
      if (newX <= 0) {
        const desiredX = 0
        dragX.value = desiredX - selected.x
      }
      if (newX + selected.width >= docInfo.width) {
        const desiredX = docInfo.width - selected.width
        dragX.value = desiredX - selected.x
      }
      if (selected.y < docInfo.marginTop && newY + selected.height > docInfo.marginTop) {
        const desiredY = docInfo.marginTop - resizeHeight.value
        dragY.value = desiredY - selected.y
        hitMarginH.value = "T"
      }
      if (newY <= 0) {
        const desiredY = 0
        dragY.value = desiredY - selected.y
      }
      if (newX >= docInfo.marginLeft - 5 && newX <= docInfo.marginLeft + 5) {
        const desiredX = docInfo.marginLeft
        dragX.value = desiredX - selected.x
        hitMarginV.value = "L"
      }
      if (newX + selected.width >= docInfo.marginLeft - 5 && newX + selected.width <= docInfo.marginLeft + 5) {
        const desiredX = docInfo.marginLeft - selected.width
        dragX.value = desiredX - selected.x
        hitMarginV.value = "L"
      }
      if (newX + selected.width >= docInfo.width - docInfo.marginRight - 5 && newX + selected.width <= docInfo.width - docInfo.marginRight + 5) {
        const desiredX = docInfo.width - docInfo.marginRight - selected.width
        dragX.value = desiredX - selected.x
        hitMarginV.value = "R"
      }
      if (newX >= docInfo.width - docInfo.marginRight - 5 && newX <= docInfo.width - docInfo.marginRight + 5) {
        const desiredX = docInfo.width - docInfo.marginRight
        dragX.value = desiredX - selected.x
        hitMarginV.value = "R"
      }
      if (newX >= middleX - 5 && newX <= middleX + 5) {
        const desiredX = middleX
        dragX.value = desiredX - selected.x
        hitMarginV.value = "C"
      }
      if (newX + selected.width >= middleX - 5 && newX + selected.width <= middleX + 5) {
        const desiredX = middleX - selected.width
        dragX.value = desiredX - selected.x
        hitMarginV.value = "C"
      }
      if (newX + (selected.width / 2) >= middleX - 5 && newX + (selected.width / 2) <= middleX + 5) {
        const desiredX = middleX - (selected.width / 2)
        dragX.value = desiredX - selected.x
        hitMarginV.value = "C"
      }
      return
    }
    if (selected.pageLocation === "footer") {
      let newY = selected.y + translationY
      let newX = selected.x + translationX
      let middleX = docInfo.width / 2
      dragX.value = translationX
      dragY.value = translationY
      if (newX <= 0) {
        const desiredX = 0
        dragX.value = desiredX - selected.x
      }
      if (newX + selected.width >= docInfo.width) {
        const desiredX = docInfo.width - selected.width
        dragX.value = desiredX - selected.x
      }
      if (newY <= docInfo.height - docInfo.marginBottom) {
        const desiredY = docInfo.height - docInfo.marginBottom
        dragY.value = desiredY - selected.y
        hitMarginH.value = "B"
      }
      if (newY + selected.height >= docInfo.height) {
        const desiredY = docInfo.height - selected.height
        dragY.value = desiredY - selected.y
      }
      if (newX >= docInfo.marginLeft - 5 && newX <= docInfo.marginLeft + 5) {
        const desiredX = docInfo.marginLeft
        dragX.value = desiredX - selected.x
        hitMarginV.value = "L"
      }
      if (newX + selected.width >= docInfo.marginLeft - 5 && newX + selected.width <= docInfo.marginLeft + 5) {
        const desiredX = docInfo.marginLeft - selected.width
        dragX.value = desiredX - selected.x
        hitMarginV.value = "L"
      }
      if (newX + selected.width >= docInfo.width - docInfo.marginRight - 5 && newX + selected.width <= docInfo.width - docInfo.marginRight + 5) {
        const desiredX = docInfo.width - docInfo.marginRight - selected.width
        dragX.value = desiredX - selected.x
        hitMarginV.value = "R"
      }
      if (newX >= docInfo.width - docInfo.marginRight - 5 && newX <= docInfo.width - docInfo.marginRight + 5) {
        const desiredX = docInfo.width - docInfo.marginRight
        dragX.value = desiredX - selected.x
        hitMarginV.value = "R"
      }
      if (newX >= middleX - 5 && newX <= middleX + 5) {
        const desiredX = middleX
        dragX.value = desiredX - selected.x
        hitMarginV.value = "C"
      }
      if (newX + selected.width >= middleX - 5 && newX + selected.width <= middleX + 5) {
        const desiredX = middleX - selected.width
        dragX.value = desiredX - selected.x
        hitMarginV.value = "C"
      }
      if (newX + (selected.width / 2) >= middleX - 5 && newX + (selected.width / 2) <= middleX + 5) {
        const desiredX = middleX - (selected.width / 2)
        dragX.value = desiredX - selected.x
        hitMarginV.value = "C"
      }
      return
    }
    if (!hitMarginV.value && !snappingXLeft.value && !snappingXRight.value) {
      dragX.value = translationX
    } else {
      if (hitMarginV.value === "R") {
        const desiredX = (docInfo.width - docInfo.marginRight) - selected.width
        dragX.value = desiredX - selected.x
      }
      if (hitMarginV.value === "L") {
        const desiredX = docInfo.marginLeft
        dragX.value = desiredX - selected.x
      }
    }
    if (!hitMarginH.value && !snappingYTop.value && !snappingYBottom.value) {
      if (snappingYTop.value || snappingYBottom.value) return
      dragY.value = translationY
    } else {
      if (hitMarginH.value === "T") {
        const desiredY = docInfo.marginTop
        dragY.value = desiredY - selected.y
      }
      if (hitMarginH.value === "B") {
        const desiredY = (docInfo.height - docInfo.marginBottom) - selected.height
        dragY.value = desiredY - selected.y
      }
    }
    if (newInvalid !== invalid.value) invalid.value = newInvalid
  }

  const endMove = () => {
    'worklet'
    if (!moving || adjustingDimensions || selected.locked === true) return
    runOnJS(addAction)(`edit`, selected)
    invalid.value = false
    const newElement = { ...selected }
    let x = selected.x + dragX.value
    let y = selected.y + dragY.value
    newElement.x = x
    newElement.y = y
    if (selected.pageLocation !== undefined) {
      const newDocInfo = [...elements].map(element => {
        if (element.pageGroupID === selected.pageGroupID) {
          return { ...element, x, y }
        } else {
          return element
        }
      })
      let newUsed = []
      for (const doc of newDocInfo.filter(e => !e.cellID && e.page === canvasPage)) {
        const range = { id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height }
        newUsed = [...newUsed, range]
      }
      hitMarginV.value = null
      hitMarginH.value = null
      runOnJS(setUsed)(newUsed)
      runOnJS(setSelected)(newElement)
      runOnJS(placeElement)(newDocInfo)
    }else {
      const newDocInfo = elements.filter(doc => doc.elementID !== selected.elementID)
      newDocInfo.push(newElement)
      let newUsed = []
      for (const doc of newDocInfo.filter(e => !e.cellID)) {
        const range = { id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height }
        newUsed = [...newUsed, range]
      }
      hitMarginV.value = null
      hitMarginH.value = null
      runOnJS(setUsed)(newUsed)
      runOnJS(setSelected)(newElement)
      runOnJS(placeElement)(newDocInfo)
    }
  }

  //resize
  const resizeTable = () => {
    'worklet';
    const heightDifference = resizeHeight.value - selected.height
    const widthDifference = resizeWidth.value - selected.width
    const newTable = { ...selected }
    for (let i = 0; i < newTable.rows; i++) {
      const newHeight = newTable[`row_${i}_height`] + (heightDifference / newTable.rows)
      if (newHeight < 0) continue
      newTable[`row_${i}_height`] = newTable[`row_${i}_height`] + (heightDifference / newTable.rows)
    }
    for (let i = 0; i < newTable.columns; i++) {
      newTable[`column_${i}_width`] = newTable[`column_${i}_width`] + (widthDifference / newTable.columns)
    }
    tableData.value = newTable
  }

  const endResizeTable = (newElement) => {
    'worklet';
    if (newElement.elementType !== "table") return
    const newTableCells = [...tableElements].map(cell => {
      let top = 0
      let left = 0
      let height = 0
      let width = 0
      for (let i = 0; i < cell.rowStart; i++) {
        top += newElement[`row_${i}_height`]
      }
      for (let i = 0; i < cell.columnStart; i++) {
        left += newElement[`column_${i}_width`]
      }
      for (let i = cell.rowStart; i <= cell.rowEnd; i++) {
        height += newElement[`row_${i}_height`]
      }
      for (let i = cell.columnStart; i <= cell.columnEnd; i++) {
        width += newElement[`column_${i}_width`]
      }
      return { ...cell, top, left, height, width }
    })
    runOnJS(setTableElements)(newTableCells)
    cellInfo.value = newTableCells
    tableData.value.cells = newTableCells
  }

  const updateTop = (translationY) => {
    'worklet';
    if (!adjustingDimensions.includes("T")) return
    const newHeight = selected.height - translationY
    const newY = selected.y + translationY
    if (newHeight <= 0) return
    if (selected.pageLocation === "header" && newY <= 0) {
      const desiredY = 0
      const desiredHeight = selected.height + selected.y
      dragY.value = desiredY - selected.y
      resizeHeight.value = desiredHeight
      return
    }
    if (selected.pageLocation === "footer" && newY <= docInfo.height - docInfo.marginBottom) {
      const desiredY = docInfo.height - docInfo.marginBottom
      const desiredHeight = selected.height + (selected.y - desiredY)
      dragY.value = desiredY - selected.y
      resizeHeight.value = desiredHeight
      hitMarginH.value = "B"
      return

    }
    if (newY <= docInfo.marginTop && selected.pageLocation === undefined) {
      dragY.value = docInfo.marginTop - selected.y
    } else {
      dragY.value = translationY
      resizeHeight.value = newHeight
    }
  }
  const updateBottom = (translationY) => {
    'worklet';
    if (!adjustingDimensions.includes("B")) return
    const newHeight = selected.height + translationY
    if (newHeight <= 0) return
    if (selected.pageLocation === "header" && selected.y + newHeight >= docInfo.marginTop) {
      const desiredHeight = docInfo.marginTop - selected.y
      resizeHeight.value = desiredHeight
      hitMarginH.value = "T"
      return
    }
    if (selected.pageLocation === "footer" && selected.y + newHeight >= docInfo.height) {
      const desiredHeight = docInfo.height - selected.y
      resizeHeight.value = desiredHeight
      return
    }
    if (selected.y + newHeight >= docInfo.height - docInfo.marginBottom && selected.pageLocation === undefined) {
      const desiredHeight = (docInfo.height - docInfo.marginBottom) - selected.y
      resizeHeight.value = desiredHeight
    } else {
      resizeHeight.value = newHeight
    }
  }

  const updateRight = (translationX) => {
    'worklet';
    if (!adjustingDimensions.includes("R")) return
    const newWidth = selected.width + translationX
    if (newWidth <= 0) return
    if (selected.pageGroupID && selected.x + newWidth >= docInfo.width) {
      const desiredWidth = docInfo.width - selected.x
      resizeWidth.value = desiredWidth
      return
    }
    if (selected.x + newWidth >= docInfo.width - docInfo.marginRight && selected.pageLocation === undefined) {
      const desiredWidth = (docInfo.width - docInfo.marginRight) - selected.x
      resizeWidth.value = desiredWidth
    } else {
      resizeWidth.value = newWidth
    }
  }

  const updateLeft = (translationX) => {
    'worklet';
    if (!adjustingDimensions.includes("L")) return
    const newWidth = selected.width - translationX
    const newX = selected.x + translationX
    if (newWidth <= 0) return
    if (selected.pageGroupID && newX <= 0) {
      const desiredX = 0
      dragX.value = desiredX - selected.x
      const desiredWidth = selected.width + selected.x
      resizeWidth.value = desiredWidth
      return
    }
    if (newX <= docInfo.marginLeft && selected.pageLocation === undefined) {
      dragX.value = docInfo.marginLeft - selected.x
    } else {
      dragX.value = translationX
      resizeWidth.value = newWidth
    }
  }


  const updateSize = (translationX, translationY) => {
    'worklet';
    if (!adjustingDimensions || selected.locked === true) return
    translationX = (translationX / scale.value)
    translationY = (translationY / scale.value)
    const newInvalid = isInvalid(selected.x + dragX.value, selected.y + dragY.value, resizeWidth.value, resizeHeight.value)
    invalid.value = newInvalid
    updateTop(translationY)
    updateBottom(translationY)
    updateRight(translationX)
    updateLeft(translationX)
    resizeTable()
  }

  const workletReplaceElements = (newDocInfo) => {
    dispatch(replaceElements(newDocInfo))
  }

  const endResize = () => {
    'worklet';
    if (!adjustingDimensions || selected.locked === true) return
    invalid.value = false
    // if (invalid.value) {
    //   dragX.value = 0
    //   dragY.value = 0
    //   resizeHeight.value = selected.height
    //   resizeWidth.value = selected.width
    //   if (selected.elementType === "table") tableData.value = selected
    //   invalid.value = false
    //   return
    // }

    const newElement = selected.elementType === "table" ? tableData.value : { ...selected }
    runOnJS(addAction)(`edit`, selected)
    let x = selected.x + dragX.value
    let y = selected.y + dragY.value
    let newDocInfo = elements.filter(doc => doc.elementID !== selected.elementID)
    if (dragX.value !== 0) {
      newElement.x = x
    }
    if (dragY.value !== 0) {
      newElement.y = y
    }
    newElement.width = resizeWidth.value
    newElement.height = resizeHeight.value
    newDocInfo.push(newElement)
    endResizeTable(newElement)
    let newUsed = []
    for (const doc of newDocInfo.filter(e => !e.cellID)) {
      const range = { id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height }
      newUsed = [...newUsed, range]
    }
    hitMarginV.value = null
    hitMarginH.value = null
    if (newElement.pageGroupID) {
      newDocInfo  = [...elements].map(doc => {
        if (doc.pageGroupID === newElement.pageGroupID) {
          return {
            ...doc,
            height: resizeHeight.value,
            width: resizeWidth.value,
            x: newElement.x,
            y: newElement.y
          }
        } else {
          return doc
        }
      })
    }
    runOnJS(setUsed)(newUsed)
    runOnJS(placeElement)(newDocInfo)
    runOnJS(setSelected)(newElement)
    runOnJS(setAdjustingDimensions)(null)
  }


  //pan
  const startPan = () => {
    'worklet';
    if (moving || adjustingDimensions || cellAdjustment || zooming.value) return
    panStart.value = { x: zoomX.value, y: zoomY.value }
  }

  const updatePan = (translationX, translationY) => {
    'worklet';
    if (moving || adjustingDimensions || cellAdjustment || zooming.value) return
    if (inView) {
      pagesY.value = lastPageY.value + translationY
    } else {
      zoomX.value = (translationX / scale.value) + panStart.value.x
      zoomY.value = (translationY / scale.value) + panStart.value.y
    }
  }


  //table

  const updateRowSize = (translationY) => {
    'worklet';
    if (cellAdjustment !== "row") return
    let newHeight = selected.height + translationY
    const newTable = { ...selected }
    if (newTable[`row_${cellSelect.value.bottomRow}_height`] + translationY < 10) return
    resizeHeight.value = newHeight
    newTable[`row_${cellSelect.value.bottomRow}_height`] += translationY
    let height = 0
    for (let i = cellSelect.value.topRow; i <= cellSelect.value.bottomRow; i++) {
      height += selected[`row_${i}_height`]
    }
    cellSelectHeight.value = height + translationY
    const newCells = cellInfo.value.map((cell, idx) => {
      if (cell.rowEnd === cellSelect.value.bottomRow) {
        cell.height = tableElements[idx].height + translationY
      }
      if (cell.rowStart > cellSelect.value.bottomRow) {
        cell.top = tableElements[idx].top + translationY
      }
      return cell
    })
    newTable.cells = newCells
    cellInfo.value = newCells
    tableData.value = newTable
    resizeHeight.value = tableData.value.height + translationY
    const newInvalid = isInvalid(selected.x, selected.y, selected.width, resizeHeight.value)
    invalid.value = newInvalid
  }

  const updateColumnSize = (translationX) => {
    'worklet';
    if (cellAdjustment !== "column") return
    const newTable = { ...selected }
    if (
      newTable[`column_${cellSelect.value.rightColumn}_width`] + translationX < 10
      || newTable[`column_${cellSelect.value.rightColumn + 1}_width`] - translationX < 10
    ) return
    newTable[`column_${cellSelect.value.rightColumn}_width`] += translationX
    if (cellSelect.value.rightColumn !== selected.columns - 1) {
      newTable[`column_${cellSelect.value.rightColumn + 1}_width`] -= translationX
    } else {
      newTable.width += translationX
      resizeWidth.value = newTable.width
    }
    let width = 0
    for (let i = cellSelect.value.leftColumn; i <= cellSelect.value.rightColumn; i++) {
      width += selected[`column_${i}_width`]
    }
    cellSelectWidth.value = width + translationX
    const newCells = cellInfo.value.map((cell, idx) => {
      if (cell.columnEnd === cellSelect.value.rightColumn) {
        cell.height = tableElements[idx].width + translationX
      }
      if (cell.columnStart === cellSelect.value.rightColumn + 1) {
        cell.height = tableElements[idx].width - translationX
        cell.left = tableElements[idx].left + translationX
      }
      return cell
    })
    newTable.cells = newCells
    cellInfo.value = newCells
    tableData.value = newTable
  }

  const updateCellSize = (translationX, translationY) => {
    'worklet';
    if (!cellAdjustment) return
    translationX = (translationX / scale.value)
    translationY = (translationY / scale.value)
    updateRowSize(translationY)
    updateColumnSize(translationX)
  }

  const addPage = () => {
    const newInfo = {...docInfo}
    let pageComponents = {}
    const newElements = [...elements]
    for (const element of newElements) {
      if (element.pageGroupID) {
        pageComponents[element.pageGroupID] = element
      }
    }
    for (const key in pageComponents) {
      const element = pageComponents[key]
      const newElement = {
        ...element,
        page: newInfo.pages,
        elementID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
      }
      newElements.push(newElement)
    }
    newInfo.pages += 1
    dispatch(replaceElements(newElements))
    dispatch(replaceDocInfo(newInfo))
  }

  const fillPageControl = async () => {
    const res = []
    for (let i = 0; i < docInfo.pages + 1; i++) {
      if (screenshotRefs.current[i] && screenshotRefs.current[i] !== undefined) {
        try {
          const uri = await captureRef(screenshotRefs.current[i], { format: 'png', quality: 1 })
          if (res.length < docInfo.pages) res.push(uri)
        } catch (e) {
          console.log(e)
        }
      } else {
        console.log("NOT FOUND", i)
      }
    }


    setPagePreviews(res)
  }
  const getResponsiveHeightWorklet = (height) => {
    'worklet';
    const percent =  height / 844;

    let res = deviceHeight * percent;
    return res;
  };

  const endPagePan = () => {
    'worklet';
    if (!inView) return
    const height = areaSize.height
    let page = 0
    let top = 0
    let difference = Infinity
    for (let i = 0; i < docInfo.pages + 1; i++) {
      const curDifference = Math.abs((i * height) - Math.abs(pagesY.value))
      if (curDifference < difference) {
        difference = curDifference
        page = i
        top = i * height
      }
    }
    console.log("TOP", top, pagesY.value)
    runOnJS(setCanvasPage)(page)
    if (page > docInfo.pages - 1) {
      const newInfo = {...docInfo}
      newInfo.pages += 1
      runOnJS(addPage)()
    }
    lastPageY.value = -top
    pagesY.value = withSpring(-top, {overshootClamping: true,})
  }

  const endCellResize = () => {
    "worklet";
    if (!cellAdjustment) return
    // if (invalid.value) {
    //   dragX.value = 0
    //   dragY.value = 0
    //   resizeHeight.value = selected.height
    //   resizeWidth.value = selected.width
    //   invalid.value = false
    //   tableData.value = selected
    //   cellInfo.value = tableElements
    //   let height = 0
    //   for (let i = cellSelect.value.topRow; i <= cellSelect.value.bottomRow; i++) {
    //     height += selected[`row_${i}_height`]
    //   }
    //   cellSelectHeight.value = height
    //   return
    // }
    const newElement = tableData.value
    runOnJS(addAction)(`edit`, selected)
    const newDocInfo = elements.filter(doc => doc.elementID !== selected.elementID)
    newElement.height = resizeHeight.value
    newDocInfo.push(newElement)
    let newUsed = []
    for (const doc of newDocInfo.filter(e => !e.cellID)) {
      const range = { id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height }
      newUsed = [...newUsed, range]
    }
    runOnJS(placeElement)(newDocInfo)
    runOnJS(setTableElements)(cellInfo.value)
    runOnJS(setCellAdjustment)(null)
    runOnJS(setSelected)(newElement)
    runOnJS(setUsed)(newUsed)
    runOnJS(setMoving)(false)
  }

  function expandCell(info, tR, bR, lC, rC) {
    "worklet";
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
    return { tR, bR, lC, rC }
  }


  const adjustCellSelection = (x, y, boxX, boxY) => {
    'worklet';
    if (!selectingCells) return
    let topRow = cellSelect.value.topRow
    let bottomRow = cellSelect.value.bottomRow
    let leftColumn = cellSelect.value.leftColumn
    let rightColumn = cellSelect.value.rightColumn
    const realX = x
    const realY = y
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
    } if (growRight) {
      rightColumn = cell.columnEnd
    }
    if (growUp || growDown || growLeft || growRight) {
      const { tR, bR, lC, rC } = expandCell([...tableElements], topRow, bottomRow, leftColumn, rightColumn)
      cellSelect.value = { topRow: tR, bottomRow: bR, leftColumn: lC, rightColumn: rC }
      let topPixel = 0
      let leftPixel = 0
      for (let i = 0; i < tR; i++) {
        topPixel += selected[`row_${i}_height`]
      }
      for (let i = 0; i < lC; i++) {
        leftPixel += selected[`column_${i}_width`]
      }
      cellSelectTop.value = topPixel
      cellSelectLeft.value = leftPixel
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
        for (let i = row + 1; i <= bottomRow; i++) {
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
        for (let i = column + 1; i <= rightColumn; i++) {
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

  // const zoom = Gesture.Pinch()
  // .onStart((event) => {
  //   zooming.value = true
  //   const focalX = event.focalX 
  //   const focalY = event.focalY 
  //   const scaleHeight = (docInfo.height - (docInfo.height * scale.value)) / 2
  //   const subFromHeight = scaleHeight / scale.value
  //   const scaleWidth = (docInfo.width - (docInfo.width * scale.value)) / 2 
  //   const subFromWidth = scaleWidth / scale.value

  //   let canvasX = zoomX.value
  //   if (zoomX.value < 0) {
  //     canvasX += subFromWidth
  //   } else {
  //     canvasX -= subFromWidth
  //   }
  //   let canvasY = zoomY.value
  //   if (zoomY.value < 0) {
  //     canvasY += subFromHeight
  //   } else {
  //     canvasY -= subFromHeight
  //   }
  //   const realFocalX = focalX - canvasX
  //   const realFocalY = focalY - canvasY
  //   canvasFocal.value = { x: realFocalX, y: realFocalY }
  //   pageFocal.value = { x: focalX, y: focalY }
  //   startScale.value = scale.value
  //   zoomStart.value = { x: zoomX.value, y: zoomY.value }

  //   console.log("FOCAL POINT", focalX, focalY)
  // })
  // .onUpdate((event) => {
  //   if (event.numberOfPointers !== 2) return
  //   const newScale = startScale.value * event.scale
  //   // if (newScale < (initialScale * .75)) {
  //   //   runOnJS(setShowPageControl)(true)
  //   // } else {
  //   //   runOnJS(setShowPageControl)(false)
  //   // }
  //   if (newScale < (initialScale)) runOnJS(setInView)(true)
  //   if (newScale >= (initialScale)) runOnJS(setInView)(false)
  //   scale.value = newScale
  //   const scaleHeight = (docInfo.height - (docInfo.height * newScale)) / 2
  //   const subFromHeight = scaleHeight / newScale
  //   const scaleWidth = (docInfo.width - (docInfo.width * newScale)) / 2 
  //   const subFromWidth = scaleWidth / newScale

  //   let canvasX = zoomStart.value.x
  //   if (zoomStart.value.x < 0) {
  //     canvasX += subFromWidth
  //   } else {
  //     canvasX -= subFromWidth
  //   }
  //   let canvasY = zoomStart.value.y
  //   if (zoomStart.value.y < 0) {
  //     canvasY += subFromHeight
  //   } else {
  //     canvasY -= subFromHeight
  //   }
  //   const heightDiff = ((docInfo.height * startScale.value) - (docInfo.height * newScale)) / 2
  //   const widthDiff = ((docInfo.width * startScale.value) - (docInfo.width * newScale)) / 2
  //   const newFocalX = canvasFocal.value.x + canvasX
  //   const newFocalY = canvasFocal.value.y + canvasY
  //   const xDiff = canvasFocal.value.x - newFocalX
  //   const yDiff = canvasFocal.value.y - newFocalY
  //   if (newFocalX > 0) {
  //     zoomX.value = zoomStart.value.x + (xDiff) + widthDiff
  //   } else {
  //     zoomX.value = zoomStart.value.x + (xDiff) + (widthDiff / newScale)
  //   }
  //   if (newFocalY > 0) {
  //     zoomY.value = zoomStart.value.y + (yDiff) + heightDiff
  //   } else {
  //     zoomY.value = zoomStart.value.y + (yDiff) + (heightDiff / newScale)
  //   }
  //   // zoomX.value = zoomStart.value.x + (xDiff) + (widthDiff / newScale)
  //   // zoomY.value = zoomStart.value.y + (yDiff) + (heightDiff / newScale)
  //   console.log("DIFF", xDiff, yDiff) 

  // })
  // .onEnd(() => {
  //   panStart.value = { x: zoomX.value, y: zoomY.value }
  //   zooming.value = false
  //   // if (scale.value < (initialScale * .75)) {
  //   //   scale.value = withTiming(0, {}, () => {runOnJS(setShowCanvasContent)(false)})
  //   //   // canvasOpacity.value = 0
  //   // }
  // })

  const zoom = Gesture.Pinch()
    .onStart((event) => {
      zooming.value = true
      const middleX = areaSize.width / 2
      const middleY = areaSize.height / 2
      startScale.value = scale.value;
      zoomDifference.value = { x: middleX - event.focalX, y: middleY - event.focalY }
      zoomStart.value = { x: zoomX.value, y: zoomY.value }
    })
    .onUpdate((event) => {
      if (event.numberOfPointers !== 2) return
      const newScale = startScale.value * event.scale
      if (newScale < (initialScale * .75)) {
        runOnJS(setShowPageControl)(true)
      } else {
        runOnJS(setShowPageControl)(false)
      }
      if (newScale < (initialScale)) runOnJS(setInView)(true)
      if (newScale >= (initialScale)) runOnJS(setInView)(false)
      scale.value = startScale.value * event.scale


      // Simple position adjustment based on focal point, with correct direction
      const focusX = event.focalX 
      const focusY = event.focalY 


      console.log("FOCUS POINT", focusX, focusY)
      // zoomX.value = zoomStart.value.x + (focusX / scale.value)
      // zoomY.value = zoomStart.value.y + (focusY / scale.value)
    })
    .onEnd(() => {
      panStart.value = { x: zoomX.value, y: zoomY.value }
      zooming.value = false
      if (scale.value < (initialScale * .75)) {
        scale.value = withTiming(0, {}, () => {runOnJS(setShowCanvasContent)(false)})
        // canvasOpacity.value = 0
      }
    })

  const cellSelectGesture = Gesture.Pan()
    .minDistance(1)
    .onStart(() => { })
    .onUpdate((event) => {
      const { x, y, translationX, translationY } = event
      if (!editingTable) return
      adjustCellSelection(x, y, cellSelectLeft.value + selected.x, cellSelectTop.value + selected.y)
      updateCellSize(translationX, translationY)
    })
    .onEnd(() => {
      if (selectingCells) {
        cellStartHeight.value = cellSelectHeight.value
        cellStartWidth.value = cellSelectWidth.value
        if (selectedCell.rowStart !== cellSelect.value.topRow || selectedCell.rowEnd !== cellSelect.value.bottomRow || selectedCell.columnStart !== cellSelect.value.leftColumn || selectedCell.columnEnd !== cellSelect.value.rightColumn) {
          runOnJS(setMultipleCellsSelected)(true)
        } else {
          runOnJS(setMultipleCellsSelected)(false)
        }
        runOnJS(setSelectedCells)(cellSelect.value)
        runOnJS(setSelectingCells)(false)
      }
      endCellResize()
    })



  const drag = Gesture.Pan()
    .minDistance(1)
    .onStart(() => {
      startPan()
    })
    .onUpdate((event) => {
      const { translationX, translationY } = event
      if (zooming.value) return
      updatePan(translationX, translationY)
      updateMove(translationX, translationY)
      updateSize(translationX, translationY)
    })
    .onEnd(() => {
      endPagePan()
      if (!selected) return
      endMove()
      endResize()
    })

  const gestures = Gesture.Simultaneous(drag, zoom)





  // useEffects
  useEffect(() => {
    if (replaceText) {
      addAction(`replace`, replacedText)
      setReplaceText(false)
      setReplacedText(null)
    }
  }, [replaceText])

  useEffect(() => {
    if (clearElements) {
      addAction(`clear`, clearedElements)
      setClearElements(false)
      dispatch(replaceClearedElements(null))
    }
  }, [clearElements])

  useEffect(() => {
    let newUsed = []
    for (const element of elements.filter(doc => !doc.cellID)) {
      if (selected && element.elementID === selected.elementID) continue
      const range = { id: element.elementID, xMin: element.x, xMax: element.x + element.width, yMin: element.y, yMax: element.y + element.height }
      newUsed = [...newUsed, range]
    }
    setUsed(newUsed)
  }, [docInfo.height, docInfo.width])

  useEffect(() => {
    if (!showPreviewMode) {
      dispatch(replacePreviewElements([]))
    }
  }, [JSON.stringify(showPreviewMode)])

  useEffect(() => {
    if (elements.length === 0) {
      handleUnselectElement()
      setUsed([])
    } else {
      const newEmptyTables = { }
      for (const element of elements) {
        if (element.elementType === "table") {
          const tableEls = elements.filter(doc => doc.tableID === element.elementID)
          if (tableEls.length === 0) newEmptyTables[element.elementID] = element
        }
      }
    }
  }, [JSON.stringify(elements)])

  useEffect(() => {
    if (docInfo.height !== canvasHeight || docInfo.width !== canvasWidth) {
      const newScale = docInfo.width > docInfo.height ? getResponsiveWidth(358) / docInfo.width : getResponsiveHeight(403) / docInfo.height
      scale.value = newScale
      zoomY.value = -(getResponsiveHeight(436) * newScale)
      setCanvasHeight(docInfo.height)
      setCanvasWidth(docInfo.width)
    }
  }, [JSON.stringify(docInfo)])




  useEffect(() => {
    if (!showPageControl) {
      fillPageControl()
    }
  }, [showPageControl, screenshotRefs.current.length, elements]);




  // FUNCTIONS
  const orderElements = () => {
    let newElements = elements.some(e => {
      return !e.index && e.index !== 0
    }) 
    ? [...elements].sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)).filter(doc => !doc.cellID)
    : [...elements].sort((a, b) => a.index - b.index).filter(doc => !doc.cellID)
    const inTable = {}
    let cells = []
    for (const element of newElements.filter(doc => doc.elementType === "table")) {
      const tableEls = elements.filter(doc => doc.tableID === element.elementID).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))
      if (tableEls.length === 0) {
        setEmptyTables({ ...emptyTables, [element.elementID]: element })
      }
      inTable[element.elementID] = tableEls
      cells = [...cells, ...element.cells]
    }
    let res = []
    for (const element of newElements) {
      if (element.elementType === "table") {
        res = [...res, ...inTable[element.elementID]]
      } else {
        res.push(element)
      }
    }
    for (const i in res) {
      const element = res[i]
      element.index = parseInt(i)
    }
    for (const id of Object.keys(inTable)) {
      res.push(elements.find(doc => doc.elementID === id))
    }
    return res.filter(doc => !doc.cellID || cells.some(cell => cell.id === doc.cellID));
  }










  // HANDLERS

  const handleGetStationThumbnails = async () => {
    const data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/thumbnails`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: docInfo.projectID,
      }),
    });

    const thumbnails = await data.json();
    setStationThumbnails(thumbnails);
  }

  const handleGetStationImages = async (stationID) => {
    const data = await fetch(`${Config.ECOSNAP_SERVER}/api/image/get-station`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        stationID: stationID,
      }),
    });

    const images = await data.json();
    setStationImages(images);
  }

  const handleClearAll = () => {
    addAction(`clear`, elements)
    replaceElements(replaceElements([]))
    setUsed([])
  }

  const handleComponentSearch = (name) => {
    if (name.length === 0) {
      setComponentSearch('')
      setFilteredComponents([])
      return
    }
    const result = fuseComponents.search(name)
    const filtered = [];
    for (const i of result) {
      filtered.push(i.item)
    }
    setFilteredComponents(filtered)
    setComponentSearch(name)
  }

  const handleEditNonNativeFontAttribute = (key, value, font, elementID, fontKey = "font", replace = false, newElement = {}) => {
    const prevValue = {...elements.find(doc => doc.elementID === elementID)}
    addAction(`edit`, prevValue)
    prevValue[fontKey] = font
    prevValue[key] = value
    if (prevValue.pageGroupID || newElement.pageGroupID) {
      const newElements  = [...elements].map(doc => {
        if (replace) {
          if (doc.pageGroupID === newElement.pageGroupID) {
            return {
              ...newElement,
              elementID: doc.elementID,
              page: doc.page,
            }
          } else {
            return doc
          }
        } else {
          if (doc.pageGroupID === prevValue.pageGroupID) {
            return {
              ...prevValue,
              elementID: doc.elementID,
              page: doc.page,
            }
          } else {
            return doc
          }
        }
      })
      dispatch(replaceElements(newElements))
    } else {
      dispatch(editElement(replace ? newElement : prevValue))
    }
    if (selected && selected.elementID === elementID) setSelected(replace ? newElement : prevValue)
  }

  const handleEditElement = (key, value, elementID, replace = false, newElement = {}) => {
    const prevValue = {...elements.find(doc => doc.elementID === elementID)}
    addAction(`edit`, prevValue)
    prevValue[key] = value
    if (prevValue.pageGroupID || newElement.pageGroupID) {
      const newElements  = [...elements].map(doc => {
        if (replace) {
          if (doc.pageGroupID === newElement.pageGroupID) {
            return {
              ...newElement,
              elementID: doc.elementID,
              page: doc.page,
            }
          } else {
            return doc
          }
        } else {
          if (doc.pageGroupID === prevValue.pageGroupID) {
            return {
              ...prevValue,
              elementID: doc.elementID,
              page: doc.page,
            }
          } else {
            return doc
          }
        }
      })
      dispatch(replaceElements(newElements))
    } else {
      dispatch(editElement(replace ? newElement : prevValue))
    }
    dispatch(editElement(replace ? newElement : prevValue))
    if (selected && selected.elementID === elementID) setSelected(replace ? newElement : prevValue)
  }

  const handleEditElementText = (key, value, elementID) => {
    const prevValue = elements.find(doc => doc.elementID === elementID)
    addAction(`typing`, prevValue)
    let newHighlighted = prevValue.elementType === "text" ? prevValue.highlighted
      .filter((i) => i.start < value.length)
      .map((highlight) => {
      if (highlight.end > value.length) {
        return { ...highlight, end: value.length }
      }
      return highlight
    }) : []

    const newElement = {...prevValue, [key]: value}
    if (newElement.elementType === "text") newElement.highlighted = newHighlighted

    if (newElement.pageGroupID) {
      const newElements  = [...elements].map(doc => {
        if (doc.pageGroupID === newElement.pageGroupID) {
          return {
            ...newElement,
            elementID: doc.elementID,
            page: doc.page,
          }
        } else {
          return doc
        }
      })
      dispatch(replaceElements(newElements))
    } else {
      dispatch(editElement(newElement))
    }
    if (selected && selected.elementID === elementID) setSelected(newElement)
  }

  const handleAddCheckboxOption = (elementID = selected.elementID) => {
    const selectedElement = {...elements.find(doc => doc.elementID === elementID)}
    addAction(`edit`, selectedElement)

    const newCount = Object.keys(selectedElement).filter(key => key.startsWith('check_') && key.endsWith('_label')).length;
    
    selectedElement[`check_${newCount}_label`] = ``
    selectedElement[`check_${newCount}_value`] = false
    selectedElement[`check_${newCount}_bold`] = false
    selectedElement[`check_${newCount}_italic`] = false
    selectedElement[`check_${newCount}_underline`] = false
    selectedElement[`check_${newCount}_font`] = "Arial"
    selectedElement[`check_${newCount}_size`] = 14
    selectedElement.height = (36 * newCount) + 36
    dispatch(editElement(selectedElement))
    resizeHeight.value = (36 * newCount) + 36
    if (selected && selected.elementID === elementID) setSelected(selectedElement)
  };

  const handleRemoveCheckboxOption = (idx, elementID = selected.elementID) => {
    const selectedElement = elements.find(doc => doc.elementID === elementID)
    const newCount = Object.keys(selectedElement).filter(key => key.startsWith('check_') && key.endsWith('_label')).length;

    const newElement = {
      ...elements.find(doc => doc.elementID === elementID)
    }
    addAction(`edit`, newElement)
    delete newElement[`check_${idx}_label`]
    delete newElement[`check_${idx}_value`]
    delete newElement[`check_${idx}_bold`]
    delete newElement[`check_${idx}_italic`]
    delete newElement[`check_${idx}_underline`]
    delete newElement[`check_${idx}_font`]
    delete newElement[`check_${idx}_size`]

    Object.keys(newElement).filter(key => key.startsWith('check') && key.endsWith('label')).forEach((key, index) => {
      const keyVal = key.split('_')[1]
      const tempLabel = newElement[key]
      const tempValue = newElement[`check_${keyVal}_value`]
      const tempBold = newElement[`check_${keyVal}_bold`]
      const tempItalic = newElement[`check_${keyVal}_italic`]
      const tempUnderline = newElement[`check_${keyVal}_underline`]
      const tempFont = newElement[`check_${keyVal}_font`]
      const tempSize = newElement[`check_${keyVal}_size`]

      delete newElement[`check_${keyVal}_label`]
      delete newElement[`check_${keyVal}_value`]
      delete newElement[`check_${keyVal}_bold`]
      delete newElement[`check_${keyVal}_italic`]
      delete newElement[`check_${keyVal}_underline`]
      delete newElement[`check_${keyVal}_font`]
      delete newElement[`check_${keyVal}_size`]
      newElement[`check_${index}_label`] = tempLabel
      newElement[`check_${index}_value`] = tempValue
      newElement[`check_${index}_bold`] = tempBold
      newElement[`check_${index}_italic`] = tempItalic
      newElement[`check_${index}_underline`] = tempUnderline
      newElement[`check_${index}_font`] = tempFont
      newElement[`check_${index}_size`] = tempSize
    })
    selectedElement.height = (36 * newCount) - 36
    dispatch(editElement(newElement))
    resizeHeight.value = (36 * newCount) - 36
    if (selected && selected.elementID === elementID) setSelected(newElement)
  };

  const handleAddRadioOption = (elementID = selected.elementID) => {
    const selectedElement = {...elements.find(doc => doc.elementID === elementID)}
    addAction(`edit`, selectedElement)
    const newCount = Object.keys(selectedElement).filter(key => key.startsWith('radio_') && key.endsWith('_label')).length;

    selectedElement[`radio_${newCount}_label`] = ``
    selectedElement[`radio_${newCount}_value`] = false
    selectedElement[`radio_${newCount}_bold`] = false
    selectedElement[`radio_${newCount}_italic`] = false
    selectedElement[`radio_${newCount}_underline`] = false
    selectedElement[`radio_${newCount}_font`] = "Arial"
    selectedElement[`radio_${newCount}_size`] = 14
    selectedElement.height = (36 * newCount) + 36
    dispatch(editElement(selectedElement))
    resizeHeight.value = (36 * newCount) + 36
    if (selected && selected.elementID === elementID) setSelected(selectedElement)
  };

  const handleRemoveRadioOption = (idx, elementID = selected.elementID) => {
    const selectedElement = elements.find(doc => doc.elementID === elementID)
    const newCount = Object.keys(selectedElement).filter(key => key.startsWith('radio_') && key.endsWith('_label')).length;

    const newElement = {
      ...elements.find(doc => doc.elementID === elementID)
    }
    addAction(`edit`, newElement)
    delete newElement[`radio_${idx}_label`]
    delete newElement[`radio_${idx}_value`]
    delete newElement[`radio_${idx}_bold`]
    delete newElement[`radio_${idx}_italic`]
    delete newElement[`radio_${idx}_underline`]
    delete newElement[`radio_${idx}_font`]
    delete newElement[`radio_${idx}_size`]

    Object.keys(newElement).filter(key => key.startsWith('radio') && key.endsWith('label')).forEach((key, index) => {
      const keyVal = key.split('_')[1]
      const tempLabel = newElement[key]
      const tempValue = newElement[`radio_${keyVal}_value`]
      const tempBold = newElement[`radio_${keyVal}_bold`]
      const tempItalic = newElement[`radio_${keyVal}_italic`]
      const tempUnderline = newElement[`radio_${keyVal}_underline`]
      const tempFont = newElement[`radio_${keyVal}_font`]
      const tempSize = newElement[`radio_${keyVal}_size`]

      delete newElement[key]
      delete newElement[`radio_${keyVal}_value`]
      delete newElement[`radio_${keyVal}_bold`]
      delete newElement[`radio_${keyVal}_italic`]
      delete newElement[`radio_${keyVal}_underline`]
      delete newElement[`radio_${keyVal}_font`]
      delete newElement[`radio_${keyVal}_size`]

      newElement[`radio_${index}_label`] = tempLabel
      newElement[`radio_${index}_value`] = tempValue
      newElement[`radio_${index}_bold`] = tempBold
      newElement[`radio_${index}_italic`] = tempItalic
      newElement[`radio_${index}_underline`] = tempUnderline
      newElement[`radio_${index}_font`] = tempFont
      newElement[`radio_${index}_size`] = tempSize
    })
    selectedElement.height = (36 * newCount) - 36
    dispatch(editElement(newElement))
    resizeHeight.value = (36 * newCount) - 36
    if (selected && selected.elementID === elementID) setSelected(newElement)
  };

  const handleSelectImage = async (elementID) => {
    const prevValue = {...elements.find(doc => doc.elementID === elementID)}
    addAction(`edit`, prevValue)
    await ImagePicker.requestMediaLibraryPermissionsAsync()
    const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
    if (!allowed.granted) return alert('Please allow access to your photos in settings.');
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      exif: true,
      allowsMultipleSelection: false,
    });
    const larger = result.assets[0].width > result.assets[0].height ? result.assets[0].width : result.assets[0].height
    const scale = 300 / larger
    prevValue.image = result.assets[0]
    prevValue.width = result.assets[0].width * scale
    prevValue.height = result.assets[0].height * scale
    if (prevValue.pageGroupID) {
      const newElements  = [...elements].map(doc => {
        if (doc.pageGroupID === prevValue.pageGroupID) {
          return {
            ...prevValue,
            elementID: doc.elementID,
            page: doc.page,
          }
        } else {
          return doc
        }
      })
      dispatch(replaceElements(newElements))
    } else {
      dispatch(editElement(prevValue))
    }
    resizeHeight.value = result.assets[0].height * scale
    resizeWidth.value = result.assets[0].width * scale
    setSelected(prevValue)
  }

  const handleOpenPreview = () => {
    const newElements = orderElements()
    dispatch(replacePreviewElements(newElements.filter(element => element.elementType !== "table")))
    setShowPreviewMode(true)
  }


  const handleAddPageElement = (elementType, pageLocation) => {
    const element = pageElementTypes[elementType]
    element.locked = false
    const groupID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const middleX = (docInfo.width / 2) - (element.width / 2)
    const middleY = pageLocation === "header" ? 0 : docInfo.height - docInfo.marginBottom
    element.pageLocation = pageLocation
    element.x = middleX
    element.y = middleY
    const newElements = Array(docInfo.pages).fill(0).map((_, i) => {
      return { 
        ...element, 
        page: i,
        elementID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
        pageGroupID: groupID
      }
    })
    console.log(newElements)
    addAction(`add`, newElements)
    dispatch(replaceElements([...elements, ...newElements]))
    const range = { id: newElements[canvasPage].elementID, xMin: middleX, xMax: middleX + element.width, yMin: middleY, yMax: middleY + element.height }
    setUsed(prev => ([...prev, range]))
    setShowPageComponents(false)
  }


  const handleAddElement = (elementType, rows = 0, columns = 0) => {
    const realType = elementType === "conditional" ? "radio" : elementType
    const element = elementTypes[realType]
    element.locked = false
    element.elementID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const middleX = (docInfo.width / 2) - (element.width / 2)
    const middleY = (docInfo.height / 2) - (element.height / 2)
    element.x = middleX
    element.y = middleY
    element.page = canvasPage
    if (elementType === "conditional") {
      element.radio_0_label = "Yes"
      element.radio_1_label = "No"
      element.conditional = true
    }
    if (realType === "table" && !editingTable) {

      const cells = []
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
          element[`row_${i}_height`] = 40
          element[`column_${j}_width`] = 60
          cells.push({ 
            bTop: true,
            bRight: true,
            rowStart: i, 
            columnStart: j, 
            rowEnd: i, 
            columnEnd: j, 
            id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('') })
        }
      }
      element.height = 40 * rows
      element.width = 60 * columns
      element.rows = rows
      element.columns = columns
      element.cells = cells
    }
    if (editingTable) {
      const selectedCellInfo = tableElements.find(cell => cell.id === selectedCell.id)
      element.cellID = selectedCellInfo.id
      element.tableID = selected.elementID
      element.x = 0
      element.y = 0
      element.width = "100%"
      element.height = "100%"
    }

    addAction(`add`, element)
    dispatch(replaceElements([...elements, element]))
    const range = { id: element.elementID, xMin: middleX, xMax: middleX + element.width, yMin: middleY, yMax: middleY + element.height }
    !editingTable && setUsed(prev => ([...prev, range]))
    setShowComponentsSlideup(false)
    if (realType !== "table" && !editingTable) {
      setSelected(element)
      resizeHeight.value = element.height
      resizeWidth.value = element.width
    }
  }

  const handleLockElement = (elementID) => {
    const prevValue = {...elements.find(doc => doc.elementID === elementID)}
    addAction(`edit`, prevValue)
    const newElement = {
      ...prevValue,
      locked: !prevValue.locked
    }
    if (newElement.pageGroupID) {
      const newElements  = [...elements].map(doc => {
        if (doc.pageGroupID === newElement.pageGroupID) {
          return {
            ...newElement,
            elementID: doc.elementID,
            page: doc.page,
          }
        } else {
          return doc
        }
      })
      dispatch(replaceElements(newElements))
    } else {
      dispatch(editElement(newElement))
    }
    if (selected && selected.elementID === elementID) setSelected(newElement)
  }


  const handleDeleteElement = () => {
    addAction(`delete`, selected)
    const newElements = selected.pageGroupID ? elements.filter(doc => doc.pageGroupID !== selected.pageGroupID) : elements.filter(doc => doc.elementID !== selected.elementID)
    const newUsed = used.filter(range => range.id !== selected.elementID)
    setUsed(newUsed)
    dispatch(replaceElements(newElements))
    handleUnselectElement()
    setShowDeleteComponent(false)
  }

  const handleShowDeleteElement = async () => {
    const status = shownPages['show_canvas_delete'] === true
    await updateShowCanvasDelete(!status)
    const newShown = await getShowPages()
    dispatch(replaceShownPages(newShown))
  }

  const handleSave = async (leave = false) => {
    if (!undo.current.length) return
    try {
      handleUnselectElement()
      undo.current = []
      redo.current = []
      setTimeout(async () => {
        const newElements = orderElements()
        const uri = await captureRef(screenshotRefs.current[0], { format: 'png', quality: 1 })
        const updatedElements = await createVersion(docInfo.formID, newElements, docInfo.height, docInfo.width, uri)
        const docs = await getTemplates()
        const newImages = updatedElements.filter(doc => doc.image !== null && typeof doc.image === "object").map(doc => {
          return {
            image: doc.image.uri,
            element: doc
          }
        })

        for (const image of newImages) {
          await updateELementImage(image.element, image.image)
        }
        const {template, elements} = await getTemplate(docInfo.formID)
        const versions = await getVersions(docInfo.formID)
        //doc['lastModified'] = Date.now()/1000
        dispatch(replaceVersions(versions))
        dispatch(replaceElements(elements))
        dispatch(replaceDocInfo(template))
        dispatch(replaceForms(docs))
        undo.current = []
        redo.current = []
        if (leave) handleLeaveCanvas()
      }, 500)
      //setLastModified(`${new Date().getMonth() + 1}/${new Date().getDate()}/${new Date().getFullYear()}`)
      dispatch(replacePopupMsg({ message: `Template saved!`, success: true }));
      dispatch(triggerPopupMsgClear())
    } catch (err) {
      console.log(err)
      throw new Error(err)
    }
  }

  const handleUndo = () => {
    if (undo.current.length === 0) return
    const lastAction = undo.current.pop()
    if (lastAction.action === "clear") {
      let newUsed = []
      for (const doc of lastAction.value.filter(e => !e.cellID)) {
        const range = { id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height }
        newUsed = [...newUsed, range]
      }
      const newAction = {
        action: "clear",
        value: lastAction.value
      }
      redo.current = [...redo.current, newAction]
      dispatch(replaceElements(lastAction.value))
      setUsed(newUsed)
      return
    }
    if (lastAction.action === "replace") {
      let newElements = [...elements].map((element) => {
        const labels = Object.keys(element).filter((key) => key.includes('text') || key.includes('label'))
        for (const label of labels) {
          if (element[label].includes(lastAction.value.after)) {
            element = {
              ...element,
              [label]: element[label].replace(lastAction.value.after, lastAction.value.before)
            }
          }
        }
        return element
      })
      const newAction = {
        action: "replace",
        value: lastAction.value
      }
      redo.current = [...redo.current, newAction]
      dispatch(replaceElements(newElements))
      return
    }
    const curElement = lastAction.action !== "delete" ? elements.find(doc => doc.elementID === lastAction.value.elementID) : lastAction.value
    const newAction = {
      action: lastAction.action,
      value: curElement,
    }
    redo.current = [...redo.current, newAction]
    const newElements = lastAction.action !== "add" ? elements.map(doc => {
      if (doc.elementID === lastAction.value.elementID) {
        return lastAction.value
      }
      return doc
    }) : elements.filter(doc => doc.elementID !== lastAction.value.elementID)
    if (lastAction.action === "delete") newElements.push(lastAction.value)
    dispatch(replaceElements(newElements))
    if (selected && selected.elementID === lastAction.value.elementID && lastAction.action !== "add") {
      setSelected(lastAction.value)
      if (lastAction.value.elementType === "table") {
        tableData.value = lastAction.value
        setTableElements(lastAction.value.cells)
        cellInfo.value = lastAction.value.cells
        if (editingTable) {
          let top = 0
          let left = 0
          let height = 0
          let width = 0
          for (let i = 0; i < cellSelect.value.topRow; i++) {
            top += lastAction.value[`row_${i}_height`]
          }
          for (let i = 0; i < cellSelect.value.leftColumn; i++) {
            left += lastAction.value[`column_${i}_width`]
          }
          for (let i = cellSelect.value.topRow; i <= cellSelect.value.bottomRow; i++) {
            height += lastAction.value[`row_${i}_height`]
          }
          for (let i = cellSelect.value.leftColumn; i <= cellSelect.value.rightColumn; i++) {
            width += lastAction.value[`column_${i}_width`]
          }
          cellSelectTop.value = top
          cellSelectLeft.value = left
          cellSelectHeight.value = height
          cellSelectWidth.value = width
        }
      }
      resizeHeight.value = lastAction.value.height
      resizeWidth.value = lastAction.value.width
    }
  }

  const handleRedo = () => {
    if (redo.current.length === 0) return
    const lastAction = redo.current.pop()
    if (lastAction.action === "clear") {
      const newAction = {
        action: "clear",
        value: elements
      }
      undo.current = [...undo.current, newAction]
      dispatch(replaceElements([]))
      setUsed([])
      return
    }
    if (lastAction.action === "replace") {
      let newElements = [...elements].map((element) => {
        const labels = Object.keys(element).filter((key) => key.includes('text') || key.includes('label'))
        for (const label of labels) {
          if (element[label].includes(lastAction.value.before)) {
            element = {
              ...element,
              [label]: element[label].replace(lastAction.value.before, lastAction.value.after)
            }
          }
        }
        return element
      })
      const newAction = {
        action: "replace",
        value: lastAction.value
      }
      undo.current = [...undo.current, newAction]
      dispatch(replaceElements(newElements))
      return
    }
    const curElement = lastAction.action !== "add" ? elements.find(doc => doc.elementID === lastAction.value.elementID) : lastAction.value
    const newAction = {
      action: lastAction.action,
      value: curElement,
    }
    undo.current = [...undo.current, newAction]
    const newElements = lastAction.action !== "delete" ? elements.map(doc => {
      if (doc.elementID === lastAction.value.elementID) {
        return lastAction.value
      }
      return doc
    }) : elements.filter(doc => doc.elementID !== lastAction.value.elementID)
    if (lastAction.action === "add") newElements.push(lastAction.value)
    dispatch(replaceElements(newElements))
    if (selected && selected.elementID === lastAction.value.elementID) {
      setSelected(lastAction.value)
      if (lastAction.value.elementType === "table") {
        tableData.value = lastAction.value
        setTableElements(lastAction.value.cells)
        cellInfo.value = lastAction.value.cells
        if (editingTable) {
          let top = 0
          let left = 0
          let height = 0
          let width = 0
          for (let i = 0; i < cellSelect.value.topRow; i++) {
            top += lastAction.value[`row_${i}_height`]
          }
          for (let i = 0; i < cellSelect.value.leftColumn; i++) {
            left += lastAction.value[`column_${i}_width`]
          }
          for (let i = cellSelect.value.topRow; i <= cellSelect.value.bottomRow; i++) {
            height += lastAction.value[`row_${i}_height`]
          }
          for (let i = cellSelect.value.leftColumn; i <= cellSelect.value.rightColumn; i++) {
            width += lastAction.value[`column_${i}_width`]
          }
          cellSelectTop.value = top
          cellSelectLeft.value = left
          cellSelectHeight.value = height
          cellSelectWidth.value = width
        }
      }
      resizeHeight.value = lastAction.value.height
      resizeWidth.value = lastAction.value.width
    }
  }




  const handleSelectElement = (element) => {
    setShowTextOptions(false)
    setSelected({ elementType: element.elementType })
    if (element.elementType === "table") {
      tableData.value = element
      setTableElements(element.cells)
      cellInfo.value = element.cells
    }
    snappingXLeft.value = null
    snappingXRight.value = null
    snappingYTop.value = null
    snappingYBottom.value = null
    resizeHeight.value = element.height
    resizeWidth.value = element.width
    setTimeout(() => { setSelected(element) }, 100)
  }

  const handleSelectCell = (cell) => {
    curCell.value = cell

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
    setSelectedCells({
      topRow: cell.rowStart,
      bottomRow: cell.rowEnd,
      leftColumn: cell.columnStart,
      rightColumn: cell.columnEnd
    })
    setMultipleCellsSelected(false)
    setSelectedCell(cell)
  }

  const handleUnselectElement = () => {
    if (selected) {
      const newElement = { ...selected, height: resizeHeight.value, width: resizeWidth.value }
      dispatch(editElement(newElement))
    }
    setFocused(false)
    setEditingTable(false)
    setSelectedCells({})
    setSelectedCell(null)
    curCell.value = null
    setEditingCheckbox(false)
    setEditingRadio(false)
    setSelected(null)
    setAdjustingDimensions(null)
    setMoving(false)
    setCellAdjustment(null)
    setShowTextOptions(false)
    setShowFontOptions(false)
    invalid.value = false
    resizeHeight.value = 0
    resizeWidth.value = 0
  }

  const handleMergeCells = () => {
    addAction(`edit`, selected)
    const cells = []
    for (const cell of tableElements) {
      if (cell.rowStart > cellSelect.value.bottomRow || cell.rowEnd < cellSelect.value.topRow || cell.columnStart > cellSelect.value.rightColumn || cell.columnEnd < cellSelect.value.leftColumn) {
        cells.push(cell)
      } else {
        if (cell.id === selectedCell.id) {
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
        }
      }
    }
    const newTable = { ...selected }
    newTable.cells = cells
    dispatch(editElement(newTable))
    setTableElements(cells)
    setSelected(newTable)
    tableData.value = newTable
    cellInfo.value = cells
  }

  // const handleMergeCells = () => {
  //   const cells = []
  //   const newElements = []
  //   for (const cell of tableElements) {
  //     if (cell.rowStart > selectedCells.bottomRow || cell.rowEnd < selectedCells.topRow || cell.columnStart > selectedCells.rightColumn || cell.columnEnd < selectedCells.leftColumn) {
  //       cells.push(cell)
  //     } else {
  //       if (cell.id === selectedCell.id) {
  //         cells.push({
  //           ...cell,
  //           rowStart: selectedCells.topRow,
  //           rowEnd: selectedCells.bottomRow,
  //           columnStart: selectedCells.leftColumn,
  //           columnEnd: selectedCells.rightColumn,
  //           top: cellSelectTop.value,
  //           left: cellSelectLeft.value,
  //           height: cellSelectHeight.value,
  //           width: cellSelectWidth.value
  //         })
  //       }
  //     }
  //   }
  //   const newTable = { ...selected }
  //   newTable.cells = cells
  //   const mergedElements = []
  //   for (const element of elements) {
  //     let merged = false
  //     const newElement = { ...element }
  //     const cell = tableElements.find(cell => cell.id === element.cellID)
  //     if (element.cellID  && (cell.rowStart >= cellSelect.value.topRow && cell.rowEnd <= cellSelect.value.bottomRow && cell.columnStart >= cellSelect.value.leftColumn && cell.columnEnd <= cellSelect.value.rightColumn)) {
  //       mergedElements.push(element)
  //       merged = true
  //     }
  //     if (!merged) newElements.push(newElement)
  //   }
  //   for (const i in mergedElements) {
  //     const element = mergedElements[i]
  //     const newElement = { ...element }
  //     newElement.cellID = selectedCell.id
  //     newElement.height = `${100 / mergedElements.length}%`
  //     newElement.y = `${100 / mergedElements.length * i}%`
  //     newElements.push(newElement)
  //   }
  //   dispatch(replaceElements(newElements))
  //   dispatch(editElement(newTable))
  //   setTableElements(cells)
  //   setSelected(newTable)
  //   tableData.value = newTable
  //   cellInfo.value = cells
  // }

  const handleMoveDoc = async () => {
    if (cameFromSave) {
      handleUnselectElement()
      undo.current = []
      redo.current = []
      setTimeout(async () => {
        const newElements = orderElements()
        const uri = await captureRef(screenshotRefs.current[0], { format: 'png', quality: 1 })
        const updatedElements = await createVersion(docInfo.formID, newElements, docInfo.height, docInfo.width, uri)
        const newImages = updatedElements.filter(doc => doc.image !== null && typeof doc.image === "object").map(doc => {
          return {
            image: doc.image.uri,
            element: doc
          }
        })

        for (const image of newImages) {
          await updateELementImage(image.element, image.image)
        }
        //doc['lastModified'] = Date.now()/1000
        undo.current = []
        redo.current = []
        if (unsortedName.length) {
          await updateForm(docInfo.formID, 'formName', unsortedName)
        }
        if (selectedProject.length) {
          const project = projects.find(project => project.projectName === selectedProject)
          await moveDoc(docInfo.formID, project.projectID, selectedProject)
        }
        const {template, elements} = await getTemplate(docInfo.formID)
        const versions = await getVersions(docInfo.formID)
        dispatch(replaceVersions(versions))
        dispatch(replaceElements(elements))
        dispatch(replaceDocInfo(template))
        dispatch(replaceDocsCreateType(null))
        const docs = await getTemplates()
        dispatch(replaceForms(docs))
        setShowAssignUnsorted(false)
        dispatch(replaceDocsCreateType(null))
        dispatch(replacePopupMsg({ message: `Form Saved`, success: true }));
        dispatch(triggerPopupMsgClear())
      }, 500)
    } else {
      if (unsortedName.length) {
        await updateForm(docInfo.formID, 'formName', unsortedName)
      }
      if (selectedProject.length) {
        const project = projects.find(project => project.projectName === selectedProject)
        await moveDoc(docInfo.formID, project.projectID, selectedProject)
      }
      const {template, elements} = await getTemplate(docInfo.formID)
      const versions = await getVersions(docInfo.formID)
      dispatch(replaceVersions(versions))
      dispatch(replaceElements(elements))
      dispatch(replaceDocInfo(template))
      dispatch(replaceDocsCreateType(null))
      const docs = await getTemplates()
      dispatch(replaceForms(docs))
      dispatch(replaceProjectID(""))
      dispatch(replaceDocID("")); 
      dispatch(replaceDocUserState("")); 
      dispatch(replaceAppState(0));
    }
  }

  const handleBack = (save = false) => {
    if (docsCreateType) {
        setCameFromSave(save)
        setShowAssignUnsorted(true)
    } else {
      handleLeaveCanvas()
    }
  }

  const handleEditTable = (rows, columns) => {
    addAction(`edit`, selected)
    if (selected.rows === rows && selected.columns === columns) return
    const newTable = { ...selected }
    let newCells = [...tableElements]
    let height = selected.height
    let width = selected.width
    if (rows > selected.rows) {
      for (let i = selected.rows; i < rows; i++) {
        newTable[`row_${i}_height`] = 40
        height += 40
        for (let j = 0; j < columns; j++) {
          newCells.push({
            bTop: true,
            bRight: true,
            rowStart: i, 
            columnStart: j, 
            rowEnd: i, 
            columnEnd: j, 
            id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
          })
        }
      }
    } else {
      newCells = newCells.filter(cell => cell.rowStart < rows)
      for (let i = rows; i < selected.rows; i++) {
        height -= newTable[`row_${i}_height`]
        delete newTable[`row_${i}_height`]
        newCells = newCells.map(cell => {
          if (cell.rowEnd > i) {
            return {
              ...cell,
              rowEnd: i
            }
          }
          return cell
        })
      }
    }
    if (columns > selected.columns) {
      for (let i = selected.columns; i < columns; i++) {
        width += 40
        newTable[`column_${i}_width`] = 40
        for (let j = 0; j < rows; j++) {
          newCells.push({
            bTop: true,
            bRight: true,
            rowStart: j, 
            columnStart: i, 
            rowEnd: j, 
            columnEnd: i, 
            id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
          })
        }
      }
    } else {
      newCells = newCells.filter(cell => cell.columnStart < columns)
      for (let i = columns; i < selected.columns; i++) {
        width -= newTable[`column_${i}_width`]
        delete newTable[`column_${i}_width`]
        newCells = newCells.map(cell => {
          if (cell.columnEnd > i) {
            return {
              ...cell,
              columnEnd: i
            }
          }
          return cell
        })
      }
    }
    newTable.rows = rows
    newTable.columns = columns
    newTable.height = height
    newTable.width = width
    newTable.cells = newCells
    resizeHeight.value = height
    resizeWidth.value = width
    dispatch(editElement(newTable))
    setSelected(newTable)
    tableData.value = newTable
    setTableElements(newCells)
    cellInfo.value = newCells
  }

  const handleClosePageControl = () => {
    scale.value = initialScale
    zoomX.value = 0;
    zoomY.value = -(getResponsiveHeight(436) * initialScale)
    canvasOpacity.value = 1
    setShowPageControl(false)
    setShowCanvasContent(true)
  }

  const handleAddPage = async () => {
    const newInfo = {...docInfo}
    let pageComponents = {}
    const newElements = [...elements]
    for (const element of newElements) {
      if (element.pageGroupID) {
        pageComponents[element.pageGroupID] = element
      }
    }
    for (const key in pageComponents) {
      const element = pageComponents[key]
      const newElement = {
        ...element,
        page: newInfo.pages,
        elementID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
      }
      newElements.push(newElement)
    }
    newInfo.pages += 1
    const uri = await captureRef(screenshotRefs.current[docInfo.pages], { format: 'png', quality: 1 })
    dispatch(replaceElements(newElements))
    dispatch(replaceDocInfo(newInfo))
    setPagePreviews([...pagePreviews, uri])
  }

  const handleDuplicatePage = async () => {
    const newInfo = {...docInfo}
    newInfo.pages += 1
    const newElements = [...elements]
    for (const element of elements.filter(doc => doc.page === selectedPage)) {
      newElements.push({
        ...element,
        page: docInfo.pages,
        elementID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
      })
    }
    const image = pagePreviews[selectedPage]
    setPagePreviews([...pagePreviews, image])
    dispatch(replaceDocInfo(newInfo))
    dispatch(replaceElements(newElements))
  }

  const handleDeletePage = async () => {
    const newInfo = {...docInfo}
    newInfo.pages -= 1
    const newElements = elements.filter(doc => doc.page !== selectedPage).map(doc => {
      if (doc.page > selectedPage) {
        return {
          ...doc,
          page: doc.page - 1
        }
      }
      return doc
    })
    dispatch(replaceDocInfo(newInfo))
    dispatch(replaceElements(newElements))
    setPagePreviews(pagePreviews.filter((uri, i) => i !== selectedPage))
  }

  const handleLeaveCanvas = () => {
    dispatch(replaceDocInfo({}))
    dispatch(replaceElements([]))
    dispatch(replaceVersions([]))
    setShowLeaveDoc(false)
    setShowDocs(true)
    setShowTemplatePage(true)
    setShowCanvas(false)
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
    docDateOrder, setDocDateOrder,
    pageTab, setPageTab,
    invalid,
    moving, setMoving,
    selected, setSelected,
    showTextOptions, setShowTextOptions,
    adjustingDimensions, setAdjustingDimensions,
    areaSize, setAreaSize,
    selectedText, setSelectedText,
    newPreview, setNewPreview,
    cellAdjustment, setCellAdjustment,
    selectedCell, setSelectedCell,
    editingTable, setEditingTable,
    tableElements, setTableElements,
    showDeleteComponent, setShowDeleteComponent,
    selectingCells, setSelectingCells,
    focused, setFocused,
    editingCheckbox, setEditingCheckbox,
    setMoving,
    editingRadio, setEditingRadio,
    showEditTable, setShowEditTable,
    showLeaveDoc, setShowLeaveDoc,
    componentSearch, setComponentSearch,
    filteredComponents, setFilteredComponents,
    showFontOptions, setShowFontOptions,
    canvasPage, setCanvasPage,
    showPageControl, setShowPageControl,
    pagePreviews, setPagePreviews,
    selectedPage, setSelectedPage,
    tabletNavOpened, setTabletNavOpened,
    multipleCellsSelected, setMultipleCellsSelected,
    pageNumber, setPageNumber,
    selectedCells, setSelectedCells,
    showSetTable, setShowSetTable,
    showAssignUnsorted, setShowAssignUnsorted,
    showUnsortedWarning, setShowUnsortedWarning,
    showProjectPicker, setShowProjectPicker,
    selectedProject, setSelectedProject,
    unsortedName, setUnsortedName,
    cameFromSave, setCameFromSave,
    allProjectNames, setAllProjectNames,
    emptyTables, setEmptyTables,
    showCanvasContent, setShowCanvasContent,
    showPageComponents, setShowPageComponents,




    tableOptions,



    screenshotRef,
    screenshotRefs,
    undo,
    redo,



    elementTypes,
    nativeFonts,
    nonNativeFonts,
    pageElementTypes,





    dragX,
    dragY,
    cellInfo,
    curCell,
    tableData,
    resizeHeight,
    resizeWidth,
    screenshotRef,
    cellSelect,
    cellSelectTop,
    cellSelectLeft,
    cellSelectHeight,
    cellSelectWidth,
    cellStartHeight,
    cellStartWidth,
    canvasOpacity,
    pagesY,
    lastPageY,
    initialScale,




    dragStyles,
    zoomStyles,
    cellStyles,
    cellWidthAdjuster,
    cellHeightAdjuster,
    verticalMarginStyles,
    horizontalMarginStyles,
    xSnapLeftStyles,
    xSnapRightStyles,
    ySnapTopStyles,
    ySnapBottomStyles,
    pageStyle,
    nonActiveZoomStyles,



    cellSelect,
    drag,
    zoom,
    gestures,
    cellSelectGesture,




    addAction,
    handleGetStationImages,
    handleGetStationThumbnails,
    handleAddElement,
    // handleDropElement,
    handleAddPageElement,
    handleBack,
    handleSave,
    handleUndo,
    handleRedo,
    handleEditElement,
    handleEditElementText,
    handleSelectElement,
    handleOpenPreview,
    handleSelectCell,
    handleMergeCells,
    handleLeaveCanvas,
    handleDeleteElement,
    handleShowDeleteElement,
    handleSelectImage,
    handleUnselectElement,
    handleAddCheckboxOption,
    handleRemoveCheckboxOption,
    handleRemoveRadioOption,
    handleAddRadioOption,
    handleEditTable,
    handleComponentSearch,
    handleEditNonNativeFontAttribute,
    handleClearAll,
    handleAddPage,
    handleDuplicatePage,
    handleDeletePage,
    handleClosePageControl,
    handleMoveDoc,
    handleLockElement,




    styles,
  }
}

export default useCanvasHelpers;