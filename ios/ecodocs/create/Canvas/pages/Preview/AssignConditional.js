import { TouchableOpacity, View, Text, Touchable, Image, Pressable, ScrollView } from "react-native"
import SlideUp from "../../../../../universalComponents/SlideUp"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import EcoCheck from "../../../../assets/icons/EcoCheck.svg"
import EcoBackArrow from "../../../../../assets/EcoBackArrow.svg"
import EcoEdit from "../../../../assets/icons/EcoEdit.svg"
import { memo, useEffect, useState } from "react"
import Seperator from "./Seperator"
import Checkbox from "../../../../global/elements/Checkbox"
import Drawing from "../../../../global/elements/Drawing"
import ImageComponent from "../../../../global/elements/Image"
import Date from "../../../../global/elements/Date"
import LongitudeLatitude from "../../../../global/elements/LongitudeLatitude"
import Timestamp from "../../../../global/elements/Timestamp"
import Temperature from "../../../../global/elements/Temperature"
import Precipitation from "../../../../global/elements/Precipitation"
import CloudCover from "../../../../global/elements/CloudCover"
import Humidity from "../../../../global/elements/Humidity"
import WindSpeed from "../../../../global/elements/WindSpeed"
import WindDirection from "../../../../global/elements/WindDirection"
import { useGlobalState } from "../../../../Context"
import Slider from "../../../../global/elements/Slider/Slider"
import Address from "../../../../global/elements/Address"
import Radio from "../../../../global/elements/Radio"
import Map from "../../../../global/elements/Map"
import Signature from "../../../../global/elements/Signature"
import ConsumerImage from "../../../../global/elements/ConsumerImage"
import MultiLineTextInput from "../../../../global/elements/MultiLineTextInput"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import WildlifeSearch from "../../../../global/elements/WildlifePlantSearch/WildlifeSearch"
import SvgButton from "../../../../../ecoUI/SvgButton"

const AssignConditional = ({element, useCanvasHelpers, usePreviewHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

	const {
		selectedElement, setSelectedElement,
    elementInfo, setElementInfo,  
    invalid, setInvalid,
    invalidIDX, setInvalidIDX,
    seperatorInfo, setSeperatorInfo,
    shownSeperators, setShownSeperators,
    showAssignConditional, setShowAssignConditional,
    selectedConditional, setSelectedConditional,
    updateTop,


    dragY,
    curNodeRef,
    listRef,
    animatedList,

		currentIndex,


    selectedHeight,

		handleSelectElement,
    handleAssignConditional
	} = usePreviewHelpers

	const {


		styles,
	} = useCanvasHelpers

	

	return (
		<SlideUp
			toggler={() => {setSelectedConditional(null); setShowAssignConditional(false)}} 
			zIndex={25}
			padding={true}
		>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(30),
        }}
      >
        <SvgButton
          onPress={() => {setSelectedConditional(null); setShowAssignConditional(false)}}
        >
          <EcoBackArrow
            width={getResponsiveWidth(10)}
            height={getResponsiveHeight(18)}
          />
        </SvgButton>
        <Text
          style={{
            marginLeft: getResponsiveWidth(20),
            color: '#F1F1F1',
            fontSize: getResponsiveHeight(17),
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          Connect subquestions to...
        </Text>
      </View>
      <Text
        style={{
          fontFamily: 'Poppins-Regular',
          color: '#CCCCCC',
          fontSize: getResponsiveHeight(13),
          marginTop: getResponsiveHeight(8),
          marginLeft: getResponsiveWidth(27),
        }}
      >
        NOTE: Subquestions will appear for the consumer once the respective option is selected. *
      </Text>
      <View 
        style={{
          height: 1,
          width: getResponsiveHeight(358),
          backgroundColor: '#CCCCCC',
          opacity: 0.6,
          marginTop: getResponsiveHeight(16),
        }}
      />
      <TouchableOpacity
        hitSlop={getResponsiveHeight(10)}
        onPress={() => handleAssignConditional(0)}
        style={{
          width: getResponsiveWidth(358),
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(28),
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            fontFamily: selectedConditional.toggler === 0 ? 'Poppins-SemiBold' : 'Poppins-Regular',
            color: selectedConditional.toggler === 0 ? '#F1F1F1' : '#CCCCCC',
            fontSize: getResponsiveHeight(15),
          }}
        >
          {selectedConditional["radio_0_label"]}
        </Text>
        {selectedConditional.toggler === 0 && <EcoCheck 
          stroke="#93DDFF"
        />}
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleAssignConditional(1)}
        style={{
          width: getResponsiveWidth(358),
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(28),
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            fontFamily: selectedConditional.toggler === 1 ? 'Poppins-SemiBold' : 'Poppins-Regular',
            color: selectedConditional.toggler === 1 ? '#F1F1F1' : '#CCCCCC',
            fontSize: getResponsiveHeight(15),
          }}
        >
          {selectedConditional["radio_1_label"]}
        </Text>
        {selectedConditional.toggler === 1 && <EcoCheck 
          stroke="#93DDFF"
        />}
      </TouchableOpacity>
      <View 
        style={{
          height: getResponsiveHeight(48),
        }}
      />
		</SlideUp>
	)
}

export default AssignConditional	