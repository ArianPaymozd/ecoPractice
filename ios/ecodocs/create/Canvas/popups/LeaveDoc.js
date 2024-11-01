import { 
    Text, 
    TouchableOpacity, 
    View, 
    TextInput,
    KeyboardAvoidingView,
   } from "react-native"
  import { useUniversalState } from "../../../../Context"
  import { useGlobalState } from "../../../Context"
  import EcoCheckWhite from '../../../assets/icons/EcoCheckWhite.svg';
  
  const LeaveDoc = ({useCanvasHelpers}) => {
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
			showLeaveDoc, setShowLeaveDoc,



			handleLeaveCanvas,
			handleSave,

    } = useCanvasHelpers
    
  
    return (
      <View
        style={{
          height: deviceHeight,
          width: deviceWidth,
          // position: 'absolute',
          // top: 0,
          // left: 0,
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
            // height: getResponsiveHeight(294),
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
            Hold on!
          </Text>
          <Text
            style={{
              color: '#CCCCCC',
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(13),
              marginTop: getResponsiveHeight(16),
            }}
          >
            You have unsaved changes! Are you sure you want to leave? Changes you made will not be saved.
          </Text>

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
                paddingVertical: getResponsiveHeight(10),
                width: getResponsiveWidth(155),
                borderRadius: 29,
                borderWidth: 1.5,
                borderColor: '#5D5D5D',
                justifyContent: 'center',
                alignItems: 'center'
              }}
              onPress={() => handleLeaveCanvas()}
            >
              <Text
                style={{
                  color: '#F1F1F1',
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: getResponsiveHeight(13),
                }}
              >
                Exit without saving
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                paddingVertical: getResponsiveHeight(10),
                width: getResponsiveWidth(155),
                borderRadius: 29,
                backgroundColor: '#76B1CC',
                justifyContent: 'center',
                alignItems: 'center'
              }}
              onPress={() => {handleSave(); handleLeaveCanvas()}}
            >
              <Text
                style={{
                  color: '#F1F1F1',
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: getResponsiveHeight(14),
                }}
              >
                Save & Exit
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }
  
  export default LeaveDoc