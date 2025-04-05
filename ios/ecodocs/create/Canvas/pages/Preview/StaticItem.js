import { TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import { memo, useEffect } from "react"
import Seperator from "./Seperator"
import Radio from "../../../../global/elements/Radio"
import Checkbox from "../../../../global/elements/Checkbox"
import Drawing from "../../../../global/elements/Drawing"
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
import Map from "../../../../global/elements/Map"
// import PlantSearch from "../../../../global/elements/PlantSearch"
import Signature from "../../../../global/elements/Signature"
import ConsumerImage from "../../../../global/elements/ConsumerImage"
import MultiLineTextInput from "../../../../global/elements/MultiLineTextInput"
import ImageComponent from "../../../../global/elements/Image"
import WildlifeSearch from "../../../../global/elements/WildlifePlantSearch/WildlifeSearch"

const StaticItem = memo(({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState()

  const {
    previewElements,
  } = useGlobalState()

  const {
    selectedElement, setSelectedElement,
    elementInfo, setElementInfo,  
    invalid, setInvalid,
    invalidIDX, setInvalidIDX,
    seperatorInfo, setSeperatorInfo,
    shownSeperators, setShownSeperators,
    setShowWildlifeSearch,
    checkedItems,
    heightsFound, setHeightsFound,
    display,

    dragY,
    listRef,

    currentIndex,

    selectedHeight,

    handleSelectElement,
  } = usePreviewHelpers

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
        // if (shownSeperators[el.elementID]) {
        //   return acc + getResponsiveHeight(92)
        // }
        return acc
      } else {
        return acc
        + elementInfo[el.elementID].height
        + (idx + 1 * getResponsiveHeight(4))
        + (shownSeperators[el.elementID] ? 0 : 0)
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
    <View
      key={element.elementID}
      style={[
        {
          position: "relative",
          zIndex: 1,
          width: "100%",
          marginTop: getResponsiveHeight(elementInfo[element.elementID] ? 0 : 4),
          transform: [
            {translateY: 0},
            {scaleY: 1}
          ],
          marginBottom: isTablet && element.elementType !== 'text' ? getResponsiveTabletHeight(48) : element.elementType !== 'text' ? getResponsiveHeight(28) : getResponsiveHeight(8),
          paddingHorizontal: isTablet ? getResponsiveTabletWidth(117) : getResponsiveWidth(0),
        }, 
      ]}
      onLayout={(event) => {
        if (selectedElement || Object.keys(heightsFound).length === display.length) return
        const {height, y} = event.nativeEvent.layout
        const info = listRef.current.find(element.elementID)
        if (info.height) return
        listRef.current.addHeight(element.elementID, height)
      }}
    >
    {element.elementType === "text" && <TextComponent element={element} />}
    {element.elementType === "singleLineText" && <SingleLineInput element={element}  />}
    {element.elementType === "checkBox" && <Checkbox element={element}  />}
    {element.elementType === "drawing" && <Drawing element={element}  />}
    {element.elementType === 'image' && <ImageComponent element={element} />}
    {element.elementType === 'radio' && <Radio element={element} />}  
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
    {element.elementType === 'wildlifeSearch' && <WildlifeSearch element={element} checkedItems={checkedItems} onPress={() => {setShowWildlifeSearch(true)}} />}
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
    </View>
  )
})

export default StaticItem;
