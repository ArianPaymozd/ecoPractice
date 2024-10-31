import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../../Context"
import EcoCheck from "../../../../assets/icons/EcoCheck.svg"
import { useGlobalState } from "../../../../Context"
import React from "react"
import ColorPicker, { HueSlider, Panel1, Preview, PreviewText } from "reanimated-color-picker"
import SlideUp from "../../../../../universalComponents/SlideUp"
import Tree from "../clipart/Tree"
import Plant from "../clipart/Plant"
import Flower from "../clipart/Flower"
import Rock from "../clipart/Rock"
import Arrow from "../clipart/Arrow"


const ArtPicker = ({useDrawHelpers}) => {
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
    <SlideUp toggler={() => setShowArtPicker(false)} zIndex={20}>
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
        onPress={() => handleAddClipart("arrow")}
      >
        <Arrow 
          width={getResponsiveWidth(40)}
          stroke={"#F1F1F1"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleAddClipart("tree")}
      >
        <Tree 
          width={getResponsiveWidth(50)}
          stroke={"#F1F1F1"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleAddClipart("plant")}
      >
        <Plant 
          width={getResponsiveWidth(55)}
          stroke={"#F1F1F1"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleAddClipart("flower")}
      >
        <Flower 
          width={getResponsiveWidth(40)}
          stroke={"#F1F1F1"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleAddClipart("rock")}
      >
        <Rock 
          width={getResponsiveWidth(60)}
          stroke={"#F1F1F1"}
        />
      </TouchableOpacity>

      </View>
    </SlideUp>
  )
}

export default ArtPicker