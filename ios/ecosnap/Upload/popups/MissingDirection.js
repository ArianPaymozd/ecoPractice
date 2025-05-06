import { Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../Context";
import { useGlobalState } from "../../Context";
import EcoButton from "../../../ecoUI/EcoButton";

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
          backgroundColor: "#171717",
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
            justifyContent: 'space-between',
          }}
        >
          <EcoButton 
            subtext={'Back'}
            borderColor='#707070'
            border={true}
            onPress={() => {
              clearPhotos();
              setShowMissingDirectionPopup(false);
            }}
          />
          <EcoButton 
            subtext={'Continue'}
            color={'#76B1CC'}
            onPress={() => {
              setUploadState('manual');
              setShowMissingDirectionPopup(false);
            }}
          />
        </View>
      </View>
    </View>
  );
}

export default MissingDirection;