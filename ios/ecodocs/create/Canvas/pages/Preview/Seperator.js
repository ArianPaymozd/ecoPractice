import { Text, TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import EcoSeparatorArrow from "../../../../assets/icons/EcoSeparatorArrow.svg"
import { memo, useEffect } from "react"
import { useGlobalState } from "../../../../Context"

const Seperator = memo(({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceWidth
  } = useUniversalState()

  const {
    previewElements,
  } = useGlobalState()

	const {
		selectedElement, setSelectedElement,
    elementInfo, setElementInfo,  
    invalid, setInvalid,
    invalidIDX, setInvalidIDX,
    shownSeperators, setShownSeperators,
    seperatorInfo, setSeperatorInfo,
    seperatorUpdate,


    dragY,


		currentIndex,


    selectedHeight,

		handleSelectElement,
    handleBlockUp,
    handleBlockDown,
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
    const ordered = [...previewElements].sort((a, b) => a.index - b.index)
    const index = parseInt(getPreviewElement().index)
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
        return acc
      } else {
        return acc
        + elementInfo[el.elementID].height
        + (idx + 1 * getResponsiveHeight(4))
        + (shownSeperators[el.elementID] ? getResponsiveHeight(92) : 0)
      }
    }, getResponsiveHeight(4))
    return top + getResponsiveHeight(18)
  }

  const getPreviewElement = () => {
    return previewElements.find(el => el.elementID === element.elementID)
  }

  const top = useSharedValue(getTop())
  const isSelectedValue = useSharedValue(false)

  const moveStyles = useAnimatedStyle(() => ({
    top: withTiming(top.value),
  }))

  useEffect(() => {
    top.value = getTop()
    
  }, [seperatorUpdate])


  
  
  

  return (
    <Animated.View
      key={element.elementID}
      style={[
        {
          position: elementInfo[element.elementID] ? "absolute" : "relative",
          zIndex: -1,
          width: getResponsiveWidth(359),
          alignItems: 'center',
          height: getResponsiveHeight(shownSeperators[element.elementID] ? 52 : 0),
          marginTop: getResponsiveHeight(elementInfo[element.elementID] ? 0 : 4),
          transform: [
            {translateY: 0},
            {scaleY: 1}
          ],
          overflow: "hidden",
        }, 
        moveStyles,
      ]}
    >
      <TouchableOpacity
        onPress={() => {handleBlockDown(getPreviewElement())}}
      >
        <EcoSeparatorArrow height={getResponsiveHeight(10)} width={getResponsiveWidth(17)} />
      </TouchableOpacity>
      <View 
        style={{
          height: 2,
          width: getResponsiveWidth(359),
          backgroundColor: "rgba(185, 185, 185, 0.85)",
          marginVertical: getResponsiveHeight(16),
        }}
      />
      <TouchableOpacity
        style={{
          transform: [{rotate: "180deg"}],
        }}
        onPress={() => {handleBlockUp(getPreviewElement())}}
      >
        <EcoSeparatorArrow height={getResponsiveHeight(10)} width={getResponsiveWidth(17)} />
      </TouchableOpacity>
    </Animated.View>
  )
})

export default Seperator;