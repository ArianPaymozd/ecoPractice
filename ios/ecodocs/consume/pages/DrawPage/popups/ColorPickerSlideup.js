import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../../Context"
import EcoCheck from "../../../../assets/icons/EcoCheck.svg"
import { useGlobalState } from "../../../../Context"
import React from "react"
import ColorPicker, { HueSlider, Panel1, Preview, PreviewText } from "reanimated-color-picker"
import SlideUp from "../../../../../universalComponents/SlideUp"

const ColorPickerSlideup = ({useDrawHelpers}) => {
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
  } = useDrawHelpers

  return (
    <SlideUp toggler={() => setShowColorPicker(false)}>
      <TouchableOpacity
        style={{
          position: "absolute",
          height: getResponsiveHeight(15),
          width: getResponsiveWidth(20),
          top: getResponsiveHeight(36),
          right: getResponsiveWidth(24),
          zIndex: 10000,
        }}
        onPress={() => setShowColorPicker(false)}
      >
        <EcoCheck 
          stroke={"#93DDFF"}
          height={"100%"}
          width={"100%"}
        />
      </TouchableOpacity>
      <ColorPicker
        value={drawColor}
        onComplete={({ hex }) => {
          setDrawColor(hex)
        }}
        style={{
          width: deviceWidth,
          height: getResponsiveHeight(376),
          backgroundColor: "#2A2A2A",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
        }}
      >
      <Preview
        hideInitialColor={true}
        hideText={true}
        style={{
          height: getResponsiveHeight(27),
          width: getResponsiveHeight(27),
          backgroundColor: "#2A2A2A",
          marginLeft: getResponsiveWidth(300),
          position: "absolute",
          top: getResponsiveHeight(30),
          left: getResponsiveWidth(-280),
          borderRadius: 5,
        }}
      />
      <PreviewText 
        style={{
          position: "absolute",
          height: getResponsiveHeight(35),
          width: getResponsiveWidth(251),
          top: getResponsiveHeight(26),
          left: getResponsiveWidth(67),
          backgroundColor: "#0D0D0D",
          borderRadius: 3,
          color: "#F1F1F1",
          fontSize: getResponsiveHeight(12),
          fontFamily: "Poppins-Medium",
          fontSize: getResponsiveHeight(14),
        }}
      />
      <Panel1
        thumbShape="hollow"
        thumbColor="none"
        thumbSize={getResponsiveHeight(20)}
        thumbStyle={{
          borderWidth: 0,
          backgroundColor: "rgba(0,0,0,0)",
        }}
        thumbInnerStyle={{
          borderRadius: 50,
          borderColor: "#F1F1F1",
          borderWidth: 4,
          width: getResponsiveHeight(20),
          height: getResponsiveHeight(20),
          backgroundColor: "transparent",
        }}
        style={{
          height: getResponsiveHeight(235),
          width: getResponsiveWidth(236),
          backgroundColor: "#2A2A2A",
          position: "absolute",
          top: getResponsiveHeight(97),
          left: getResponsiveWidth(40),
        }}
      />
      <HueSlider 
        vertical={true}
        thumbShape="hollow"
        thumbColor="none"
        thumbSize={getResponsiveHeight(31)}
        thumbStyle={{
          borderWidth: 0,
          backgroundColor: "rgba(0,0,0,0)",
        }}
        thumbInnerStyle={{
          borderRadius: 50,
          borderColor: "#F1F1F1",
          borderWidth: 5,
          width: getResponsiveHeight(31),
          height: getResponsiveHeight(31),
          backgroundColor: "transparent",
        }}
        style={{
          height: getResponsiveHeight(230),
          width: getResponsiveWidth(44),
          backgroundColor: "#2A2A2A",
          position: "absolute",
          top: getResponsiveHeight(-135),
          left: getResponsiveWidth(316),
          borderRadius: 50,
        }}
      />
      </ColorPicker>
    </SlideUp>
  )
}

export default ColorPickerSlideup