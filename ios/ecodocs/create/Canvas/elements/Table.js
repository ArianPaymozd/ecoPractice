import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { GestureDetector, TextInput } from "react-native-gesture-handler"
import Animated, { useAnimatedStyle, useDerivedValue } from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import EcoTrashCan from "../../../assets/icons/EcoTrashCan.svg"
import Cell from "./Cell"
import { useGlobalState } from "../../../Context"

const TableComponent = ({element, index, useCanvasHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()
  const {
    shownPages
  } = useGlobalState()

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    cellAdjustment, setCellAdjustment,
    editingTable,
    selectedCell, setSelectedCell,
    adjustingDimensions, setAdjustingDimensions,
    tableElements, setTableElements,
    selectingCells, setSelectingCells,



    cellInfo,
    curCell,
    tableData,
    resizeHeight,




    dragStyles,
    cellStyles,
    cellWidthAdjuster,
    cellHeightAdjuster,


    cellSelectGesture,


    handleEditElement,
    handleSelectElement,
    handleSelectCell,
    handleDeleteElement,
  } = useCanvasHelpers

  const isSelectedCell = (i, j) => {
    return selectedCell && selectedCell.row === i && selectedCell.column === j
  }

  const returnCells = () => {
    const usedInfo = tableElements
    const cells = usedInfo.map((cell, idx) => {
      return (
        <Cell element={element} cell={cell} useCanvasHelpers={useCanvasHelpers} idx={idx} />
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
            <>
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
                  borderRadius: 50,
                }}
                onPressIn={() => setSelectingCells(true)}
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
                  borderRadius: 50,
                }}
                onPressIn={() => setSelectingCells(true)}
              />
            </>
          </Animated.View>
          <Animated.View 
            style={[{
              position: "absolute",
              width: element[`column_${selectedCell.column}_width`],
              height: getResponsiveHeight(12),
              top: -getResponsiveHeight(24),
              left: left,
              backgroundColor: "#76B1CC",
            }, cellWidthAdjuster]}
          >
            <TouchableOpacity 
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "black"
              }}
              onPressIn={() => {
                setCellAdjustment("column")
              }}
            />
          </Animated.View>
          <Animated.View 
            style={[{
              position: "absolute",
              height: element[`row_${selectedCell.row}_height`],
              width: getResponsiveHeight(12),
              left: -getResponsiveHeight(24),
              top: top,
              backgroundColor: "#76B1CC",
            }, cellHeightAdjuster]}
          >
            <TouchableOpacity 
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "black"
              }}
              onPressIn={() => {
                setCellAdjustment("row")
              }}
            />
          </Animated.View>
        </>
      )
  }
  
  const tableHeight = useDerivedValue(() => {
    return selected && selected.elementID === element.elementID && editingTable ? resizeHeight.value : element.height
  })
  const tableStyles = useAnimatedStyle(() => ({
    height: tableHeight.value,
  }))

  const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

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
            <TouchableOpacity
              onPress={() => {shownPages['show_canvas_delete'] ? handleDeleteElement() : setShowDeleteComponent(true)}}
              style={{
                height: getResponsiveHeight(41),
                width: getResponsiveHeight(41),
                position: "absolute",
                top: getResponsiveHeight(-49),
                left: (element.width / 2) - getResponsiveHeight(20.5),
                backgroundColor: "#1E1E1E",
                borderRadius: 50,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <EcoTrashCan height={getResponsiveHeight(18)} width={getResponsiveWidth(16)} />
            </TouchableOpacity>
            {
              returnCells()
            }
          </Animated.View> : 
          <AnimatedTouchableOpacity
            onPress={() => {handleSelectElement(element)}}
            disabled={editingTable}
            key={index}
            style={[{
              height: getTotalDimensions().height,
              width: element.width,
              position: "absolute",
              borderColor: "black",
              borderWidth: 1,
              top: element.y,
              left: element.x,
            }, tableStyles]}
          >
            <GestureDetector gesture={cellSelectGesture}>
              <View>
                {
                  returnCells()
                }
                {
                  returnAdjuster()
                }
              </View>
            </GestureDetector>
          </AnimatedTouchableOpacity>
      }
    </>
  )
}

export default TableComponent