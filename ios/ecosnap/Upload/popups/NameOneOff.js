import { Text, TextInput, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import EcoButton from "../../../ecoUI/EcoButton"
import PopupInputVer from "../../../ecoUI/PopupInputVer"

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
    <PopupInputVer
      title='One-off'
      subtext='Enter a name for your one-off photo:'
      placeholder='Enter one-off name'
      value={newStationName}
      onChangeText={setNewStationName}
      inputTitle='One-off Name'
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          width: "100%",
          justifyContent: 'space-between',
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
          textColor={newStationName.length ? '#f1f1f1' : '#727272'}
        />
      </View>
    </PopupInputVer>
  )
}

export default NameOneOff