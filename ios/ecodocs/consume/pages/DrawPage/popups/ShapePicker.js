import { Pressable, ScrollView, Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../../Context"
import EcoCheck from "../../../../assets/icons/EcoCheck.svg"
import { useGlobalState } from "../../../../Context"
import React from "react"
import ColorPicker, { HueSlider, Panel1, Preview, PreviewText } from "reanimated-color-picker"
import SlideUp from "../../../../../universalComponents/SlideUp"
import Triangle from "../clipart/Triangle"
import Square from "../clipart/Square"
import Circle from "../clipart/Circle"
import Diamond from "../clipart/Diamond"

const ShapePicker = ({useDrawHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
  } = useUniversalState()

  const {
    docInfo,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    elements,
    setShowLeaving,



    
  } = useGlobalState()

  const {
    drawColor, setDrawColor,
    showColorPicker, setShowColorPicker,
    showArtPicker, setShowArtPicker,
    showShapePicker, setShowShapePicker,



    handleAddClipart
  } = useDrawHelpers

  return (
    <SlideUp toggler={() => setShowShapePicker(false)} zIndex={20}>
      <View
        style={{
          height: getResponsiveHeight(125),
          width: deviceWidth,
          justifyContent: "space-evenly",
          alignItems: "center",
          flexDirection: "row",
          backgroundColor: "#2A2A2A",
        }}
      >
        <TouchableOpacity
          onPress={() => handleAddClipart("triangle")}
        >
          <Triangle 
            height={getResponsiveHeight(40)}
            width={getResponsiveWidth(46)}
            stroke={"#F1F1F1"}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAddClipart("square")}
        >
          <Square 
            height={getResponsiveHeight(40)}
            width={getResponsiveWidth(46)}
            stroke={"#F1F1F1"}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAddClipart("circle")}
        >
          <Circle 
            height={getResponsiveHeight(40)}
            width={getResponsiveWidth(46)}
            stroke={"#F1F1F1"}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAddClipart("diamond")}
        >
          <Diamond 
            height={getResponsiveHeight(40)}
            width={getResponsiveWidth(46)}
            stroke={"#F1F1F1"}
          />
        </TouchableOpacity>
      </View>
    </SlideUp>
  )
}

export default ShapePicker