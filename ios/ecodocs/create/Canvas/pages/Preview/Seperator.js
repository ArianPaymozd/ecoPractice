import { Text, TouchableOpacity, View } from "react-native"
import Animated, { StretchInY, StretchOutY, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import TextComponent from "../../../../global/elements/TextComponent"
import SingleLineInput from "../../../../global/elements/SingleLineInput"
import { useUniversalState } from "../../../../../Context"
import EcoDragBurger from "../../../../assets/icons/EcoDragBurger.svg"
import EcoSeparatorArrow from "../../../../assets/icons/EcoSeparatorArrow.svg"
import { memo, useEffect, useState } from "react"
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
    listRef,


		currentIndex,


    selectedHeight,

		handleSelectElement,
    handleBlockUp,
    handleBlockDown,
	} = usePreviewHelpers

	const {


		styles,
	} = useCanvasHelpers

  const [blocks, setBlocks] = useState({})

  useEffect(() => {
    if (!element) return
    let start = element.prev?.value.elementID
    let end = element.prev?.value.elementID
    let start2 = element.value.elementID
    let end2 = element.next ? element.next.value.elementID : element.value.elementID
    let cur = element.prev
    let cur2 = element
    while (cur.prev && cur.value.elementType !== "text") {
      start = cur.prev.value.elementID
      cur = cur.prev
    }
    if (cur.value.elementType === "text") {
      start = cur.value.elementID
    }
    while (cur2.next && cur2.next.value.elementType !== "text") {
      end2 = cur2.next.value.elementID
      cur2 = cur2.next
    }
    setBlocks({
      start,
      end,
      start2,
      end2,
    })
  }, [])

  if (element.top <= 0) return null

  return (
    <Animated.View
      key={element.elementID}
      style={[
        {
          position: "absolute",
          zIndex: -1,
          width: getResponsiveWidth(359),
          alignItems: 'center',
          height: getResponsiveHeight(52),
          top: element.top - getResponsiveHeight(72),
          overflow: "hidden",
        }
      ]}
    >
      <TouchableOpacity
        hitSlop={getResponsiveHeight(10)}
        onPress={() => {handleBlockDown(blocks.start, blocks.end, blocks.start2, blocks.end2)}}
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
        onPress={() => {handleBlockDown(blocks.start, blocks.end, blocks.start2, blocks.end2)}}
      >
        <EcoSeparatorArrow height={getResponsiveHeight(10)} width={getResponsiveWidth(17)} />
      </TouchableOpacity>
    </Animated.View>
  )
})

export default Seperator;