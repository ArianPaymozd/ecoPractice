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
  const [drawColor, setDrawColor] = useState("#2A2A2A")
  const [drawWidth, setDrawWidth] = useState(4)
  const [actionState, setActionState] = useState(0)
  const [selectedClipArt, setSelectedClipArt] = useState(null)
  const [curPath, setCurPath] = useState({
    path: []
  })
  const [drawState, setDrawState] = useState('draw')
  const [adjustingDimensions, setAdjustingDimensions] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showWidthPicker, setShowWidthPicker] = useState(false)

  
  
  // REFS
  
  
  
  
  // CONSTANTS


  
  
  
  
  
  // ANIMATIONs
  const rotating = useSharedValue(false)
  const rotateStart = useSharedValue({x: 0, y: 0})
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
    startRotate(event)
  })
  .onUpdate((event) => {
    updateDraw(event)
    updateMove(event)
    updateSize(event)
    updateRotate(event)
  })
  .onEnd((event) => {
    endDraw()
    endMove(event)
    endSize()
    endRotate()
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
    if (drawState === "draw" || adjustingDimensions !== null) return
    const {x, y, translationX, translationY} = event
    const range = used.find(i => i.id === selectedClipArt.id)
    if (x >= range.xMin && x <= range.xMax && y >= range.yMin && y <= range.yMax) {
      // moving.value = true
    }
  }

  const updateMove = (event) => {
    if (drawState === "draw" || adjustingDimensions !== null) return
    const {translationX, translationY} = event
    if (moving.value) {
      top.value = translationY
      left.value = translationX
      console.log(translationX, translationY)
    }
  }
  const endMove = (event) => {
    const {translationX, translationY} = event
    if (drawState === "draw" || adjustingDimensions !== null || !moving.value) return
    moving.value = false
    const newLeft = selectedClipArt.left + translationX
    const newTop = selectedClipArt.top + translationY
    const newHeight = width.value * (50 / 40)
    const rangeIDX = used.findIndex(i => i.id == selectedClipArt.id)
    const newRange = {id: used[rangeIDX].id, xMin: newLeft, xMax: newLeft + width.value, yMin: newTop, yMax: newTop + newHeight}
    const newUsed = [...used]
    newUsed.splice(rangeIDX, 1, newRange)
    const newClipArt = {...selectedClipArt, left: newLeft, top: newTop}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
    setPaths(newPaths)
    top.value = 0
    left.value = 0
    setSelectedClipArt(prev => ({...prev, left: newLeft, top: newTop}))
    setUsed(newUsed)
  }

  const updateSizeTL = (event) => {
    if (adjustingDimensions !== "TL") return
    const {translationX, translationY, velocityX, velocityY} = event
    const moveBy = -(translationX + translationY) / 2
    const newWidth = selectedClipArt.width + moveBy
    if (newWidth <= 0) return
    width.value = newWidth
    top.value = - (moveBy / 2)
    left.value = - (moveBy / 2)
  }

  const updateSizeTR = (event) => {
    if (adjustingDimensions !== "TR") return
    const {translationX, translationY, velocityX, velocityY} = event
    const moveBy = (-translationX + translationY) / 2
    const newWidth = selectedClipArt.width - moveBy
    if (newWidth <= 0) return
    width.value = newWidth
    top.value = (moveBy / 2)
    left.value = (moveBy / 2)
  }


  const updateSizeBL = (event) => {
    if (adjustingDimensions !== "BL") return
    const {translationX, translationY, velocityX, velocityY} = event
    const moveBy = (translationX - translationY) / 2
    const newWidth = selectedClipArt.width - moveBy
    if (newWidth <= 0) return
    width.value = newWidth
    top.value = (moveBy / 2)
    left.value = (moveBy / 2)
  }


  const updateSizeBR = (event) => {
    if (adjustingDimensions !== "BR") return
    const {translationX, translationY, velocityX, velocityY} = event
    const moveBy = (translationX + translationY) / 2
    const newWidth = selectedClipArt.width + moveBy
    if (newWidth <= 0) return
    width.value = newWidth
    top.value = - (moveBy / 2)
    left.value = - (moveBy / 2)
  }


    

  const updateSize = (event) => {
    if (adjustingDimensions === null) return
    // const followX = Math.abs(translationX) > Math.abs(translationY)
    // const widthRatio = 40 / 50
    // const heightRatio = 50 / 40
    // const widthScale = translationY * heightRatio
    // const newWidthLeft = selectedClipArt.width - translationX
    // const newWidthRight = selectedClipArt.width + translationX
    updateSizeTL(event)
    updateSizeTR(event)
    updateSizeBL(event)
    updateSizeBR(event)
  }

  const endSize = () => {
    if (drawState === "draw" || adjustingDimensions === null) return
    const newTop = selectedClipArt.top + top.value
    const newLeft = selectedClipArt.left + left.value
    const newHeight = width.value * (50 / 40)
    const newClipArt = {...selectedClipArt, height: height.value, width: width.value, top: newTop, left: newLeft}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
    const rangeIDX = used.findIndex(i => i.id == selectedClipArt.id)
    const newRange = {id: used[rangeIDX].id, xMin: newLeft, xMax: newLeft + width.value, yMin: newTop, yMax: newTop + newHeight}
    const newUsed = [...used]
    newUsed.splice(rangeIDX, 1, newRange)
    setUsed(newUsed)
    setPaths(newPaths)
    setSelectedClipArt(prev => ({...prev, height: newHeight, width: width.value, top: newTop, left: newLeft}))
    top.value = 0
    left.value = 0
    setAdjustingDimensions(null)
  }


  const startRotate = (event) => {
    const {x, y,} = event
    rotateStart.value = {x: x, y: y}
  }


  const updateRotate = (event) => { 
    if (!rotating.value) return
    const height = selectedClipArt.width * (50 / 40)
    const startPoint = {x: selectedClipArt.left + (selectedClipArt.width / 2), y: selectedClipArt.top - getResponsiveHeight(-45)} 
    const center = {x: selectedClipArt.left + (selectedClipArt.width / 2), y: selectedClipArt.top + (height / 2)}
    const {x, y} = event
    const angle1 = Math.atan2(startPoint.y - center.y, startPoint.x - center.x);
    const angle2 = Math.atan2(y - center.y, x - center.x);
    let angle = angle2 - angle1;
    if (angle < 0) {
      angle += 2 * Math.PI;
    }
    const angleInDegrees = angle * (180 / Math.PI)
    rotation.value = angleInDegrees
  }

  const endRotate = () => {
    if (!rotating.value) return
    rotating.value = false
    const newClipArt = {...selectedClipArt, rotation: rotation.value}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
    setPaths(newPaths)
    setSelectedClipArt(prev => ({...prev, rotation: rotation.value}))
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
    width.value = clipart.width
    rotation.value = clipart.rotation
    top.value = 0
    left.value = 0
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

  const handleAddArrow = async() => {
    const weatherData = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${32.7157}&longitude=${-117.1647}&current=temperature_2m&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timeformat=unixtime&timezone=America%2FLos_Angeles`)
    const weather = await weatherData.json()
    console.log(weather.current.temperature_2m)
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
        showColorPicker, setShowColorPicker,
        showWidthPicker, setShowWidthPicker,



        moving,
        rotating,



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