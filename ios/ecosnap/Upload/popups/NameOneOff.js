import { Text, TextInput, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import EcoButton from "../../../ecoUI/EcoButton"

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
          <EcoButton 
            subtext={'Back'}
            borderColor='#707070'
            border={true}
            onPress={() => {
              clearPhotos();
              setShowNameOneOff(false);
            }}
          />
          <EcoButton
            subtext='Create'
            disabled={!newStationName.length}
            onPress={() => {
              handleUpload();
            }}
            color= {newStationName.length ? '#76B1CC' : '#3F3F3F'}
            width={getResponsiveWidth(171)}
            textColor={newStationName.length ? '#f1f1f1' : '#727272'}
          />
        </View>
      </View>
    </View>
  )
}

export default NameOneOff