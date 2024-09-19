import { Text, TextInput, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"

const NameOneOff = ({useUploadHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    uploadState,
  } = useGlobalState()

  const {
    newStationName, setNewStationName,
    manualImageObj,
    manualStationObj,
    imageObjectRef,
    stationObjectRef, 
    showNameOneOff, setShowNameOneOff,



    handleNameOneOff,
    handleImgUpload,
    clearPhotos,
  } = useUploadHelpers

  const handleUpload = async () => {
    await handleNameOneOff(true);
    switch (uploadState) {
      case 'auto':
        await handleImgUpload(imageObjectRef.current, stationObjectRef.current, 'auto', true)
        break;
      case 'manual':
        await handleImgUpload(manualImageObj, manualStationObj, 'manual', false)
        break;
      case 'camera':
        await handleImgUpload(manualImageObj, manualStationObj, 'camera', true)
        break;
    }
  }


  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "black",
        zIndex: 35,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(311),
          radius: 7,
          backgroundColor: '#1e1e1e',
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'column',
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
            fontFamily: 'Poppins-Bold',
            color: '#f1f1f1',
            marginTop: getResponsiveHeight(24),
          }}
        >
          One-off
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Regular',
            color: '#CCCCCC',
            marginTop: getResponsiveHeight(16),
          }}
        >
          Enter a name for your one-off photo:
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(12.5),
            fontFamily: 'Poppins-Medium',
            color: '#EDEDED',
            marginTop: getResponsiveHeight(40),
          }}
        >
          Asset Name
        </Text>
        <TextInput 
          style={{
            width: getResponsiveWidth(325),
            height: getResponsiveHeight(33),
            borderBottomColor: '#5d5d5d',
            borderBottomWidth: 1.5,
            marginTop: getResponsiveHeight(16),
            color: '#f1f1f1',
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
          }}
          placeholderTextColor={'#CCCCCC'}
          placeholder="Enter asset name"
          value={newStationName}
          onChangeText={setNewStationName}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: getResponsiveHeight(52),
            width: "100%"
          }}
        >
          <TouchableOpacity
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: getResponsiveWidth(155),
              height: getResponsiveHeight(43),
              borderColor: '#5d5d5d',
              borderWidth: 1.5,
              borderRadius: 29,
            }}
            onPress={() => {
              clearPhotos();
              setShowNameOneOff(false);
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-SemiBold',
                color: '#F1F1F1',
              }}
            >
              Back
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: getResponsiveWidth(155),
              height: getResponsiveHeight(43),
              borderRadius: 29,
              marginLeft: getResponsiveWidth(16),
              backgroundColor: !newStationName.length ? '#3f3f3f' : '#76b1cc',
            }}
            disabled={!newStationName.length}
            onPress={() => {
              handleUpload();
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Medium',
                color: newStationName.length ? "#EDEDED" : '#727272',
              }}
            >
              Create
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default NameOneOff