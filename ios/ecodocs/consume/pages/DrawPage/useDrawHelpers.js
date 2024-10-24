import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import Fuse from 'fuse.js';
import { useUniversalState } from "../../../../Context";
import { useGlobalState } from "../../../Context";
import { Gesture } from "react-native-gesture-handler";
import { useAnimatedProps, useAnimatedStyle, useSharedValue } from "react-native-reanimated";

const useDrawHelpers = (useConsumeHelpers) => {

  // CONTEXT VALUES
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()
  const {
    showLoading, setShowLoading,
    setForms,
    setDocInfo,
    setElements,
    elements,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    setUserState,
    shownPages, setShownPages,
  } = useGlobalState()
  const {
    setShowDrawPage,
    drawID,
    setDrawID,
  } = useConsumeHelpers

  
  
  
  
  // STATE VALUES
  const [used, setUsed] = useState([])
  const [paths, setPaths] = useState([])
  const [drawColor, setDrawColor] = useState("#CCCCCC")
  const [drawWidth, setDrawWidth] = useState(2)
  const [actionState, setActionState] = useState(0)
  const [selectedClipArt, setSelectedClipArt] = useState(null)
  const [curPath, setCurPath] = useState({
    path: []
  })
  const [drawState, setDrawState] = useState('draw')
  const [adjustingDimensions, setAdjustingDimensions] = useState(false)

  
  
  // REFS
  
  
  
  
  // CONSTANTS


  
  
  
  
  
  // ANIMATIONs
  const rotation = useSharedValue(0)
  const top = useSharedValue(0)
  const left = useSharedValue(0)
  const height = useSharedValue(0)
  const width = useSharedValue(0)
  const moving = useSharedValue(false)

  const clipArtStyle = useAnimatedStyle(() => ({
    transform: [
      {translateX: left.value},
      {translateY: top.value},
      {rotate: `${rotation.value}deg`},
    ],
    height: height.value,
    width: width.value,
  }))

  const clipArtProps = useAnimatedProps(() => {
    return {
      height: height.value,
      width: width.value,
    }
  })


  const draw = Gesture.Pan()
  .minDistance(1)
  .onStart((event) => {
    startDraw(event)
    startMove(event)
  })
  .onUpdate((event) => {
    updateDraw(event)
    updateMove(event)
    adjustElementHeight(event.translationX, event.translationY)
  })
  .onEnd((event) => {
    endDraw()
    endMove(event)
  })
  .runOnJS(true);
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
  const startDraw = (event) => {
    if (drawState !== "draw") return
    const {x, y, translationX, translationY} = event
    if (actionState < paths.length) {
      setPaths(prev => (prev.slice(0, actionState)))
    }
    for (const range of used) {
      if (x >= range.xMin && x <= range.xMax && y >= range.yMin && y <= range.yMax) {
      }
    }
    const newPoint = `M${x.toFixed(
      0,
    )},${y.toFixed(0)} `;
    const newPath = {
      color: drawColor,
      width: drawWidth,
      type: 'draw',
      path: [newPoint]
    }
    setCurPath(newPath)
  }

  const updateDraw = (event) => {
    if (drawState !== "draw") return
    const {x, y} = event
    const newPath = [...curPath.path];
 
    const newPoint = `${newPath.length === 0 ? 'M' : ''}${x.toFixed(
      0,
    )},${y.toFixed(0)} `;
 
    newPath.push(newPoint);
    setCurPath(prev => ({...prev, path: newPath}));
  }

  const endDraw = () => {
    if (drawState !== "draw") return
    const path = {
      ...curPath,
      path: curPath.path.join('')
    }
    let newPaths = [...paths]
    let newActionState = actionState + 1
    newActionState = newActionState > newPaths.length + 1 ? newPaths.length : newActionState
    newPaths = newActionState < newPaths.length + 1 ? newPaths.splice(newActionState, 0, path) : [...paths, path]
    setActionState(newActionState)
    setPaths(newPaths);
    setCurPath({path: []});
  }


  const startMove = (event) => {
    if (drawState === "draw") return
    const {x, y, translationX, translationY} = event
    const range = used.find(i => i.id === selectedClipArt.id)
    console.log(x, y, range)
    if (x >= range.xMin && x <= range.xMax && y >= range.yMin && y <= range.yMax) {
      console.log("TRUEEEE")
      moving.value = true
    }
  }

  const updateMove = (event) => {
    if (drawState === "draw") return
    const {translationX, translationY} = event
    if (moving.value) {
      top.value = translationY
      left.value = translationX
      console.log(translationX, translationY)
    }
  }
  const endMove = (event) => {
    const {translationX, translationY} = event
    if (drawState === "draw") return
    moving.value = false
    const newLeft = selectedClipArt.left + translationX
    const newTop = selectedClipArt.top + translationY
    const rangeIDX = used.findIndex(i => i.id == selectedClipArt.id)
    const newRange = {id: used[rangeIDX].id, xMin: newLeft, xMax: newLeft + width.value, yMin: newTop, yMax: newTop + height.value}
    const newUsed = [...used]
    newUsed.splice(rangeIDX, 1, newRange)
    const newClipArt = {...selectedClipArt, left: newLeft, top: newTop}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
    setPaths(newPaths)
    // setSelectedClipArt(prev => ({...prev, left: newLeft, top: newTop}))
    setUsed(newUsed)
  }
    

  const adjustElementHeight = (translationX, translationY) => {
    if (adjustingDimensions === null) return
    const newHeight = selectedClipArt.height - translationY
    switch (adjustingDimensions) {
      case "T":
        if (newHeight >= 0) {
          top.value = translationY
          height.value = newHeight
        }
        break;
      case "B":
        // if (newHeight >= 0) {
        //   resizeHeight.value = selected.height + translationY
        // }
        break;
      case "L":
        // if (newHeight >= 0) {
        //   dragX.value = translationX
        //   resizeWidth.value = newWidth
        // }
        break;
      case "R":
        // if (newWidth >= 0) {
        //   resizeWidth.value = selected.width + translationX
        // }

        break;



      case "TL":
        // if (newHeight >= 0) {
        //   dragY.value = translationY
        //   resizeHeight.value = newHeight
        // }
        // if (newWidth >= 0) {
        //   dragX.value = translationX
        //   resizeWidth.value = newWidth
        // }
        break;
      case "TR":
        // newWidth = selected.width + translationX
        // if (newHeight >= 0) {
        //   dragY.value = translationY
        //   resizeHeight.value = newHeight
        // }
        // if (newWidth >= 0) {
        //   resizeWidth.value = newWidth
        // }
        break;
      case "BL":
        // newHeight = selected.height + translationY
        // if (newHeight >= 0) {
        //   resizeHeight.value = newHeight
        // }
        // if (newWidth >= 0) {
        //   dragX.value = translationX
        //   resizeWidth.value = newWidth
        // }
        break;
      case "BR":
        // newWidth = selected.width + translationX
        // newHeight = selected.height + translationY
        // if (newHeight >= 0) {
        //   resizeHeight.value = newHeight
        // }
        // if (newWidth >= 0) {
        //   resizeWidth.value = newWidth
        // }
        break;
    }
  }
  
  
  
  
  // HANDLERS

  const handleFinishDrawing = () => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === drawID) {
        element.paths = paths
      }
      return element
    })
    setSurveyElements(newElements)
    setDrawID(null)
    setShowDrawPage(false)
  }

  const handleSelectClipart = (clipart) => {
    height.value = clipart.height
    width.value = clipart.width
    rotation.value = clipart.rotation
    top.value = 0
    left.value = 0
    console.log(clipart)
    setDrawState(clipart.type)
    setSelectedClipArt(clipart)
  }

  const handleUndo = () => {
    if (paths.length > 0 && actionState > 0) {
      setActionState(prev => {return (prev - 1)})
    }
  }
  const handleRedo = () => {
    if (actionState < paths.length) {
      setActionState(prev => {return (prev + 1)})
    }
  }

  const handleAddArrow = () => {
    const left = 200
    const top =  200
    const id = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const newPath = {
      color: drawColor,
      height: 50,
      width: 40,
      top: left,
      left: top,
      type: 'arrow',
      id: id
    }
    const range = {id: id, xMin: left, xMax: left + 40, yMin: top, yMax: top + 50}
    setUsed(prev => ([...prev, range]))
    setPaths(prev => ([...prev, newPath]))
    setActionState(prev => {return (prev + 1)})
  }
  
  
  
      return {
        paths, setPaths,
        curPath, setCurPath,
        drawColor, setDrawColor,
        drawWidth, setDrawWidth,
        actionState, setActionState,
        selectedClipArt, setSelectedClipArt,
        drawState, setDrawState,
        adjustingDimensions, setAdjustingDimensions,



        clipArtProps, 
        clipArtStyle,


        draw,



        handleFinishDrawing,
        handleUndo,
        handleRedo,
        handleAddArrow,
        handleSelectClipart,
      }
  }
  
  export default useDrawHelpers;