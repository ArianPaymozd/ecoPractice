import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import Fuse from 'fuse.js';
import { useUniversalState } from "../../../../Context";
import { useGlobalState } from "../../../Context";
import { Gesture } from "react-native-gesture-handler";

const useDrawHelpers = (useConsumeHelpers) => {

  // CONTEXT VALUES
  const {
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
  const [curPath, setCurPath] = useState({
    path: []
  })

  
  
  // REFS
  
  
  
  
  // CONSTANTS


  
  
  
  
  
  // ANIMATIONs
  const draw = Gesture.Pan()
  .minDistance(1)
  .onStart((event) => {
    const {x, y, translationX, translationY} = event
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
      path: [newPoint]
    }
    setCurPath(newPath)
  })
  .onUpdate((event) => {
    const {x, y} = event
    const newPath = [...curPath.path];
 
    //get current user touches position
    // create new point
    const newPoint = `${newPath.length === 0 ? 'M' : ''}${x.toFixed(
      0,
    )},${y.toFixed(0)} `;
 
    // add the point to older points
    newPath.push(newPoint);
    setCurPath(prev => ({...prev, path: newPath}));
  })
  .onEnd(() => {
    const path = {
      ...curPath,
      path: curPath.path.join('')
    }
    let newPaths = [...paths]
    const newActionState = actionState + 1
    newPaths = newPaths.length > 0 ? newPaths.splice(actionState, 0, path) : [...paths, path]
    setActionState(newActionState)
    setPaths(newPaths);
    setCurPath({path: []});
  })
  .runOnJS(true);
  
  
  
  
  
  // useEffects
  useEffect(() => {
    console.log(paths.length)
  }, [JSON.stringify(paths)]);
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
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

  const handleUndo = () => {
    if (paths.length > 0 && actionState > 0) {
      setActionState(prev => (prev - 1))
    }
  }
  
  
  
      return {
        paths, setPaths,
        curPath, setCurPath,
        drawColor, setDrawColor,
        drawWidth, setDrawWidth,
        actionState, setActionState,



        draw,



        handleFinishDrawing,
        handleUndo,
      }
  }
  
  export default useDrawHelpers;