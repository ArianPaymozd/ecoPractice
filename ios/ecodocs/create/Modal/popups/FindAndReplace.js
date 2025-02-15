import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  KeyboardAvoidingView 
} from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"

import EcoX from '../../../assets/icons/EcoX.svg';
import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useEffect } from "react";
import SvgButton from "../../../../ecoUI/SvgButton";


const FindAndReplace = ({useModalHelpers, setShowModal, useCanvasHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    useKeyboard,
  } = useUniversalState()

  const {
    setShowFindAndReplace,
    replacingText, setReplacingText,
    findText, setFindText,


    handleReplaceText,


    styles,
  } = useModalHelpers

  const { selected, setSelected } = useCanvasHelpers

  const keyboardHeight = useKeyboard()
  const height = useSharedValue(0)

  const heightStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(-height.value) }]
  }))

  useEffect(() => {
    height.value = keyboardHeight
    console.log(selected)
  }, [keyboardHeight])


  return (
    <>
      <View style={{
        marginTop: getResponsiveHeight(76),
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 25,
        backgroundColor: '#1E1E1E',  
        height: getResponsiveHeight(100),
      }}>
        <SvgButton
          onPress={() => setShowModal(false)}
          style={{ 
            alignSelf: 'flex-start',
          }}
        >
          <EcoX />
        </SvgButton>
      </View>

        <Animated.View style={[{
          position: 'absolute',
          bottom: selected && selected?.elementType === "text" ? 75 : 0,
          paddingHorizontal: getResponsiveWidth(16),
          backgroundColor: '#1E1E1E', 
          width: deviceWidth,
        }, heightStyle]}>
          <View style={{
            marginTop: getResponsiveHeight(16),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TextInput
              // placeholder="Find"
              placeholder={JSON.stringify(selected)}
              placeholderTextColor= '#cccccc'
              value={findText}
              onChangeText={setFindText}
              style={{
                ...styles.findReplaceBox, 
                width: getResponsiveWidth(358),
                paddingVertical: getResponsiveHeight(8),
                paddingHorizontal: getResponsiveWidth(12),
                width: getResponsiveHeight(358),
              }}
              numberOfLines={1}
              keyboardAppearance='dark'
            />
            {/* <TouchableOpacity 
              width={getResponsiveWidth(6)} 
              height={getResponsiveHeight(12)}
              style={{ 
                transform: [{ rotate: '270deg' }],
                marginRight: getResponsiveWidth(28),
                marginLeft: getResponsiveWidth(20),
               }}
              >
              <EcoBackArrow />
            </TouchableOpacity>

            <TouchableOpacity 
              width={getResponsiveWidth(6)} 
              height={getResponsiveHeight(12)}
              style={{ transform: [{ rotate: '90deg' }] }}
              >
              <EcoBackArrow />
            </TouchableOpacity> */}
          </View>
          <View style={{
            marginTop: getResponsiveHeight(12),
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: getResponsiveHeight(16),
          }}>
            <TextInput
              placeholder="Replace with"
              placeholderTextColor= '#cccccc'
              value={replacingText}
              onChangeText={setReplacingText}
              style={{
                ...styles.findReplaceBox,
                width: getResponsiveWidth(258),
                paddingVertical: getResponsiveHeight(8),
                paddingHorizontal: getResponsiveWidth(12),
                marginRight: getResponsiveWidth(8),
              }}
              numberOfLines={1}
              keyboardAppearance='dark'
            />
            <TouchableOpacity 
              style={{
                ...styles.findReplaceBox,
                borderRadius: 4,
                paddingVertical: getResponsiveHeight(8),
                width: getResponsiveWidth(93),
                alignItems: 'center',
                marginRight: getResponsiveWidth(8),
              }}
              onPress={() => handleReplaceText()}
            >
              <Text style={{
                fontFamily: 'Inter-Regular',
                fontSize: getResponsiveHeight(14),
                color: '#ededed',
              }}>
                Replace
              </Text>
            </TouchableOpacity>
            {/* <TouchableOpacity 
              style={{
                ...styles.findReplaceBox,
                borderRadius: 4,
                paddingVertical: getResponsiveHeight(8),
                width: getResponsiveWidth(57),
                alignItems: 'center',
              }}
              
            >
              <Text style={{
                fontFamily: 'Inter-Regular',
                fontSize: getResponsiveHeight(14),
                color: '#ededed',
              }}>
                All
              </Text>
            </TouchableOpacity> */}
          </View>
        </Animated.View>
    </>
  )
}

export default FindAndReplace