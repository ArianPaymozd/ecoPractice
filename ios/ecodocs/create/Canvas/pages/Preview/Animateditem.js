import { Pressable, TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import { memo, useEffect } from "react"
import Seperator from "./Seperator"
import Checkbox from "../../../../global/elements/Checkbox"
import Drawing from "../../../../global/elements/Drawing"
import ImageComponent from "../../../../global/elements/Image"
import Date from "../../../../global/elements/Date"
import LongitudeLatitude from "../../../../global/elements/LongitudeLatitude"
import Timestamp from "../../../../global/elements/Timestamp"
import Temperature from "../../../../global/elements/Temperature"
import Precipitation from "../../../../global/elements/Precipitation"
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

const Animateditem = memo(({element, useCanvasHelpers, usePreviewHelpers}) => {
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
    updateTop,


    dragY,
    curNodeRef,
    listRef,
    animatedList,

		currentIndex,


    selectedHeight,

		handleSelectElement,
	} = usePreviewHelpers

  const {
    previewElements, setPreviewElements,
  } = useGlobalState()

	const {


		styles,
	} = useCanvasHelpers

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
          width: "100%",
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
          right: 0,
          zIndex: 100,
          justifyContent: "center",
          alignItems: "center",
          paddingLeft: getResponsiveWidth(14),
          transform: [{translateY: listRef.current.find(element.elementID).height / 2 - 8.5}],
        }}
      >
        <EcoDragBurger />
      </TouchableOpacity>
      <Pressable
        style={{
          pointerEvents: "none",
          position: "relative",
          width: getResponsiveWidth(342) - 22,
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
            zIndex: 100
          }}
        />
      </Pressable>
    </Animated.View>
    </>
  )
})

export default Animateditem;