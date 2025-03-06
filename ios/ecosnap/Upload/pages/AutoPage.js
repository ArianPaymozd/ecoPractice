import {
    Image,
    Text,
    TextInput,
    Pressable,
    TouchableOpacity,
    View,
  } from 'react-native';
  import React from 'react';
  import { gridArea } from '../../../layoutHelpers';
  import { ScrollView } from 'react-native-gesture-handler';
  
  import EcoUploadAdd from '../../assets/icons/EcoUploadAdd.svg';
  import EcoCloudUpload from '../../assets/icons/EcoCloudUpload.svg';
  import { useUniversalState } from '../../../Context';
import TwoButtonGradient from '../components/TwoButtonGradient';
  
  
  const AutoPage = ({useUploadHelpers}) => {
  
    const {
      deviceHeight,
      deviceWidth,
      stationID,
      getResponsiveHeight,
      getResponsiveWidth,
      timeConverter,
    } = useUniversalState();
  
    const {
      selectedStation,
      uploadNumber,
      setClearing,
      setNewStationName,
      progress,
      files,
      stationObjectRef,
      imageObjectRef,
      showNameOneOff, setShowNameOneOff,
  

      dirs,
      handleAutoSelect,
      handleImgUpload,


      styles
    } = useUploadHelpers


    return (
        <View style={{ ...gridArea(844, 9, [180, 0, 844, 9]) }}>
          {files.length !== selectedStation.numDirections &&
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <TouchableOpacity onPress={() => handleAutoSelect()} style={{ marginTop: getResponsiveHeight(100) }}>
                <View
                  style={{
                    backgroundColor: 'rgba(90,90,90,0.4)',
                    borderRadius: 20,
                    height: getResponsiveHeight(358),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {stationID.length === 0 ?
                    <TextInput keyboardAppearance="dark" onChangeText={setNewStationName} placeholder='Station Name' />
                  : null}
                  <View style={{ marginBottom: getResponsiveHeight(36) }}>
                    <EcoCloudUpload width={getResponsiveWidth(63)} height={getResponsiveHeight(45)} stroke={'#f1f1f1'} />
                  </View>
                  <View style={{ paddingHorizontal: getResponsiveWidth(16) }}>
                    <Text style={{ fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14), color: '#EDEDED', textAlign: 'center' }}>
                      Browse and select
                      <Text style={{ fontFamily: 'Poppins-Bold', fontSize: getResponsiveHeight(14), color: '#93DDFF' }}> {selectedStation.numDirections} </Text>
                      photo(s) you wish to upload
                    </Text>
                  </View>
                  <View
                    style={{
                      ...gridArea(360, 9, [330, 3, 390, 6]),
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <TouchableOpacity style={styles.selectImagesBtn} onPress={() => handleAutoSelect()}>
                      <EcoUploadAdd />
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
           }
           {files.length === selectedStation.numDirections && <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), marginTop: getResponsiveHeight(20), height: deviceHeight * 0.77 }}>
              <Text style={{ ...styles.uploadChoiceUnselect, marginBottom: getResponsiveHeight(12), paddingHorizontal: 0 }}>
                {/* {stationObjectRef.current.length > 0 && timeConverter(stationObjectRef.current[0].date).date}  */}
                {stationObjectRef.current.length > 0 && 
                  `${timeConverter(stationObjectRef.current[0].date).date} ${timeConverter(stationObjectRef.current[0].date).time}`
                }
              </Text>
              <ScrollView>
                <Pressable>
                  {dirs.map(({ label, value }) => {
                    if (!progress[value].image.length) return;
                    return (
                      <View key={value}>
                        <Image
                          source={{ uri: progress[value].image }}
                          style={{ width: getResponsiveWidth(358), height: getResponsiveHeight(159), borderRadius: 7 }}
                        />
                        <Text style={{ ...styles.directionText, marginTop: getResponsiveHeight(8), marginBottom: getResponsiveHeight(36) }}>{label}</Text>
                      </View>
                    );
                  })}
                </Pressable>
              <View style={{ height: getResponsiveHeight(80) }} />
              </ScrollView>
            </View>
          }
          {files.length === selectedStation.numDirections && 
            <TwoButtonGradient
              height={getResponsiveHeight(108)}
              leftText={'Clear All'}
              rightText={'Upload'}
              leftHandler={() => setClearing(true)}
              rightHandler={() => {
                selectedStation.oneOff === true 
                ? setShowNameOneOff(true)
                : handleImgUpload(imageObjectRef.current, stationObjectRef.current, 'auto', true)}
              }
            />
          }
        </View>
    )
}

export default AutoPage;