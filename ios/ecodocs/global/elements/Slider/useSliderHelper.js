import { Gesture } from "react-native-gesture-handler";
import { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { useState } from "react";
import { useUniversalState } from "../../../../Context";

const useSliderHelpers = (element, handler) => {

  // CONTEXT VALUES
  const {
		getResponsiveWidth,
	} = useUniversalState()
  
  
  // STATE VALUES
	const [sliding, setSliding] = useState(false)
  const [sliderStart, setSliderStart] = useState(element.position === undefined ? (getResponsiveWidth(358)/2) - getResponsiveWidth(28) : element.position)
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  const dragX = useSharedValue(0)

	const dragStyles = useAnimatedStyle(() => ({
		transform: [{ translateX: dragX.value }],
	}))
  
  const drag = Gesture.Pan()
	.minDistance(1)
	.onUpdate((event) => {
		if (!sliding) return
		const { translationX } = event
		dragX.value = translationX
	})
	.onEnd((event) => {
		if (!sliding) return
		const { translationX } = event
		const tickValues = Array(11).fill(0).map((value, idx) => {
			return getResponsiveWidth((358) / 10) * idx
		})

		const ballPosition = (translationX + sliderStart) + getResponsiveWidth(10)

		let closest = Infinity
		let snapPosition = 0
		let snapIndex = 0

		for (const i in tickValues) {
			const tick = tickValues[i]
			const distance = Math.abs(tick - ballPosition)
			if (distance < closest) {
				closest = distance
				snapPosition = tick
				snapIndex = i
			}
		}
		const maxValue = element.maxValue === undefined ? 10 : element.maxValue
		const value = snapIndex === 0 ? 0 : (snapIndex / 10) * maxValue
		setSliderStart(snapPosition - getResponsiveWidth(10))
		dragX.value = 0

		handler(element.elementID, value, snapPosition - getResponsiveWidth(10))
		setSliding(false)
	})
	.runOnJS(true)
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS


  
  
  
  
      return {
				sliding, setSliding,
				sliderStart, setSliderStart,


				drag,
				dragStyles,
      }
  }
  
  export default useSliderHelpers;