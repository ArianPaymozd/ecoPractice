import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { Gesture, GestureDetector, TextInput } from "react-native-gesture-handler"
import Animated, { runOnJS, useAnimatedStyle, useDerivedValue } from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import TextComponent from "./Text"
import TextInputComponent from "./TextInput"
import HorizontalLine from "./HorizontalLine"
import Timestamp from "./Timestamp"
import Signature from "./Signature"
import Slider from "./Slider"
import Address from "./Address"
import Precipitation from "./Precipitation"
import CloudCover from "./CloudCover"
import Humidity from "./Humidity"
import Temperature from "./Temperature"
import WindSpeed from "./WindSpeed"
import WindDirection from "./WindDirection"
import Map from "./Map"
import Date from "./Date"
import Radio from "./Radio"
import LongitudeLatitude from "./LongitudeLatitude"
import VerticalLine from "./VerticalLine"
import Checkbox from "./Checkbox"
import MultiLineTextInput from "./MultiLineTextInput.js"
import ImageComponent from "./Image"
import ConsumerImage from "./ConsumerImage"
import Drawing from "./Drawing"
import WildlifeSearch from "./WildlifeSearch"
import PlantSearch from "./PlantSearch"
import { useEffect } from "react"


const Cell = ({element, cell, useCanvasHelpers, idx, cellElement}) => {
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
    focused,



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


  


  const top = useDerivedValue(() => {
    const usedData = selected && selected.elementID === element.elementID ? tableData : {value: element}
    let res = 0
    for (let i = 0; i < cell.rowStart; i++) {
      res += usedData.value[`row_${i}_height`]
    }
    return res
  })
  const left = useDerivedValue(() => {
    const usedData = selected && selected.elementID === element.elementID ? tableData : {value: element}
    let res = 0
    for (let i = 0; i < cell.columnStart; i++) {
      res += usedData.value[`column_${i}_width`]
    }
    return res
  })
  const height = useDerivedValue(() => {
    const usedData = selected && selected.elementID === element.elementID ? tableData : {value: element}
    let res = 0
    for (let i = cell.rowStart; i <= cell.rowEnd; i++) {
      res += usedData.value[`row_${i}_height`]
    }
    return res
  })
  const width = useDerivedValue(() => {
    const usedData = selected && selected.elementID === element.elementID ? tableData : {value: element}
    let res = 0
    for (let i = cell.columnStart; i <= cell.columnEnd; i++) {
      res += usedData.value[`column_${i}_width`]
    } 
    return res
  })          

  const select = Gesture.Tap()
  .onStart((event) => {
    runOnJS(handleSelectCell)({...cell, top: top.value, left: left.value, height: height.value, width: width.value})
    console.log("SELECT")
  })


  const style = useAnimatedStyle(() => ({
    height: isNaN(height.value) ? 0 : height.value,
    width: isNaN(width.value) ? 0 : width.value,
    top: isNaN(top.value) ? 0 : top.value,
    left: isNaN(left.value) ? 0 : left.value,
  }))

  // cell.top = top.value
  // cell.left = left.value
  // cell.height = height.value
  // cell.width = width.value



  const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)



  const returnElement = () => {
    if (cellElement.elementType === "text") {
      return (
        <TextComponent
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
          isSelectedCell={selectedCell?.id === cell?.id}
        />
      )
    }
    if (cellElement.elementType === "singleLineText") {
      return (
        <TextInputComponent
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "wildlifeSearch") {
      return (
        <WildlifeSearch
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "plantSearch") {
      return (
        <PlantSearch
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "slider") {
      return (
        <Slider
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "signature") {
      return (
        <Signature
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "horizontalLine") {
      return (
        <HorizontalLine
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "verticalLine") {
      return (
        <VerticalLine
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "checkBox") {
      return (
        <Checkbox
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "multiLineText") {
      return (
        <MultiLineTextInput
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "radio") {
      return (
        <Radio
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "image") {
      return (
        <ImageComponent
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "consumerImage") {
      return (
        <ConsumerImage
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "drawing") {
      return (
        <Drawing
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "timestamp") {
      return (
        <Timestamp 
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "temperature") {
      return (
        <Temperature 
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "date") {
      return (
        <Date
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === "precipitation") {
      return (
        <Precipitation
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === "cloudCover") {
      return (
        <CloudCover
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === "humidity") {
      return (
        <Humidity
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
    if (cellElement.elementType === "map") {
      return (
        <Map
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === "windSpeed") {
      return (
        <WindSpeed
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === "windDirection") {
      return (
        <WindDirection
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === "address") {
      return (
        <Address
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      ) 
    }
    if (cellElement.elementType === 'longitudeLatitude') {
      return (
        <LongitudeLatitude
          index={idx}
          element={cellElement}
          useCanvasHelpers={useCanvasHelpers}
        />
      )
    }
  }

  return (
    <>
      {editingTable && <GestureDetector gesture={select}>
        <Animated.View
          disabled={!editingTable}
          key={idx}
          style={[{
            position: "absolute",
          }, style]}
        >
              {returnElement()}
              {(!selectedCell || selectedCell.id !== cell.id || cellElement.elementType !== "text") && <View 
                style={{
                  position: "absolute", 
                  top: 0,
                  left: 1,
                  width: "100%",
                  height: "100%",
                  zIndex: 200,
                  backgroundColor: "blue"
                }}
              />}
        </Animated.View>
      </GestureDetector>}

      {!editingTable && 
        <Animated.View
          disabled={!editingTable}
          key={idx}
          style={[{
            position: "absolute",
          }, style]}
        >
              {returnElement()}
              <View 
                style={{
                  position: "absolute", 
                  top: 0,
                  left: 1,
                  width: "100%",
                  height: "100%",
                  zIndex: 200
                }}
              />
        </Animated.View>}
    </>
  )
}

export default Cell