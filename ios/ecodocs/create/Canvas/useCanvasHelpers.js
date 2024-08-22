import { useEffect, useState } from "react";
import { useUniversalState } from "../../../Context";
import { StyleSheet } from "react-native"

import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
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
  const [showHomePage, setShowHomePage] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [docDateOrder, setDocDateOrder] = useState("asc")
  const [pageTab, setPageTab] = useState(null)
  const [invalid, setInvalid] = useState(false)
  const [used, setUsed] = useState([])
  const [moving, setMoving] = useState(false)
  const [selected, setSelected] = useState(null)
  
  
  
  
  // REFS
  const dragX = useSharedValue (0);
  const dragY = useSharedValue(0);
  
  
  
  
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

  const dragStyles = useAnimatedStyle(() => ({
    transform: [
      { translateX: dragX.value },
      { translateY: dragY.value },
    ],
  }));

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
      font: "Poppins-Regular",
      color: "black",
      text: ""
    }
  }
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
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
  
  
  
  
  
  // FUNCTIONS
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
    
  const drag = Gesture.Pan()
    .minDistance(1)
    .onStart((event) => {
      const {x, y, translationX, translationY} = event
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
      if (!moving) return
      if (!selected) return
      const {translationX, translationY} = event
      dragX.value = translationX
      dragY.value = translationY
      const newInvalid = isInvalid(selected.x + translationX, selected.y + translationY, selected.width, selected.height)
      if (newInvalid !== invalid) setInvalid(newInvalid)
    })
    .onEnd(() => {
      if (!moving) return
      if (!selected) return
      handleDropElement()
    })
    .runOnJS(true);
  
  
  
  // HANDLERS
    const handleSelectElement = (elementType) => {
      const element = elementTypes[elementType]
      element.elementID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
      const middleX = (canvasWidth / 2) - (element.width / 2)
      const middleY = (canvasHeight / 2) - (element.height / 2)
      element.x = middleX
      element.y = middleY
      console.log("SELEDCT")
      setElements(prev => ([...prev, element]))
      const range = {id: element.elementID, xMin: middleX, xMax: middleX + element.width, yMin: middleY, yMax: middleY + element.height}
      console.log(elements)
      setUsed(prev => ([...prev, range]))

    }

    const handleDropElement = () => {
      if (invalid) {
        dragX.value = 0
        dragY.value = 0
        setInvalid(false)
        setMoving(false)
        return
      }
      if (!selected) return
      const x = selected.x + dragX.value
      const y = selected.y + dragY.value
      dragX.value = 0
      dragY.value = 0
      const newDocInfo = elements.filter(doc => doc.elementID !== selected.elementID)
      newDocInfo.push({...selected, x, y})
      let newUsed = []
      for (const doc of newDocInfo) {
        const range = {id: doc.elementID, xMin: doc.x, xMax: doc.x + doc.width, yMin: doc.y, yMax: doc.y + doc.height}
        newUsed = [...newUsed, range]
      }
      setUsed(newUsed)
      setElements(newDocInfo)
      setSelected(null)
      setMoving(false)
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

  
    const handleSave = async () => {
      await createVersion(docInfo.formID, elements)
    }
  
  
  
    return {
      showComponentsSlideup, setShowComponentsSlideup,
      showPageSlideup, setShowPageSlideup,
      showPreviewMode, setShowPreviewMode,
      showHomePage, setShowHomePage,
      docDateOrder, setDocDateOrder,
      pageTab, setPageTab,
      invalid, setInvalid,
      moving, setMoving,
      selected, setSelected,




      dragX,
      dragY,




      canvasHeight,
      canvasWidth,
      elementSelection,
      dragStyles,



      drag,




      handleSelectElement,
      handleDropElement,
      styles,
    }
  }
  
  export default useCanvasHelpers;