import { Text, Pressable, TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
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
// import PlantSearch from "../../../../global/elements/PlantSearch"
import Signature from "../../../../global/elements/Signature"
import ConsumerImage from "../../../../global/elements/ConsumerImage"
import MultiLineTextInput from "../../../../global/elements/MultiLineTextInput"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import WildlifeSearch from "../../../../global/elements/WildlifePlantSearch/WildlifeSearch"
import SvgButton from "../../../../../ecoUI/SvgButton"

const Animateditem = memo(({element, useCanvasHelpers, usePreviewHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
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
    optionalQuestions, setOptionalQuestions,
    requiredQuestions, setRequiredQuestions,
    required, setRequired,


    dragY,
    curNodeRef,
    listRef,
    animatedList,

		currentIndex,


    selectedHeight,

		handleSelectElement,
    handleRequirement
	} = usePreviewHelpers

	const {


		styles,
	} = useCanvasHelpers

  const found = listRef.current.find(element.elementID)
  const parent = element.subID ? listRef.current.find(element.subID) : null

  const isSelected = () => {
    if (curNodeRef.current && curNodeRef.current.value.elementID === element.elementID) {
      return true
    } else {
      return false
    }
  }


  const isSelectedValue = useSharedValue(false)

  // const derrivedTop = useDerivedValue(() => {
  //   return getTop()
  // })

  const top = useSharedValue(animatedList.value[element.elementID])

  const moveStyles = useAnimatedStyle(() => ({
    top: withTiming(top.value),
    transform: [
      {translateY: withSpring(isSelectedValue.value ? dragY.value : 0, {overshootClamping: true})},
      {scaleY: 1}
    ]
  }))



  useEffect(() => {
    isSelectedValue.value = isSelected()
    if (isSelected()) return
    top.value = listRef.current.find(element.elementID).top
  }, [updateTop, curNodeRef.current?.top])


  
  

  return (
    <>
    <Animated.View
      key={element.elementID}
      style={[
        {
          position: "absolute",
          zIndex: isSelected() ? 20 : 1,
          left: element.subID ? getResponsiveWidth(16) : 0,
          width: "100%",
          //backgroundColor: 'red',
          transform: [
            {translateY: 0},
            {scaleY: 1}
          ],
        }, 
        moveStyles,
      ]}
    >
      {/* <TouchableOpacity 
        onPressIn={() => handleSelectElement(listRef.current.find(element.elementID), "switch")}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: getResponsiveWidth(324),
          height: "100%",
          zIndex: 10,
          borderColor: invalid && invalidIDX === getPreviewElement().index ? "red" : "#3D97DB",
          borderWidth: 1,
          borderRadius: 4,
        }}
      /> */}
      <TouchableOpacity
        onPressIn={() => handleSelectElement(listRef.current.find(element.elementID), "move")}
        style={{
          position: "absolute",
          top: 0,
          right: element.subID ? getResponsiveWidth(16) : 0,
          zIndex: 100,
          justifyContent: "center",
          alignItems: "center",
          paddingLeft: getResponsiveWidth(14),
          transform: [{translateY: listRef.current.find(element.elementID).height / 2 - 8.5}],
        }}
      >
        <EcoDragBurger />
      </TouchableOpacity>
      {element.addHeight > 5 &&
        <View 
          style={{
            position: "absolute",
            left: -getResponsiveWidth(8),
            top: getResponsiveHeight(17),
            width: 1,
            height: found.height - getResponsiveHeight(17),
            backgroundColor: "black",
          }}
        />
      }
      {element.addHeight > 5 &&
        <View 
          style={{
            position: "absolute",
            top: getResponsiveHeight(17),
            left: -getResponsiveWidth(8),
            width: getResponsiveWidth(8),
            height: 1,
            backgroundColor: "black",
          }}
        />
      }
      {element.subID &&
        <View 
          style={{
            position: "absolute",
            left: -getResponsiveWidth(24),
            top: -found.height / 2 - getResponsiveHeight(8),
            width: 1,
            height: found.height + getResponsiveHeight(8),
            backgroundColor: "black",
          }}
        />
      }
      {element.subID &&
        <View 
          style={{
            position: "absolute",
            top: found.height / 2,
            left: -getResponsiveWidth(24),
            width: getResponsiveWidth(24),
            height: 1,
            backgroundColor: "black",
          }}
        />
      }
    <View>
      <Pressable
        style={{
          position: "relative",
          justifyContent: "center",
          alignItems: element.elementType === "text" || !element.cellID ? "flex-start" : "center",
          width: element.subID ? getResponsiveHeight(307) : getResponsiveWidth(324),
          borderColor: parent && parent.value.toggler !== null && parent.value.toggler !== undefined ? "#6DC93C" : "rgba(177, 177, 177, 0.72)",
          borderWidth: element.subID || element.addHeight > 5 ? 1 : 0,
          borderWidth: element.cellID ? 1 : 0,
          borderColor: "rgba(154, 154, 154, 0.75)",
          paddingVertical: element.cellID  ? getResponsiveHeight(1) : 0,
          //paddingLeft: element.elementType === "text" ? getResponsiveHeight(16) : 0,
          //backgroundColor: element.cellID && element.elementType === "text" ? "#D9D9D9" : "#F1F1F1",
          //backgroundColor: 'blue'
        }}
      >
        {element.elementType === "text" && <TextComponent element={element} />}
        {element.elementType === "singleLineText" && <SingleLineInput element={element}  />}
        {element.elementType === "image" && <ImageComponent element={element}  />}
        {element.elementType === "checkBox" && <Checkbox element={element}  />}
        {element.elementType === "radio" && <Radio element={element}  />}
        {element.elementType === "drawing" && <Drawing element={element}  />}
        {element.elementType === "slider" && <Slider element={element} />}
        {element.elementType === "longitudeLatitude" && <LongitudeLatitude element={element} />}
        {element.elementType === "timestamp" && <Timestamp element={element} />}
        {element.elementType === "date" && <Date element={element} />}
        {element.elementType === 'temperature' && <Temperature element={element} />}
        {element.elementType === 'windSpeed' && <WindSpeed element={element} />}
        {element.elementType === 'windDirection' && <WindDirection element={element} />}
        {element.elementType === 'precipitation' && <Precipitation element={element} />}
        {element.elementType === 'cloudCover' && <CloudCover element={element} />}
        {element.elementType === 'humidity' && <Humidity element={element} />}
        {element.elementType === 'address' && <Address element={element} />}
        {element.elementType === 'map' && <Map element={element} />}
        {element.elementType === 'wildlifeSearch' && <WildlifeSearch element={element} />}
        {/* {element.elementType === 'plantSearch' && <PlantSearch element={element} />} */}
        {element.elementType === 'signature' && <Signature element={element} />}
        {element.elementType === 'consumerImage' && <ConsumerImage element={element} />}
        {element.elementType === 'multiLineText' && <MultiLineTextInput element={element} />}
        <View 
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 100,
          }}
        />
        {element.addHeight > 5 &&
          <SvgButton
            onPress={() => {setSelectedConditional(found.value); setShowAssignConditional(true)}}
            style={{
              position: "absolute",
              top: (found.height / 2) - getResponsiveHeight(10.5),
              right: getResponsiveWidth(19),
              zIndex: 102,
            }}
          >
            <EcoEdit 
              height={getResponsiveHeight(21)}
              width={getResponsiveHeight(21)}
            />
          </SvgButton>
        }
      </Pressable>
      
      {element.elementType !== "text" &&
        <View style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          marginTop: getResponsiveHeight(16),
        }}>
          <Text style={{
            fontSize: getResponsiveHeight(13),
            color: '#171717',
            fontFamily: 'Inter-Regular',
            marginRight: getResponsiveWidth(8),
          }}>
            Required
          </Text>

          <TouchableOpacity
            onPress={() => {handleRequirement(element)}}
            style={{
              height: getResponsiveHeight(16),
              width: getResponsiveWidth(28),
              backgroundColor: listRef.current.find(element.elementID)?.value.required ? '#76B1CC' : '#c2c2c2',
              borderWidth: 2,
              borderColor: element.required ? '#76B1CC' : '#c2c2c2',
              borderRadius: 25,
              justifyContent: 'center',
              alignItems: element.required ? 'flex-end' : 'flex-start',
              paddingHorizontal: getResponsiveWidth(2),
            }}
          >
            <View
              style={{
                height: getResponsiveHeight(8),
                width: getResponsiveWidth(8),
                backgroundColor: '#F1F1F1',
                borderWidth: 2,
                borderColor: '#F1F1F1',
                borderRadius: 25,
              }}
            />
          </TouchableOpacity>
        </View>
      }
      </View>
    </Animated.View>
    </>
  )
})

export default Animateditem;