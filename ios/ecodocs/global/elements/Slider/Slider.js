import { Text, TextInput, View, TouchableOpacity } from "react-native"
import EcoSlider from "../../../assets/icons/EcoSlider.svg"
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import useSliderHelpers from "./useSliderHelper"


const Slider = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

	const helpers = useSliderHelpers(element, handler)

	const {
		sliding, setSliding,
		sliderStart, setSliderStart,


		drag,
		dragStyles,
	} = helpers

	const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)

  return (
    <GestureHandlerRootView
      style={{
        width: "100%",
				height: getResponsiveHeight(50),
      }}
    >
			<GestureDetector
			 gesture={drag}
			>
				<View style={{
					position: 'relative',
					justifyContent: 'center',
					alignItems: 'center',
					height: '100%',
				}}>
					<View 
						style={{
							backgroundColor: 'black',
							width: '100%',
							height: 1,
						}}
					/>
					{Array(11).fill(0).map((value, idx) => {
						const tickWidth = getResponsiveWidth(358) / 10
						return (
							<View
								style={{
									position: 'absolute',
									top: 17.5, 
									left: tickWidth * idx,
									width: 1,
									height: '30%',
									backgroundColor: 'black',
								}}
							/>
						)
					})}
					<AnimatedTouchable
						onPressIn={() => setSliding(true)}
						style={[{
							position: 'absolute',
							borderRadius: 999,
							backgroundColor: "#76B1CC",
							height: getResponsiveHeight(20),
							width: getResponsiveHeight(20),
							left: sliderStart,
						}, dragStyles]}
					/>
				</View>
			</GestureDetector>	
    </GestureHandlerRootView>
  )
}

export default Slider