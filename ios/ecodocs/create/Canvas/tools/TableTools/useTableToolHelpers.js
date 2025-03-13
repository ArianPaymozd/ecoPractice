import { useEffect, useState } from "react"
import { useUniversalState } from "../../../../../Context"
import { useGlobalState } from "../../../../Context"
import { useDispatch } from "react-redux"
import { editElement, replaceElements } from "../../../../slices/docsDataSlice"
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
    selectedCells, setSelectedCells,


    addAction,
    cellInfo,
    curCell,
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
  const [columnCount, setColumnCount] = useState(Object.keys(selected).filter(key => {return key.startsWith("column_")}).length)
  const [rowCount, setRowCount] = useState(Object.keys(selected).filter(key => key.startsWith("row_")).length)
  const [showCheckTools, setShowCheckTools] = useState(false)
  const [showRadioTools, setShowRadioTools] = useState(false)
  const [showAlignmentTools, setShowAlignmentTools] = useState(false)
  const [selectedElement, setSelectedElement] = useState(null)
  const [activeBorders, setActiveBorders] = useState({})


  
  
  
  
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

  useEffect(() => {
    setColumnCount(Object.keys(selected).filter(key => key.startsWith("column_")).length)
    setRowCount(Object.keys(selected).filter(key => key.startsWith("row_")).length)
  }, [selected])

  useEffect(() => {
    const top = selectedCells.topRow
    const bottom = selectedCells.bottomRow
    const left = selectedCells.leftColumn
    const right = selectedCells.rightColumn
    const hiddenH = selected.hiddenHorizontalBorders
    const hiddenV = selected.hiddenVerticalBorders
    if (!top || !bottom || !left || !right || !hiddenH || !hiddenV) return
    const totalCells = (bottom - top + 1) * (right - left + 1)

    let topBorder = []
    let bottomBorder = []
    let leftBorder = []
    let rightBorder = []
    let innerBorder = []
    const borders = {
      top: false,
      bottom: false,
      left: false,
      right: false,
      inner: false,
      all: false,
      outside: false
    }

    for (let i = top; i <= bottom + 1; i++) {
      for (let j = left; j <= right + 1; j++) {
        const isHiddenH = hiddenH.some(border => border[0] === i && border[1] === j)
        const isHiddenV = hiddenV.some(border => border[0] === i && border[1] === j)
        if (!isHiddenH && !isHiddenV) continue
        if (i === top && isHiddenH) topBorder.push([i, j])
        if (i === bottom + 1 && isHiddenH) bottomBorder.push([i, j])
        if (j === left && isHiddenV) leftBorder.push([i, j])
        if (j === right + 1 && isHiddenV) rightBorder.push([i, j])
        if (i === top && isHiddenV && j !== right + 1) innerBorder.push([i, j])
        if (j === left && isHiddenH && i !== bottom + 1) innerBorder.push([i, j])
        if (i !== top && i !== bottom + 1 && j !== left && j !== right + 1 && isHiddenH && isHiddenV) innerBorder.push([i, j])

      }
    }
    if (topBorder.length - 1 === right - left) borders.top = true
    if (bottomBorder.length - 1 === right - left) borders.bottom = true
    if (leftBorder.length - 1 === bottom - top) borders.left = true
    if (rightBorder.length - 1 === bottom - top) borders.right = true
    if (innerBorder.length >= totalCells - 1) borders.inner = true
    if (borders.top && borders.bottom && borders.left && borders.right) borders.outside = true
    if (borders.outside && borders.inner) borders.all = true
    setActiveBorders(borders)
    
  }, [selectedCells, selected.hiddenHorizontalBorders, selected.hiddenVerticalBorders])
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS

  const handleDeleteTableElement = () => {
    if (!selectedElement) return
    addAction(`delete`, selectedElement)
    const newElements = elements.filter(doc => doc.elementID !== selectedElement.elementID)
    dispatch(replaceElements(newElements))
    setSelectedElement(null)
  }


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
    addAction(`edit`, selected)
    if (direction === "left" || direction === "right") {
      const columnWidth = 40
      const columnToAdd = direction === "left" ? selectedCells.leftColumn : selectedCells.rightColumn + 1
      const newTable = {
        ...tableData.value,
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
      for (let i = 0; i < newTable.rows; i++) {
        newCells = [...newCells, {
          bTop: true,
          bRight: true,
          rowStart: i,
          rowEnd: i,
          columnStart: columnToAdd,
          columnEnd: columnToAdd,
          width: columnWidth,
          height: newTable[`row_${i}_height`],
          id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
        }]
      }
      if (direction === "left") {
        cellSelectLeft.value += columnWidth
      }
      newTable.cells = newCells
      dispatch(editElement(newTable))
      setSelected(newTable)
      setTableElements(newCells)
      tableData.value = newTable
      cellInfo.value = newCells
      resizeWidth.value += columnWidth
      if (direction === "left") {
        // const newCell = newCells.find(cell => cell.id === selectedCell.id)
        // curCell.value = newCell
        // cellSelectHeight.value = newCell.height
        // cellSelectWidth.value = newCell.width
        cellSelectLeft.value += columnWidth
        cellSelect.value = {
          topRow: selectedCells.topRow,
          bottomRow: selectedCells.bottomRow,
          leftColumn: selectedCells.leftColumn + 1,
          rightColumn: selectedCells.rightColumn + 1
        }
        setSelectedCells({
          topRow: selectedCells.topRow,
          bottomRow: selectedCells.bottomRow,
          leftColumn: selectedCells.leftColumn + 1,
          rightColumn: selectedCells.rightColumn + 1
        })
        setSelectedCell({
          ...selectedCell,
          columnStart: selectedCell.columnStart + 1,
          columnEnd: selectedCell.columnEnd + 1
        })
      }
    }
    if (direction === "top" || direction === "bottom") {
      const rowHeight = 40
      const rowToAdd = direction === "top" ? selectedCells.topRow : selectedCells.bottomRow + 1
      const newTable = {
        ...tableData.value,
        [`row_${rowToAdd}_height`]: rowHeight,
        rows: selected.rows + 1,
        height: selected.height + rowHeight,
      }
      Object.keys(selected).filter(key => key.startsWith("row_")).forEach(key => {
        const count = parseInt(key.split("_")[1])
        if (count >= rowToAdd) {
          newTable[`row_${count + 1}_height`] = selected[key]
        }
      })
      let newCells = [...tableElements]
      .map(cell => {
        const res = { ...cell }
        let moved = false
        if (res.rowStart >= rowToAdd) {
          res.rowStart = res.rowStart + 1
          // res.top = res.top + rowHeight
          moved = true
        }
        if (res.rowEnd >= rowToAdd) {
          res.rowEnd = res.rowEnd + 1
          // if (!moved) res.height  = res.height + rowHeight
        }
        return res
      })
      for (let i = 0; i < newTable.columns; i++) {
        newCells = [...newCells, {
          bTop: true,
          bRight: true,
          rowStart: rowToAdd,
          rowEnd: rowToAdd,
          columnStart: i,
          columnEnd: i,
          height: rowHeight,
          width: newTable[`column_${i}_width`],
          id: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
        }]
      }
      newTable.cells = newCells
      dispatch(editElement(newTable))
      setSelected(newTable)
      setTableElements(newCells)
      tableData.value = newTable
      cellInfo.value = newCells
      resizeHeight.value += rowHeight
      if (direction === "top") {
        // const newCell = newCells.find(cell => cell.id === selectedCell.id)
        // curCell.value = newCell
        // cellSelectHeight.value = newCell.height
        // cellSelectWidth.value = newCell.width
        cellSelectTop.value += rowHeight
        cellSelect.value = {
          topRow: selectedCells.topRow + 1,
          bottomRow: selectedCells.bottomRow + 1,
          leftColumn: selectedCells.leftColumn,
          rightColumn: selectedCells.rightColumn
        }
        setSelectedCells({
          topRow: selectedCells.topRow + 1,
          bottomRow: selectedCells.bottomRow + 1,
          leftColumn: selectedCells.leftColumn,
          rightColumn: selectedCells.rightColumn
        })
        setSelectedCell({
          ...selectedCell,
          rowStart: selectedCell.rowStart + 1,
          rowEnd: selectedCell.rowEnd + 1
        })
      }
    }
  }

  const handleRemoveBorder = (direction) => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    if (direction === "top") {
      const hiddenTop = []
      for (let i = selectedCell.columnStart; i <= selectedCell.columnEnd; i++) {
        hiddenTop.push([selectedCell.rowStart, i])
      }
      if (selected.hiddenHorizontalBorders.some(border => border[0] === selectedCell.rowStart && border[1] >= selectedCell.columnStart && border[1] <= selectedCell.columnEnd)) {
        newTable.hiddenHorizontalBorders = newTable.hiddenHorizontalBorders.filter(border => !hiddenTop.some(h => h[0] === border[0] && h[1] === border[1]))
      } else {
        newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenTop]
      }
    }
    if (direction === "bottom") {
      const hiddenBottom = []
      for (let i = selectedCell.columnStart; i <= selectedCell.columnEnd; i++) {
        hiddenBottom.push([selectedCell.rowEnd + 1, i])
      }
      if (selected.hiddenHorizontalBorders.some(border => border[0] === selectedCell.rowEnd + 1 && border[1] >= selectedCell.columnStart && border[1] <= selectedCell.columnEnd)) {
        newTable.hiddenHorizontalBorders = newTable.hiddenHorizontalBorders.filter(border => !hiddenBottom.some(h => h[0] === border[0] && h[1] === border[1]))
      } else {
        newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenBottom]
      }
    }
    if (direction === "left") {
      const hiddenLeft = []
      for (let i = selectedCell.rowStart; i <= selectedCell.rowEnd; i++) {
        hiddenLeft.push([i, selectedCell.columnStart])
      }
      if (selected.hiddenVerticalBorders.some(border => border[1] === selectedCell.columnStart && border[0] >= selectedCell.rowStart && border[0] <= selectedCell.rowEnd)) {
        newTable.hiddenVerticalBorders = newTable.hiddenVerticalBorders.filter(border => !hiddenLeft.some(h => h[0] === border[0] && h[1] === border[1]))
      } else {
        newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenLeft]
      }
    }
    if (direction === "right") {
      const hiddenRight = []
      for (let i = selectedCell.rowStart; i <= selectedCell.rowEnd; i++) {
        hiddenRight.push([i, selectedCell.columnEnd + 1])
      }
      if (selected.hiddenVerticalBorders.some(border => border[1] === selectedCell.columnEnd + 1 && border[0] >= selectedCell.rowStart && border[0] <= selectedCell.rowEnd)) {
        newTable.hiddenVerticalBorders = newTable.hiddenVerticalBorders.filter(border => !hiddenRight.some(h => h[0] === border[0] && h[1] === border[1]))
      } else {
        newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenRight]
      }
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }

  const handleRemoveInnerBorders = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenHorizontal = []
    const hiddenVertical = []
    for (let i = selectedCells.topRow; i <= selectedCells.bottomRow; i++) {
      for (let j = selectedCells.leftColumn; j <= selectedCells.rightColumn; j++) {
        if (i !== selectedCells.topRow) {
          hiddenHorizontal.push([i, j])
        }
        if (j !== selectedCells.leftColumn) {
          hiddenVertical.push([i, j])
        }
      }
    }
    if (selected.hiddenHorizontalBorders.some(border => hiddenHorizontal.some(h => h[0] === border[0] && h[1] === border[1])) || selected.hiddenVerticalBorders.some(border => hiddenVertical.some(h => h[0] === border[0] && h[1] === border[1])) ) {
      newTable.hiddenHorizontalBorders = newTable.hiddenHorizontalBorders.filter(border => !hiddenHorizontal.some(h => h[0] === border[0] && h[1] === border[1]))
      newTable.hiddenVerticalBorders = newTable.hiddenVerticalBorders.filter(border => !hiddenVertical.some(h => h[0] === border[0] && h[1] === border[1]))
    } else {
      newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenHorizontal]
      newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenVertical]
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }

  const handleRemoveOutsideBorders = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenHorizontal = []
    const hiddenVertical = []
    for (let i = selectedCells.leftColumn; i <= selectedCells.rightColumn; i++) {
      hiddenHorizontal.push([selectedCells.topRow, i])
      hiddenHorizontal.push([selectedCells.bottomRow + 1, i])
    }
    for (let i = selectedCells.topRow; i <= selectedCells.bottomRow; i++) {
      hiddenVertical.push([i, selectedCells.leftColumn])
      hiddenVertical.push([i,selectedCells.rightColumn + 1])
    }
    if (selected.hiddenHorizontalBorders.some(border => hiddenHorizontal.some(h => h[0] === border[0] && h[1] === border[1])) || selected.hiddenVerticalBorders.some(border => hiddenVertical.some(h => h[0] === border[0] && h[1] === border[1])) ) {
      newTable.hiddenHorizontalBorders = newTable.hiddenHorizontalBorders.filter(border => !hiddenHorizontal.some(h => h[0] === border[0] && h[1] === border[1]))
      newTable.hiddenVerticalBorders = newTable.hiddenVerticalBorders.filter(border => !hiddenVertical.some(h => h[0] === border[0] && h[1] === border[1]))
    } else {
      newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenHorizontal]
      newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenVertical]
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }
  
  const handleRemoveAllBorders = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenHorizontal = []
    const hiddenVertical = []
    for (let i = selectedCells.topRow; i <= selectedCells.bottomRow + 1; i++) {
      for (let j = selectedCells.leftColumn; j <= selectedCells.rightColumn + 1; j++) {
        if (j < selectedCells.rightColumn + 1) hiddenHorizontal.push([i, j])
        if (i < selectedCells.bottomRow + 1) hiddenVertical.push([i, j])
      }
    }
    newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenHorizontal]
    newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenVertical]
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }

  const handleRemoveTopBorder = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenTop = []
    for (let i = selectedCells.leftColumn; i <= selectedCells.rightColumn; i++) {
      hiddenTop.push([selectedCells.topRow, i])
    }
    if (selected.hiddenHorizontalBorders.some(border => border[0] === selectedCells.topRow && border[1] >=selectedCells.leftColumn && border[1] <= selectedCells.rightColumn)) {
      newTable.hiddenHorizontalBorders = newTable.hiddenHorizontalBorders.filter(border => !hiddenTop.some(h => h[0] === border[0] && h[1] === border[1]))
    } else {
      newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenTop]
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }

  const handleRemoveBottomBorder = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenBottom = []
    for (let i = selectedCells.leftColumn; i <= selectedCells.rightColumn; i++) {
      hiddenBottom.push([selectedCells.bottomRow + 1, i])
    }
    if (selected.hiddenHorizontalBorders.some(border => border[0] === selectedCells.bottomRow + 1 && border[1] >= selectedCells.leftColumn && border[1] <= selectedCells.rightColumn)) {
      newTable.hiddenHorizontalBorders = newTable.hiddenHorizontalBorders.filter(border => !hiddenBottom.some(h => h[0] === border[0] && h[1] === border[1]))
    } else {
      newTable.hiddenHorizontalBorders = [...newTable.hiddenHorizontalBorders, ...hiddenBottom]
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }

  const handleRemoveLeftBorder = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenLeft = []
    for (let i = selectedCells.topRow; i <= selectedCells.bottomRow; i++) {
      hiddenLeft.push([i, selectedCells.leftColumn])
    }
    if (selected.hiddenVerticalBorders.some(border => border[1] === selectedCells.leftColumn && border[0] >= selectedCells.topRow && border[0] <= selectedCells.bottomRow)) {
      newTable.hiddenVerticalBorders = newTable.hiddenVerticalBorders.filter(border => !hiddenLeft.some(h => h[0] === border[0] && h[1] === border[1]))
    } else {
      newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenLeft]
    }
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }

  const handleRemoveRightBorder = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const hiddenRight = []
    for (let i = selectedCells.topRow; i <= selectedCells.bottomRow; i++) {
      hiddenRight.push([i, selectedCells.rightColumn + 1])
    }
    if (selected.hiddenVerticalBorders.some(border => border[1] === selectedCells.rightColumn + 1 && border[0] >= selectedCells.topRow && border[0] <= selectedCells.bottomRow)) {
      newTable.hiddenVerticalBorders = newTable.hiddenVerticalBorders.filter(border => !hiddenRight.some(h => h[0] === border[0] && h[1] === border[1]))
    } else {
      newTable.hiddenVerticalBorders = [...newTable.hiddenVerticalBorders, ...hiddenRight]
    }selectedCells
    tableData.value = newTable
    setSelected(newTable)
    dispatch(editElement(newTable))
  }


  const handleAddAllBorders = () => {
    addAction(`edit`, selected)
    const newTable = { ...selected }
    const shownHorizontal = []
    const shownVertical = []
    for (let i = selectedCells.topRow; i <= selectedCells.bottomRow + 1; i++) {
      for (let j = selectedCells.leftColumn; j <= selectedCells.rightColumn + 1; j++) {
          if (j < selectedCells.rightColumn + 1) shownHorizontal.push([i, j])
          if (i < selectedCells.bottomRow + 1) shownVertical.push([i, j])
      }
    }
    const newHiddenHorizontal = newTable.hiddenHorizontalBorders.filter(border => !shownHorizontal.some(shown => shown[0] === border[0] && shown[1] === border[1]))
    const newHiddenVertical = newTable.hiddenVerticalBorders.filter(border => !shownVertical.some(shown => shown[0] === border[0] && shown[1] === border[1]))
    newTable.hiddenHorizontalBorders = newHiddenHorizontal
    newTable.hiddenVerticalBorders = newHiddenVertical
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
    activeBorders,



    heightStyle,



    keyboardHeight,



    handleAlignment,
    handleAddSingle,
    handleRemoveBorder,
    handleRemoveInnerBorders,
    handleRemoveAllBorders,
    handleRemoveOutsideBorders,
    handleRemoveTopBorder,
    handleRemoveBottomBorder,
    handleRemoveLeftBorder,
    handleRemoveRightBorder,
    handleAddAllBorders,
    handleDeleteTableElement,
  }
}

export default useTableToolHelpers;