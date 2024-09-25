import { Text, TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../consume/elements/TextComponent"
import SingleLineInput from "../../../../consume/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import EcoSeparatorArrow from "../../../../assets/icons/EcoSeparatorArrow.svg"
import { memo, useEffect } from "react"

const Seperator = memo(({element, idx, useCanvasHelpers, usePreviewHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceWidth
  } = useUniversalState()

	const {
		selectedElement, setSelectedElement,
    elementInfo, setElementInfo,  
    invalid, setInvalid,
    invalidIDX, setInvalidIDX,
    shownSeperators, setShownSeperators,
    seperatorInfo, setSeperatorInfo,


    dragY,


		currentIndex,


    selectedHeight,

		handleSelectElement,
	} = usePreviewHelpers

	const {
		setShowPreviewMode,
		previewElements, setPreviewElements,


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
        return acc
      } else {
        return acc
        + elementInfo[el.elementID].height
        + (idx + 1 * getResponsiveHeight(4))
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
    transform: [
      {translateY: withSpring(isSelectedValue.value ? dragY.value : 0, {overshootClamping: true})},
      {scaleY: 1}
    ]
  }))

  useEffect(() => {
    isSelectedValue.value = isSelected()
    if (isSelected()) return
    top.value = getTop()
  }, [JSON.stringify(previewElements), JSON.stringify(elementInfo), JSON.stringify(selectedElement)])


  
  
  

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
      <EcoSeparatorArrow height={getResponsiveHeight(10)} width={getResponsiveWidth(17)} />
      <View 
        style={{
          height: 2,
          width: getResponsiveWidth(359),
          backgroundColor: "rgba(185, 185, 185, 0.85)",
          marginVertical: getResponsiveHeight(16),
        }}
      />
      <View
        style={{
          transform: [{rotate: "180deg"}],
        }}
      >
      <EcoSeparatorArrow height={getResponsiveHeight(10)} width={getResponsiveWidth(17)} />
      </View>
    </Animated.View>
  )
})

export default Seperator;