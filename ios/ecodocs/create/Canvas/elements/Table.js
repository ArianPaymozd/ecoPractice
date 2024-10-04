import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"

const TableComponent = ({element, index, useCanvasHelpers}) => {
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




    dragStyles,
    cellStyles,


    handleEditElement,
    handleSelectElement,
    handleSelectCell,
  } = useCanvasHelpers

  const isSelectedCell = (i, j) => {
    return selectedCell && selectedCell.row === i && selectedCell.column === j
  }

  const returnCells = () => {
    const usedInfo = editingTable ? cellInfo.value : tableElements
    const cells = usedInfo.map((cell, idx) => {
      let top = 0
      let left = 0
      let height = 0
      let width = 0

      for (let i = 0; i < cell.rowStart; i++) {
        top += element[`row_${i}_height`]
      }
      for (let i = 0; i < cell.columnStart; i++) {
        left += element[`column_${i}_width`]
      }
      for (let i = cell.rowStart; i <= cell.rowEnd; i++) {
        height += element[`row_${i}_height`]
      }
      for (let i = cell.columnStart; i <= cell.columnEnd; i++) {
        width += element[`column_${i}_width`]
      }
      cell.top = top
      cell.left = left
      cell.height = height
      cell.width = width
      return (
        <TouchableOpacity
          disabled={!editingTable}
          key={idx}
          style={{
            position: "absolute",
            top: top,
            left: left,
            height: height,
            width: width,
            borderColor: "black",
            borderWidth: .5,
          }}
          onPress={() => handleSelectCell(cell)}
        />
      )
    })
    return cells
    // for (let i = 0; i < element.rows; i++) {
    //   for (let j = 0; j < element.columns; j++) {
    //     cells.push(<TouchableOpacity
    //       disabled={!editingTable}
    //       key={i + j}
    //       style={{
    //         height: element[`row_${i}_height`],
    //         width: element[`column_${j}_width`],
    //         borderColor: "black",
    //         borderWidth: .5,
    //       }}
    //       onPress={() => handleSelectCell(i, j)}
    //     />)
    //   }
    //   rows.push(cells)
    //   cells = []
    // }
    // return rows.map((row, index) => {
    //   return <View
    //     style={{
    //       flexDirection: "row",
    //     }}
    //   >
    //     {row}
    //   </View>
    // })
  }

  const getTotalDimensions = () => {
    const totalHeight = Object.keys(element)
    .filter(key => key.startsWith("row_"))
    .reduce((acc, key) => {
      return acc + element[key]
    }, 0)
    const totalWidth = Object.keys(element)
    .filter(key => key.startsWith("column_"))
    .reduce((acc, key) => {
      return acc + element[key]
    }, 0)
    return {
      height: totalHeight,
      width: totalWidth,
    }
  }


  const returnAdjuster = () => {
    if (!selectedCell) return null
    let top = 0
    let left = 0
    for (let i = 0; i < selectedCell.row; i++) {
      top += element[`row_${i}_height`]
    }

    for (let i = 0; i < selectedCell.column; i++) {
      left += element[`column_${i}_width`]
    }

    return (
      <>
        <Animated.View
          style={[{
            position: "absolute",
            borderColor: "#76B1CC",
            borderWidth: 2,
          }, cellStyles]}>
            {adjustingDimensions === null && <>
              <TouchableOpacity
                style={{
                  position: "absolute",
                  left: getResponsiveWidth(-9),
                  top: getResponsiveHeight(-9),
                  height: getResponsiveHeight(18),
                  width: getResponsiveWidth(18),
                  backgroundColor: "#F1F1F1",
                  borderColor: "#CCCCCC",
                  borderWidth: 1,
                  zIndex: 1,
                  borderRadius: 50
                }}
                onPressIn={() => setAdjustingDimensions("TL")}
              />
              <TouchableOpacity
                style={{
                  position: "absolute",
                  right: getResponsiveWidth(-9),
                  bottom: getResponsiveHeight(-9),
                  height: getResponsiveHeight(18),
                  width: getResponsiveWidth(18),
                  backgroundColor: "#F1F1F1",
                  borderColor: "#CCCCCC",
                  borderWidth: 1,
                  zIndex: 1,
                  borderRadius: 50
                }}
                onPressIn={() => setAdjustingDimensions("BR")}
              />
            </>}
          </Animated.View>
          <TouchableOpacity 
            style={{
              position: "absolute",
              width: element[`column_${selectedCell.column}_width`],
              height: getResponsiveHeight(12),
              top: -getResponsiveHeight(24),
              left: left,
              backgroundColor: "#76B1CC",
            }}
            onPressIn={() => {
              setCellAdjustment({
                type: "column",
                index: selectedCell.column + 1,
              })
            }}
          />
          <TouchableOpacity 
            style={{
              position: "absolute",
              height: element[`row_${selectedCell.row}_height`],
              width: getResponsiveHeight(12),
              left: -getResponsiveHeight(24),
              top: top,
              backgroundColor: "#76B1CC",
            }}
            onPressIn={() => {
              setCellAdjustment({
                type: "row",
                index: selectedCell.row + 1,
              })
            }}
          />
        </>
      )
  }
  



  return (
    <>
      {
        selected && selected.elementID === element.elementID && !editingTable ?  <Animated.View
            key={index}
            style={[{
              height: element.height,
              width: element.width,
              position: "absolute",
              top: element.y,
              left: element.x,
            }, dragStyles]}
          >
            <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} />
            {
              returnCells()
            }
          </Animated.View> : 
          <TouchableOpacity
            onPress={() => {handleSelectElement(element)}}
            disabled={editingTable}
            key={index}
            style={{
              height: getTotalDimensions().height,
              width: element.width,
              position: "absolute",
              borderColor: "black",
              borderWidth: 1,
              top: element.y,
              left: element.x,
            }}
          >
            {
              returnCells()
            }
            {
              returnAdjuster()
            }
          </TouchableOpacity>
      }
    </>
  )
}

export default TableComponent