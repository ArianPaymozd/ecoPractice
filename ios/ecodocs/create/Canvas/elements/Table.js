import { Dimensions, Pressable, Text, TouchableOpacity, View } from "react-native"
import { GestureDetector, Gesture, TextInput } from "react-native-gesture-handler"
import Animated, { useAnimatedStyle, useDerivedValue, runOnJS } from "react-native-reanimated"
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
    shownPages,
    elements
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
    setMoving,



    cellInfo,
    curCell,
    tableData,
    resizeHeight,
    resizeWidth,




    dragStyles,
    cellStyles,
    cellWidthAdjuster,
    cellHeightAdjuster,


    cellSelectGesture,
    drag,


    handleEditElement,
    handleSelectElement,
    handleSelectCell,
    handleDeleteElement,
  } = useCanvasHelpers


  const tap = Gesture.Tap()
  .onBegin(() => {
    runOnJS(setMoving)(true)
  })

  const select = Gesture.Tap()
  .onEnd((event) => {
    runOnJS(handleSelectElement)(element)
  })

  const tableGestures = Gesture.Simultaneous(cellSelectGesture, select)

  const isSelectedCell = (i, j) => {
    return selectedCell && selectedCell.row === i && selectedCell.column === j
  }

  const returnCells = () => {
    const usedInfo = element.cells
    const cells = usedInfo.map((cell, idx) => {
      const cellElement = elements.find(el => el.cellID === cell.id)
      return (
        <Cell element={element} cell={cell} useCanvasHelpers={useCanvasHelpers} idx={idx} cellElement={cellElement || {}} />
      )
    })
    return cells
  }

  const ReturnBorders = () => {
    const horizontalBorders = []
    const verticalBorders = []
    const usedData = selected && selected.elementID === element.elementID ? tableData : {value : element}
    for (let i = 0; i < element.rows; i++) {
      for (let j = 0; j < element.columns; j++) {
        const hCell = element.cells.find(cell => cell.rowStart === i && cell.columnStart <= j && cell.columnEnd >= j)
        const vCell = element.cells.find(cell => cell.columnStart === j && cell.rowStart <= i && cell.rowEnd >= i)
        const hStyle = useAnimatedStyle(() => ({
          width: usedData.value[`column_${j}_width`],
          top: Object.keys(usedData.value).filter(key => key.startsWith("row_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < i) {
              return acc + usedData.value[key]
            }
            return acc
          }, 0),
          left: Object.keys(usedData.value).filter(key => key.startsWith("column_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < j) {
              return acc + usedData.value[key]
            }
            return acc
          }, 0),
        }))
        const logStyle = {
          width: usedData.value[`column_${j}_width`],
          top: Object.keys(usedData.value).filter(key => key.startsWith("row_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < i) {
              return acc + usedData.value[key]
            }
            return acc
          }, 0),
          left: Object.keys(usedData.value).filter(key => key.startsWith("column_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < j) {
              return acc + usedData.value[key]
            }
            return acc
          }, 0),
        }
        const vStyle = useAnimatedStyle(() => ({
          height: usedData.value[`row_${i}_height`],
          top: Object.keys(usedData.value).filter(key => key.startsWith("row_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < i) {
              return acc + usedData.value[key]
            }
            return acc
          }, 0),
          left: Object.keys(usedData.value).filter(key => key.startsWith("column_")).reduce((acc, key) => {
            const count = parseInt(key.split("_")[1])
            if (count < j) {
              return acc + usedData.value[key]
            }
            return acc
          }, 0),
        }))
        if (hCell && hCell !== undefined && !element.hiddenHorizontalBorders?.some(b => b[0] == i && b[1] == j)) {
          horizontalBorders.push(
            <Animated.View
              style={[{
                position: "absolute",
                height: 1,
                backgroundColor: "black",
              }, hStyle]}
            />
          )
        }
        if (vCell && vCell !== undefined && !element.hiddenVerticalBorders?.some(b => b[0] == i && b[1] == j)) {
          verticalBorders.push(
            <Animated.View
              style={[{
                position: "absolute",
                width: 1,
                backgroundColor: "black",
              }, vStyle]}
            />
          )
        }
      }
    }
    return [...horizontalBorders, ...verticalBorders]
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
    if (!selectedCell || !selected) return null
    let top = 0
    let left = 0
    for (let i = 0; i < selectedCell.rowStart; i++) {
      top += element[`row_${i}_height`]
    }

    for (let i = 0; i < selectedCell.columnStart; i++) {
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
                hitSlop={getResponsiveHeight(10)}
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
                hitSlop={getResponsiveHeight(10)}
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
              }}
              hitSlop={getResponsiveHeight(10)}
              onLongPress={() => {
                setCellAdjustment("column")
              }}
              delayLongPress={100}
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
              }}
              hitSlop={getResponsiveHeight(10)}
              // onPressIn={() => {
              //   setCellAdjustment("row")
              // }}
              onLongPress={() => {
                setCellAdjustment("row")
              }}
              delayLongPress={100}
            />
          </Animated.View>
        </>
      )
  }
  
  const tableHeight = useDerivedValue(() => {
    return selected && selected.elementID === element.elementID && editingTable ? resizeHeight.value : element.height
  })
  const tableWidth = useDerivedValue(() => {
    return selected && selected.elementID === element.elementID && editingTable ? resizeWidth.value : element.width
  })
  const tableStyles = useAnimatedStyle(() => ({
    height: tableHeight.value,
    width: tableWidth.value,
  }))

  const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)
  const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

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
            <GestureDetector gesture={tap}>
              <View
                style={{
                  height: "100%",
                  width: "100%",
                }}
              >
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
                <ReturnBorders />
              </View>
            </GestureDetector>
          </Animated.View> : 
          <Animated.View
            onPress={() => {handleSelectElement(element)}}
            // disabled={editingTable}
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
            <GestureDetector gesture={tableGestures}>
              <View>
                <ReturnBorders />
                {
                  returnCells()
                }
                {
                  selected && selected.elementID === element.elementID && returnAdjuster()
                }
              </View>
            </GestureDetector>
          </Animated.View>
      }
    </>
  )
}

export default TableComponent