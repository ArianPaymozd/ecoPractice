import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput,
  KeyboardAvoidingView,
 } from "react-native"
import EcoCheckWhite from '../../assets/icons/EcoCheckWhite.svg';
import { useUniversalState } from "../../../Context";
import { useGlobalState } from "../../Context";

const SubmitResponse = ({useConsumeHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  const {
    shownPages
  } = useGlobalState()
  const {
    setShowSubmitResponse, 



    handleEditInput,
    handleSave,
    handleShowSubmitResponse,
  } = useConsumeHelpers

  

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.83)',
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <View
        style={{
          backgroundColor: '#1e1e1e',
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(272),
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
          borderRadius: 7,
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontFamily: 'Poppins-SemiBold',
            fontSize: getResponsiveHeight(16),
          }}
        >
          All Done?
        </Text>
        <Text
          style={{
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(13),
            marginTop: getResponsiveHeight(16),
          }}
        >
          You can edit your answers at any time before the due date.
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: getResponsiveHeight(32),
          }}
        >
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              width: getResponsiveHeight(17),
              height: getResponsiveHeight(17),
              backgroundColor: shownPages['show_submit_response'] ? '#76B1CC' : '#1E1E1E',
              borderColor: shownPages['show_submit_response'] ? '#76B1CC' : "#CCCCCC",
              borderWidth: shownPages['show_submit_response'] ? 0 : 1.5,
              borderRadius: 2,
            }}
            onPress={() => handleShowSubmitResponse()}
          >
            {shownPages['show_submit_response'] && <EcoCheckWhite />}
          </TouchableOpacity>
          <Text
            style={{
              color: '#CCCCCC',
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(12.5),
              marginLeft: getResponsiveWidth(8),
            }}
          >
            Don't show again
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(43),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              borderWidth: 1.5,
              borderColor: '#5D5D5D',
              justifyContent: 'center',
              alignItems: 'center'
            }}
            onPress={() => setShowSubmitResponse(false)}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: 'Poppins-Bold',
                fontSize: getResponsiveHeight(14),
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(43),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              backgroundColor: '#76B1CC',
              justifyContent: 'center',
              alignItems: 'center'
            }}
            onPress={() => handleSave()}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: 'Poppins-Bold',
                fontSize: getResponsiveHeight(14),
              }}
            >
              Submit
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default SubmitResponse