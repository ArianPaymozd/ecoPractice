import { useEffect, useRef, useState } from "react";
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
  const [paths, setPaths] = useState([])
  const [drawColor, setDrawColor] = useState("#2A2A2A")
  const [drawWidth, setDrawWidth] = useState(4)
  const [actionState, setActionState] = useState(0)
  const [selectedClipArt, setSelectedClipArt] = useState(null)
  const [curPath, setCurPath] = useState({
    path: []
  })
  const [drawState, setDrawState] = useState('draw')
  const [adjustingDimensions, setAdjustingDimensions] = useState(null)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showWidthPicker, setShowWidthPicker] = useState(false)
  const [showArtPicker, setShowArtPicker] = useState(false)
  const [showShapePicker, setShowShapePicker] = useState(false)
  const [focused, setFocused] = useState(false)

  
  
  // REFS
  
  const undo = useRef([])
  const redo = useRef([])
  const lastTextEditTime = useRef(null)
  
  
  
  // CONSTANTS
  const art = {
    text: {
      width: 100,
      height: 20,
      top: 0,
      left: 0,
      type: 'text',
    },
    triangle: {
      width: 46,
      height: 40,
      top: 0,
      left: 0,
      type: 'triangle',
    },
    square: {
      width: 40,
      height: 40,
      top: 0,
      left: 0,
      type: 'square',
    },
    circle: {
      width: 40,
      height: 40,
      top: 0,
      left: 0,
      type: 'circle',
    },
    diamond: {
      width: 40,
      height: 40,
      top: 0,
      left: 0,
      type: 'diamond',
    },
    arrow: {
      width: 41,
      height: 51,
      top: 0,
      left: 0,
      type: 'arrow',
    },
    tree: {
      width: 60,
      height: 60,
      top: 0,
      left: 0,
      type: 'tree',
    },
    plant: {
      width: 60,
      height: 47,
      top: 0,
      left: 0,
      type: 'plant',
    },
    flower: {
      width: 40,
      height: 53,
      top: 0,
      left: 0,
      type: 'flower',
    },
    rock: {
      width: 72,
      height: 45,
      top: 0,
      left: 0,
      type: 'rock',
    },
    line: {
      width: 233,
      height: 1,
      top: 0,
      left: 0,
      type: 'line',
    },

  }

  
  
  
  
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
  useEffect(() => {
    const element = surveyElements.find(i => i.elementID === drawID)
    if (element && element.paths && element.paths.length > 0) {
      setPaths(element.paths)
      setActionState(element.paths.length)
    }
  }, [])
  
  
  
  
  // FUNCTIONS
  const startDraw = (event) => {
    if (drawState !== "draw") return
    const {x, y, translationX, translationY} = event
    const newPoint = `M${x.toFixed(
      0,
    )},${y.toFixed(0)} `;
    const newPath = {
      color: drawColor,
      width: drawWidth,
      type: 'draw',
      path: [newPoint],
      id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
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
    let newPaths = [...paths, path]
    setPaths(newPaths);
    setCurPath({path: []});
    addAction("add", path)
  }


  const startMove = (event) => {
    if (drawState === "draw" || adjustingDimensions !== null || !drawState) return
  }

  const updateMove = (event) => {
    if (drawState === "draw" || adjustingDimensions !== null || !drawState) return
    const {translationX, translationY} = event
    if (moving.value) {
      top.value = translationY
      left.value = translationX
    }
  }
  const endMove = (event) => {
    const {translationX, translationY} = event
    if (drawState === "draw" || adjustingDimensions !== null || !moving.value || !drawState) return
    addAction("move", selectedClipArt)
    moving.value = false
    const newLeft = selectedClipArt.left + translationX
    const newTop = selectedClipArt.top + translationY
    const newHeight = width.value * (art[selectedClipArt.type].height / art[selectedClipArt.type].width)
    const newClipArt = {...selectedClipArt, left: newLeft, top: newTop}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
    setPaths(newPaths)
    top.value = 0
    left.value = 0
    setSelectedClipArt(prev => ({...prev, left: newLeft, top: newTop}))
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
    updateSizeTL(event)
    updateSizeTR(event)
    updateSizeBL(event)
    updateSizeBR(event)
  }

  const endSize = () => {
    if (drawState === "draw" || adjustingDimensions === null) return
    addAction("resize", selectedClipArt)
    const newTop = selectedClipArt.top + top.value
    const newLeft = selectedClipArt.left + left.value
    const newHeight = width.value * (art[selectedClipArt.type].height / art[selectedClipArt.type].width)
    const newClipArt = {...selectedClipArt, height: height.value, width: width.value, top: newTop, left: newLeft}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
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
    const height = selectedClipArt.width * (art[selectedClipArt.type].height / art[selectedClipArt.type].width)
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
    addAction("rotate", selectedClipArt)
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

  const handleEditText = (text) => {
    const prevValue = paths.find(p => p.id === id)
    addAction(`typing`, prevValue)
    const newClipArt = {...selectedClipArt, text}
    const clipArtIDX = paths.findIndex(i => i.id === selectedClipArt.id)
    const newPaths = [...paths]
    newPaths.splice(clipArtIDX, 1, newClipArt)
    setPaths(newPaths)
    setSelectedClipArt(newClipArt)
  }

  const handleSelectClipart = (clipart) => {
    width.value = clipart.width
    rotation.value = clipart.rotation
    top.value = 0
    left.value = 0
    setDrawState(clipart.type)
    setSelectedClipArt(clipart)
  }

  const handleUnselect = () => {  
    setDrawState(null)
    setSelectedClipArt(null)
    rotateStart.value = {x: 0, y: 0}
    rotation.value = 0
    top.value = 0
    left.value = 0
    height.value = 0
    width.value = 0
  }


  const handleUndo = () => {
    if (undo.current.length === 0) return
    const lastAction = undo.current.pop()
    const currPath = lastAction.action !== "delete" ? paths.find(p => p.id === lastAction.value.id) : lastAction.value
    const newAction = {
      action: lastAction.action,
      value: currPath,
    }
    redo.current = [...redo.current, newAction]
    const newPaths = lastAction.action !== "add" ? paths.map(p => {
      if (p.id === lastAction.value.id) {
        return lastAction.value
      }
      return p
    }) : paths.filter(p => p.id !== lastAction.value.id)
    if (lastAction.action === "delete") paths.push(lastAction.value)
    setPaths(newPaths)
    if (selectedClipArt && selectedClipArt.id === lastAction.value.id && lastAction.action !== "add") {
      setSelectedClipArt(lastAction.value)
      height.value = lastAction.value.height
      width.value = lastAction.value.width
    }
  }

  const handleRedo = () => {
    if (redo.current.length === 0) return
    const lastAction = redo.current.pop()
    const currPath = lastAction.action !== "add" ? paths.find(p => p.id === lastAction.value.id) : lastAction.value
    const newAction = {
      action: lastAction.action,
      value: currPath,
    }
    undo.current = [...undo.current, newAction]
    const newPaths = lastAction.action !== "delete" ? paths.map(p => {
      if (p.id === lastAction.value.id) {
        return lastAction.value
      }
      return p
    }) : paths.filter(p => p.id !== lastAction.value.id)
    if (lastAction.action === "add") newPaths.push(lastAction.value)
    setPaths(newPaths)
    if (selectedClipArt && selectedClipArt.id === lastAction.value.id && lastAction.action !== "delete") {
      setSelectedClipArt(lastAction.value)
      height.value = lastAction.value.height
      width.value = lastAction.value.width
    }
  }

  const handleAddClipart = async(type) => {
    const left = 200
    const top =  200
    const id = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const newPath = art[type]
    newPath.id = id
    newPath.top = top
    newPath.left = left
    setPaths(prev => ([...prev, newPath]))
    setShowShapePicker(false)
    setShowArtPicker(false)
    handleSelectClipart(newPath)
    addAction("add", newPath)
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
        showArtPicker, setShowArtPicker,
        showShapePicker, setShowShapePicker,
        focused, setFocused,



        moving,
        rotating,



        clipArtProps, 
        clipArtStyle,


        draw,



        handleFinishDrawing,
        handleUndo,
        handleRedo,
        handleAddClipart,
        handleSelectClipart,
        handleUnselect,
        handleEditText,
      }
  }
  
  export default useDrawHelpers;