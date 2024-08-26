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
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";


const FindAndReplace = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowFindAndReplace,
    replacingText, setReplacingText,
    findText, setFindText,


    styles,
  } = useModalHelpers


  return (
    <KeyboardAvoidingView
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        // justifyContent: 'center',
        // alignItems: 'center',
        // backgroundColor: 'rgba(0,0,0,0.83)',
        zIndex: 35,
      }}
    >
      <View style={{
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 25,
      }}>
        <TouchableOpacity
          onPress={() => setShowFindAndReplace(false)}
          style={{ marginTop: getResponsiveHeight(76) }}
        >
          <EcoX />
        </TouchableOpacity>
      </View>

      <SlideUp zIndex={25} background={false}  offset={0}>
        <View style={{
          paddingHorizontal: getResponsiveWidth(16),
        }}>
          <View style={{
            marginTop: getResponsiveHeight(16),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TextInput
              placeholder="Find"
              placeholderTextColor= '#cccccc'
              value={findText}
              onChangeText={setFindText}
              style={{
                ...styles.findReplaceBox, 
                width: getResponsiveWidth(282),
                paddingVertical: getResponsiveHeight(8),
                paddingHorizontal: getResponsiveWidth(12),
              }}
              numberOfLines={1}
            />
            <TouchableOpacity 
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
            </TouchableOpacity>
          </View>
          <View style={{
            marginTop: getResponsiveHeight(12),
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: getResponsiveHeight(16),
            justifyContent: 'space-between',
          }}>
            <TextInput
              placeholder="Replace with"
              placeholderTextColor= '#cccccc'
              value={replacingText}
              onChangeText={setReplacingText}
              style={{
                ...styles.findReplaceBox,
                width: getResponsiveWidth(192),
                paddingVertical: getResponsiveHeight(8),
                paddingHorizontal: getResponsiveWidth(12),
              }}
              numberOfLines={1}
            />
            <TouchableOpacity style={{
              ...styles.findReplaceBox,
              borderRadius: 4,
              paddingVertical: getResponsiveHeight(8),
              width: getResponsiveWidth(93),
              alignItems: 'center',
            }}>
              <Text style={{
                fontFamily: 'Inter-Regular',
                fontSize: getResponsiveHeight(14),
                color: '#ededed',
              }}>
                Replace
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={{
              ...styles.findReplaceBox,
              borderRadius: 4,
              paddingVertical: getResponsiveHeight(8),
              width: getResponsiveWidth(57),
              alignItems: 'center',
            }}>
              <Text style={{
                fontFamily: 'Inter-Regular',
                fontSize: getResponsiveHeight(14),
                color: '#ededed',
              }}>
                All
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </SlideUp>
    </KeyboardAvoidingView>
  )
}

export default FindAndReplace