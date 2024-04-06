import { View } from "react-native"
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import Animated, { cancelAnimation, runOnJS, useAnimatedStyle, useSharedValue, withRepeat, withSpring, withTiming } from "react-native-reanimated"
import { useUniversalState } from "./Context"
import { useState } from "react"
import EcoLoading from './assets/EcoLoading.svg';
import EcoDownRefresh from './assets/EcoDownRefresh.svg';


const RefreshContainer = ({children, onRefresh}) => {
    const {deviceHeight, deviceWidth} = useUniversalState()
    const [refreshing, setRefreshing] = useState(false)
    const [showArrow, setShowArrow] = useState(true)
    const initialY = useSharedValue(0)
    const translateY = useSharedValue(0)
    const loaderRotation = useSharedValue(0)
    const arrowScale = useSharedValue(0)
    const arrowRotation = useSharedValue(0)


    const handleRefresh = async () => {
        setShowArrow(false)
        setRefreshing(true)
        arrowRotation.value = 0
        loaderRotation.value = 0
        loaderRotation.value = withRepeat(withTiming(360, { duration: 2000 }), -1, false)
        await onRefresh()
        translateY.value = withSpring(0, { mass: 4, damping: 1000, stiffness: 2000 })
        cancelAnimation(loaderRotation)
        setRefreshing(false)
    }

    const refreshGesture = Gesture.Pan()
    .onStart((e) => {
        initialY.value = e.y
        runOnJS(setShowArrow)(true)
    })
    .onChange((e) => {
        const difference = e.y - initialY.value
        if (difference > 0 && difference < 130) {
            arrowScale.value = withSpring(difference / 125, { mass: 4, damping: 1000, stiffness: 2000 })
            translateY.value = withSpring(difference, { mass: 4, damping: 1000, stiffness: 2000 })
            if (difference > 125) {
                arrowRotation.value = withSpring(180, { mass: 4, damping: 1000, stiffness: 2000 })
            }
        }
    })
    .onEnd(() => {
        if (translateY.value > 125) {
            translateY.value = withSpring(100, { mass: 4, damping: 1000, stiffness: 2000 })
            runOnJS(handleRefresh)()
        } else {
            translateY.value = withSpring(0, { mass: 4, damping: 1000, stiffness: 2000 })
        }
    })

    const animatedStyles = useAnimatedStyle(() => ({
        transform: [
          { translateY: translateY.value },
        ],
      }))


    const loaderStyles = useAnimatedStyle(() => ({
        transform: [
          { rotate: `${loaderRotation.value}deg` },
        ],
      }))

    const arrowStyles = useAnimatedStyle(() => ({
        transform: [
          { scaleY: arrowScale.value },
          { rotate: `${arrowRotation.value}deg` }
        ],
        transformOrigin: 'top',
    }))
    return (
        <GestureHandlerRootView>
            <GestureDetector gesture={refreshGesture}>
                <View
                    style={{
                        height: deviceHeight,
                        width: deviceWidth,
                        top: 0,
                        left: 0,
                        position: 'absolute',
                        backgroundColor: 'rgba(0,0,0,0.4)',
                    }}
                >
                    <View
                    style={{
                        height: 120,
                        width: deviceWidth,
                        top: 0,
                        left: 0,
                        position: 'absolute',
                        backgroundColor: 'rgba(0,0,0,0.4)',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                        {refreshing && <Animated.View style={loaderStyles}>
                            <EcoLoading />
                        </Animated.View>}
                        {showArrow &&  <Animated.View style={arrowStyles}>
                            <EcoDownRefresh />
                        </Animated.View>}
                    </View>
                    <Animated.View style={[
                        {
                            height: deviceHeight,
                            width: deviceWidth,
                            top: 0,
                            left: 0,
                            position: 'absolute',
                            backgroundColor: '#1E1E1E',
                        },
                        animatedStyles
                    ]}
                    >
                        {children}
                    </Animated.View>
                </View>
            </GestureDetector>
        </GestureHandlerRootView>
    )
}

export default RefreshContainer