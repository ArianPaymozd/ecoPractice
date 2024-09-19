import { Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../Context";
import { useGlobalState } from "../../Context";

const MissingDirection = ({useUploadHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {setUploadState} = useGlobalState();

  const {
    showMissingDirectionPopup, setShowMissingDirectionPopup,
    


    clearPhotos,
  } = useUploadHelpers;


  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.83)'
      }}
    >
      <View
        style={{
          height: getResponsiveHeight(265),
          width: getResponsiveWidth(358),
          backgroundColor: "#1E1E1E",
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
            fontFamily: 'Poppins-SemiBold',
            color: '#F1F1F1',
            marginTop: getResponsiveHeight(24),
          }}
        >
          Hold on!
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Regular',
            color: '#EDEDED',
            marginTop: getResponsiveHeight(16),
          }}
        >
          Your photos seem to be missing bearing angles. You can proceed to manually uploading your photos, but future uploads will also require manual uploads. Proceed?
        </Text>
        <View
          style={{
            alignItems: 'center',
            marginTop: getResponsiveHeight(52),
            flexDirection: 'row',
          }}
        >
          <TouchableOpacity
            style={{
              width: getResponsiveWidth(155),
              height: getResponsiveHeight(45),
              borderColor: '#707070',
              borderWidth: 1.5,
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => {
              clearPhotos();
              setShowMissingDirectionPopup(false);
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold',
                color: '#F1F1F1',
              }}
            >
              Back
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              width: getResponsiveWidth(155),
              height: getResponsiveHeight(45),
              backgroundColor: '#76B1CC',
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: getResponsiveWidth(16),
            }}
            onPress={() => {
              setUploadState('manual');
              setShowMissingDirectionPopup(false);
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold',
                color: '#F1F1F1',
              }}
            >
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default MissingDirection;