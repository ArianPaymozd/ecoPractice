import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated, { useAnimatedStyle, useDerivedValue } from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"

const Cell = ({element, cell, useCanvasHelpers, idx}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    cellAdjustment, setCellAdjustment,
    editingTable,
    selectedCell, setSelectedCell,
    adjustingDimensions, setAdjustingDimensions,
    tableElements, setTableElements,



    cellInfo,
    curCell,
    tableData,




    dragStyles,
    cellStyles,
    cellWidthAdjuster,
    cellHeightAdjuster,


    handleEditElement,
    handleSelectElement,
    handleSelectCell,
  } = useCanvasHelpers

  const isSelectedCell = (i, j) => {
    return selectedCell && selectedCell.row === i && selectedCell.column === j
  }

      const top = useDerivedValue(() => {
        const usedData = selected && selected.elementID === element.elementID ? tableData.value : element
        let res = 0
        for (let i = 0; i < cell.rowStart; i++) {
          res += usedData[`row_${i}_height`]
        }
        return res
      })
      const left = useDerivedValue(() => {
        const usedData = selected && selected.elementID === element.elementID ? tableData.value : element
        let res = 0
        for (let i = 0; i < cell.columnStart; i++) {
          res += usedData[`column_${i}_width`]
        }
        return res
      })
      const height = useDerivedValue(() => {
        const usedData = selected && selected.elementID === element.elementID ? tableData.value : element
        let res = 0
        for (let i = cell.rowStart; i <= cell.rowEnd; i++) {
          res += usedData[`row_${i}_height`]
        }
        return res
      })
      const width = useDerivedValue(() => {
        const usedData = selected && selected.elementID === element.elementID ? tableData.value : element
        let res = 0
        for (let i = cell.columnStart; i <= cell.columnEnd; i++) {
          res += usedData[`column_${i}_width`]
        } 
        return res
      })          
      const style = useAnimatedStyle(() => ({
        height: height.value,
        width: width.value,
        top: top.value,
        left: left.value,
        borderColor: curCell.value?.rowStart === cell.rowStart && curCell.value?.columnStart === cell.columnStart ? "blue" : "black",
      }))

      cell.top = top.value
      cell.left = left.value
      cell.height = height.value
      cell.width = width.value
      const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)
      return (
        <AnimatedTouchableOpacity
          disabled={!editingTable}
          key={idx}
          style={[{
            position: "absolute",
            borderWidth: .5,
          }, style]}
          onPress={() => handleSelectCell(cell)}
        />
      )
}

export default Cell