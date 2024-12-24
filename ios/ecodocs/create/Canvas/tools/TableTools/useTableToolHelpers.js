import { useEffect, useState } from "react"
import { useUniversalState } from "../../../../../Context"
import { useGlobalState } from "../../../../Context"
import { useDispatch } from "react-redux"
import { editElement } from "../../../../slices/docsDataSlice"
import { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"

const useTableToolHelpers = (useCanvasHelpers) => {

  // CONTEXT VALUES
  const {
    useKeyboard
  } = useUniversalState()

  const {
    elements
  } = useGlobalState()

  const {
    selected, setSelected,
    selectedCell, setSelectedCell,
    tableElements, setTableElements,


    cellInfo,
    tableData,
    resizeHeight,
    resizeWidth,
    cellSelect,
    cellSelectTop,
    cellSelectLeft,
    cellSelectHeight,
    cellSelectWidth,
    cellStartHeight,
    cellStartWidth,
  } = useCanvasHelpers 
  
  const dispatch = useDispatch()
  
  
  
  // STATE VALUES
  const [columnCount, setColumnCount] = useState(Object.keys(selected).filter((key => key.startsWith("column_"))).length)
  const [rowCount, setRowCount] = useState(Object.keys(selected).filter((key => key.startsWith("row_"))).length)
  const [showCheckTools, setShowCheckTools] = useState(false)
  const [showRadioTools, setShowRadioTools] = useState(false)
  const [showAlignmentTools, setShowAlignmentTools] = useState(false)
  const [selectedElement, setSelectedElement] = useState(null)


  
  
  
  
  // REFS
  const keyboardHeight = useKeyboard()
  
  
  
  
  // CONSTANTS
  
  
  
  
  // ANIMATIONs
  const height = useSharedValue(0)
  const heightStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(-height.value) }]
  }))
  
  
  
  
  
  // useEffects
  useEffect(() => {
    if (!selectedCell) return
    const foundElement = elements.find(element => element.cellID === selectedCell.id)
    if (foundElement) {
      setSelectedElement(foundElement)
    } else {
      setSelectedElement(null)
    }
  }, [JSON.stringify(selectedCell), JSON.stringify(elements)])

  useEffect(() => {
    height.value = keyboardHeight
  }, [keyboardHeight])
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleAlignment = (alignment) => {
    if (!selectedCell) return
    let left = "0%"
    switch (alignment) {
      case "center":
        left = "25%"
        break
      case "right":
        left = "50%"
        break
    }
    const element = {...selectedElement}
    element.x = left
    element.width = "50%"
    
    dispatch(editElement(element))
  }

  const handleAddSingle = (direction) => {
    if (direction === "left" || direction === "right") {
      const columnWidth = 10
      const columnToAdd = direction === "left" ? selectedCell.columnStart : selectedCell.columnEnd + 1
      const newTable = {
        ...selected,
        [`column_${columnToAdd}_width`]: columnWidth,
        columns: selected.columns + 1,
        width: selected.width + columnWidth,
      }
      Object.keys(selected).filter(key => key.startsWith("column_")).forEach(key => {
        const count = parseInt(key.split("_")[1])
        if (count >= columnToAdd) {
          newTable[`column_${count + 1}_width`] = selected[key]
        }
      })
      let newCells = [...tableElements]
      .map(cell => {
        const res = { ...cell }
        let moved = false
        if (res.columnStart >= columnToAdd) {
          res.columnStart = res.columnStart + 1
          res.left = res.left + columnWidth
          moved = true
        }
        if (res.columnEnd >= columnToAdd) {
          res.columnEnd = res.columnEnd + 1
          if (!moved) res.width  = res.width + columnWidth
        }
        return res
      })
      const newCellLeft = Object.keys(newTable).filter(key => key.startsWith("column_")).reduce((acc, key) => {
        const count = parseInt(key.split("_")[1])
        if (count < columnToAdd) {
          return acc + newTable[key]
        }
        return acc
      })
      for (let i = 0; i < newTable.rows; i++) {
        newCells = [...newCells, {
          rowStart: i,
          rowEnd: i,
          columnStart: columnToAdd,
          columnEnd: columnToAdd,
          width: columnWidth,
          height: newTable[`row_${i}_height`],
          top: Object.keys(newTable).filter(key => key.startsWith("row_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < i) {
              return acc + newTable[key]
            }
            return acc
          }),
          left: newCellLeft,
          id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
        }]
      }
      dispatch(editElement(newTable))
      setSelected(newTable)
      tableData.value = newTable
      resizeWidth.value += columnWidth
      setTableElements(newCells)
      cellInfo.value = newCells
      cellSelect.value.leftColumn += 1
      cellSelect.value.rightColumn += 1
      cellSelectLeft.value += columnWidth
    }
  }

  const handleRemoveBorder = (direction) => {
    const newTable = { ...selected }
    if (direction === "top") {
      const hiddenTop = []
      for (let i = selectedCell.columnStart; i <= selectedCell.columnEnd; i++) {
        hiddenTop.push([selectedCell.rowStart, i])
      }
      newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenTop]
    }
    if (direction === "bottom") {
      const hiddenBottom = []
      for (let i = selectedCell.columnStart; i <= selectedCell.columnEnd; i++) {
        hiddenBottom.push([selectedCell.rowEnd + 1, i])
      }
      newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenBottom]
    }
    if (direction === "left") {
      const hiddenLeft = []
      for (let i = selectedCell.rowStart; i <= selectedCell.rowEnd; i++) {
        hiddenLeft.push([i, selectedCell.columnStart])
      }
      newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenLeft]
    }
    if (direction === "right") {
      const hiddenRight = []
      for (let i = selectedCell.rowStart; i <= selectedCell.rowEnd; i++) {
        hiddenRight.push([i, selectedCell.columnEnd + 1])
      }
      newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenRight]
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }
  
  
  
  return {
    columnCount, setColumnCount,
    rowCount, setRowCount,
    showCheckTools, setShowCheckTools,
    showRadioTools, setShowRadioTools,
    selectedElement, setSelectedElement,
    showAlignmentTools, setShowAlignmentTools,



    heightStyle,



    keyboardHeight,



    handleAlignment,
    handleAddSingle,
    handleRemoveBorder,
  }
}

export default useTableToolHelpers;