import { TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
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
import WildlifeSearch from "../../../../global/elements/WildlifeSearch"
import { useGlobalState } from "../../../../Context"
import Slider from "../../../../global/elements/Slider/Slider"
import Address from "../../../../global/elements/Address"
import Radio from "../../../../global/elements/Radio"
import Map from "../../../../global/elements/Map"
// import PlantSearch from "../../../../global/elements/PlantSearch"
import Signature from "../../../../global/elements/Signature"
import ConsumerImage from "../../../../global/elements/ConsumerImage"
import MultiLineTextInput from "../../../../global/elements/MultiLineTextInput"

const Animateditem = memo(({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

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


    dragY,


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
    if (selectedElement && selectedElement.elementID === element.elementID) {
      return true
    } else {
      return false
    }
  }

  const getTop = () => {
    if (!elementInfo[element.elementID]) {
      return 0
    }
    const ordered = previewElements.sort((a, b) => a.index - b.index)
    const index = ordered.findIndex(el => el.elementID === element.elementID)
    // const beforeSeperators = ordered
    // .slice(0, index)
    // .reduce((acc, el, idx) => 
    //   acc 
    //   + elementInfo[`SEPERATOR_${el.elementID}`] ? elementInfo[`SEPERATOR_${el.elementID}`].height : 0 
    //   + elementInfo[`SEPERATOR_${el.elementID}`] && elementInfo[`SEPERATOR_${el.elementID}`].height > 0 ? (idx + 1 * getResponsiveHeight(4)) : 0
    //   ,getResponsiveHeight(4)
    // )
    // console.log("BEFORE SEPERATORS", beforeSeperators)
    // const top = ordered
    // .slice(0, index)
    // .reduce((acc, el, idx) => 
    //   acc 
    //   + elementInfo[el.elementID]?.height 
    //   + (idx + 1 * getResponsiveHeight(4)) 
    //   ,getResponsiveHeight(4)
    // )
    const top = ordered
    .slice(0, index + 1)
    .reduce((acc, el, idx) => {
      if (idx === index) {
        if (shownSeperators[el.elementID]) {
          return acc + getResponsiveHeight(92)
        }
        return acc
      } else {
        return acc
        + elementInfo[el.elementID].height
        + (idx + 1 * getResponsiveHeight(4))
        + (shownSeperators[el.elementID] ? getResponsiveHeight(92) : 0)
      }
    }, getResponsiveHeight(4))

    // let top = getResponsiveHeight(4)
    // for (let i = 0; i <= index; i++) {
    //   if (i === index) {
    //     if (seperatorInfo[ordered[i].elementID]) {
    //       top += seperatorInfo[ordered[i].elementID].height
    //     }
    //     continue
    //   }
    //   if (!elementInfo[ordered[i].elementID]) continue
    //   top += elementInfo[ordered[i].elementID].height 
    //   top += (i + 1 * getResponsiveHeight(4))
    //   if (seperatorInfo[ordered[i].elementID]) {
    //     top += seperatorInfo[ordered[i].elementID].height
    //   }
    // }
    return top
  }

  const getPreviewElement = () => {
    return previewElements.find(el => el.elementID === element.elementID)
  }

  const top = useSharedValue(getTop())
  const isSelectedValue = useSharedValue(false)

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
    top.value = getTop()
  }, [JSON.stringify(previewElements), JSON.stringify(elementInfo), JSON.stringify(selectedElement), JSON.stringify(shownSeperators)])


  
  
  

  return (
    <Animated.View
      key={element.elementID}
      style={[
        {
          position: elementInfo[element.elementID] ? "absolute" : "relative",
          zIndex: isSelected() ? 20 : 1,
          width: "100%",
          marginTop: getResponsiveHeight(elementInfo[element.elementID] ? 0 : 4),
          transform: [
            {translateY: 0},
            {scaleY: 1}
          ],
        }, 
        moveStyles,
      ]}
      onLayout={(event) => {
        if (selectedElement) return
        const {height, y} = event.nativeEvent.layout
        if (elementInfo[element.elementID]) return
        setElementInfo(prev => ({
          ...prev,
          [element.elementID]: {
            elementID: element.elementID,
            height,
            y,
          }
        }))
      }}
    >
      <TouchableOpacity 
        onPressIn={() => handleSelectElement(getPreviewElement(), "switch")}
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
      />
      <TouchableOpacity
        onPressIn={() => handleSelectElement(getPreviewElement(), "move")}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          zIndex: 10,
          justifyContent: "center",
          alignItems: "center",
          paddingLeft: getResponsiveWidth(14),
        }}
      >
        <EcoDragBurger />
      </TouchableOpacity>
      <View
        style={{
          pointerEvents: "none",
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
      </View>
    </Animated.View>
  )
})

export default Animateditem;