import { useEffect, useState } from "react"
import { useUniversalState } from "../../../../../Context"
import { useGlobalState } from "../../../../Context"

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
  } = useCanvasHelpers 
  
  
  
  
  // STATE VALUES
  const [columnCount, setColumnCount] = useState(Object.keys(selected).filter((key => key.startsWith("column_"))).length)
  const [rowCount, setRowCount] = useState(Object.keys(selected).filter((key => key.startsWith("row_"))).length)
  const [showCheckTools, setShowCheckTools] = useState(false)
  const [showRadioTools, setShowRadioTools] = useState(false)
  const [selectedElement, setSelectedElement] = useState(null)
  
  
  
  
  // REFS
  const keyboardHeight = useKeyboard()
  
  
  
  
  // CONSTANTS
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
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
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  
  
  
      return {
        columnCount, setColumnCount,
        rowCount, setRowCount,
        showCheckTools, setShowCheckTools,
        showRadioTools, setShowRadioTools,
        selectedElement, setSelectedElement,



        keyboardHeight,

      }
  }
  
  export default useTableToolHelpers;