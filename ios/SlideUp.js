import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native"
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated"
import { useUniversalState } from "./Context"


const SlideUp = ({children, toggler, zIndex = 999999999999, padding = false, avoid = true, offset = -100}) => {
    const {deviceHeight, deviceWidth, getResponsiveWidth, getResponsiveHeight} = useUniversalState()
    return (
        <>
            {avoid ? <KeyboardAvoidingView
                keyboardVerticalOffset={Platform.OS === "ios" ? getResponsiveHeight(offset) : 0}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: deviceWidth,
                    height: deviceHeight,
                    zIndex: zIndex,
                    justifyContent: 'flex-end',
                }}
            >
                <Animated.View
                    entering={FadeIn}
                    exiting={FadeOut}
                    style={{ 
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: deviceWidth,
                        height: deviceHeight,
                        backgroundColor: 'rgba(0,0,0,0.83)', 
                        zIndex: zIndex - 1, 
                    }}
                >
                    <Pressable style={{ width: '100%', height: '100%' }} onPress={() => toggler(false)}></Pressable>
                </Animated.View>
                <Animated.View
                    entering={SlideInDown}
                    exiting={SlideOutDown}
                    style={{
                        width: deviceWidth,
                        zIndex: zIndex,
                        backgroundColor: '#1e1e1e',
                        borderTopLeftRadius: 24,
                        borderTopRightRadius: 24,
                        paddingHorizontal: padding ? getResponsiveWidth(16) : 0,
                    }}
                >
                    {children}
                </Animated.View>
            </KeyboardAvoidingView> : 
            <View
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: deviceWidth,
                    height: deviceHeight,
                    zIndex: zIndex,
                    justifyContent: 'flex-end',
                }}
            >
                <Animated.View
                    entering={FadeIn}
                    exiting={FadeOut}
                    style={{ 
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: deviceWidth,
                        height: deviceHeight,
                        backgroundColor: 'rgba(0,0,0,0.83)', 
                        zIndex: zIndex - 1, 
                    }}
                >
                    <Pressable style={{ width: '100%', height: '100%' }} onPress={() => toggler(false)}></Pressable>
                </Animated.View>
                <Animated.View
                    entering={SlideInDown}
                    exiting={SlideOutDown}
                    style={{
                        width: deviceWidth,
                        zIndex: zIndex,
                        backgroundColor: '#1e1e1e',
                        borderTopLeftRadius: 24,
                        borderTopRightRadius: 24,
                        paddingHorizontal: padding ? getResponsiveWidth(16) : 0,
                    }}
                >
                    {children}
                </Animated.View>
            </View>}
        </>
    )
}

export default SlideUp