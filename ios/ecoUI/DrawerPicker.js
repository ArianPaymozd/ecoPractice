import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeInLeft, FadeOut, SlideInDown, SlideOutDown, FadeInRight, SlideInLeft, SlideInRight, SlideOutLeft, SlideOutRight} from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import EcoBackArrow from '../assets/EcoBackArrow.svg';
import { ScrollView } from 'react-native-gesture-handler';

const DrawerPicker = ({ 
  children, 
  isLeft=true, 
  width=396, 
  toggler, 
  hasTitle=true,
  title='',
  zIndex=99999,
  items,
  set,
  auto=true,
  buttonSubtext='',

}) => {
  const [selectedOption, setSelectedOption] = useState(null);

  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight,
  } = useUniversalState();

  useEffect(() => {
    setSelectedOption(selected);
  }, [selected]);
  
  return ( 
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: deviceWidth,
        height: deviceHeight,
        zIndex: zIndex,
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
        }}
      >
        <Pressable style={{ width: '100%', height: '100%' }} onPress={() => toggler(false)}></Pressable>
      </Animated.View>
      <Animated.View
        entering={isLeft ? SlideInLeft : SlideInRight}
        exiting={isLeft ? SlideOutLeft : SlideOutRight}
        style={{
          width: getResponsiveTabletWidth(width),
          backgroundColor: '#1e1e1e',
          borderTopLeftRadius: isLeft ? 0 : 5,
					borderTopRightRadius: isLeft ? 5 : 0,
					borderBottomLeftRadius: isLeft ? 0 : 5,
					borderBottomRightRadius: isLeft ? 5 : 0,
          //paddingHorizontal: getResponsiveTabletWidth(24),
          flexDirection: 'column',
          paddingVertical: getResponsiveTabletHeight(40),
          height: deviceHeight,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: hasTitle ? getResponsiveTabletHeight(40) : 0,
            paddingBottom: hasTitle ? getResponsiveTabletHeight(16) : 0,
            borderBottomWidth: hasTitle ? 1 : 0,
            borderBottomColor: hasTitle ? 'rgba(204,204,204,0.55)' : 'transparent',
            justifyContent: 'space-between',
          }}
        >
          <View style={{
            flexDirection: 'row',
          }}>
            <TouchableOpacity 
              onPress={() => toggler(false)}
              style={{marginLeft: getResponsiveTabletWidth(24)}}
            >
              <EcoBackArrow
                width={getResponsiveTabletWidth(20)}
                height={getResponsiveTabletHeight(20)}
              />
            </TouchableOpacity>

            {hasTitle && (
              <Text
                style={{
                  color: '#f1f1f1',
                  fontSize: getResponsiveTabletHeight(20),
                  fontFamily: 'Poppins-SemiBold',
                  marginLeft: getResponsiveTabletWidth(24),
                }}
                numberOfLines={1}
              >
                {title}
              </Text>
            )}
          </View>

          {auto && 
            <TouchableOpacity 
              onPress={() => {
                set(selectedOption);
                toggler(false);
              }}
            >
              <Text
                style={{
                  color: '#76b1cc',
                  fontSize: getResponsiveTabletHeight(16),
                  fontFamily: 'Poppins-SemiBold',
                }}
              >
                {buttonSubtext}
              </Text>
            </TouchableOpacity>
          }
        </View>

        <ScrollView style={{
          width:deviceWidth,
          height: deviceHeight,
          
        }}>

        </ScrollView>

        <View>
          {children}
        </View>
      </Animated.View>
    </View>
  );
};

export default DrawerPicker;