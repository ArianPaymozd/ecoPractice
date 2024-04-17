import {
    Button,
    Image,
    ScrollView,
    Text,
    TextInput,
    Pressable,
    TouchableOpacity,
    View,
  } from 'react-native';
  import React from 'react';
  import { gridArea } from '../../../layoutHelpers';
  import { LinearGradient } from 'expo-linear-gradient';
  
  import EcoUploadAdd from '../../assets/icons/EcoUploadAdd.svg';
  import EcoCloudUpload from '../../assets/icons/EcoCloudUpload.svg';
  import { useUniversalState } from '../../../Context';
  
  
  const AutoPage = ({useUploadHelpers}) => {
  
    const {
      deviceHeight,
      deviceWidth,
      stationID,
    } = useUniversalState();
  
    const {
      setClearing,
      setNewStationName,
      progress,
      files,
      stationObjectRef,
      imageObjectRef,
  

      dirs,
      handleAutoSelect,
      handleImgUpload,


      styles
    } = useUploadHelpers


    return (
        <View style={{ ...gridArea(844, 9, [180, 0, 844, 9]) }}>
          {files.length !== 8 ?
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <TouchableOpacity onPress={() => handleAutoSelect()} style={{ marginTop: 100 }}>
                <View
                  style={{
                    backgroundColor: 'rgba(90,90,90,0.4)',
                    borderRadius: 20,
                    height: 358,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {stationID.length === 0 ?
                    <TextInput onChangeText={setNewStationName} placeholder='Station Name' />
                  : null}
                  {files.length === 8 ?
                    <Button onPress={() => handleImages(imageObjectRef.current, stationObjectRef.current, 'auto', true)} title='Upload' />
                  : null}
                  <View style={{ marginBottom: 36 }}>
                    <EcoCloudUpload width={63} height={45} stroke={'#f1f1f1'} />
                  </View>
                  {files.length === 8 ?
                    <Button onPress={() => setClearing(true)} title='Clear' />
                  : <View style={{ paddingHorizontal: 16 }}>
                      <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 14, color: '#EDEDED', textAlign: 'center' }}>
                        Browse and select
                        <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: '#93DDFF' }}> 8 </Text>
                        photos you wish to upload
                      </Text>
                    </View>
                  }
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
          : <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), marginTop: 20, height: deviceHeight * 0.77 }}>
              <Text style={{ ...styles.uploadChoiceUnselect, marginBottom: 12, paddingHorizontal: 0 }}>
                {Object.keys(stationObjectRef.current)[0]}
              </Text>
              <ScrollView>
                <Pressable>
                  {dirs.map(({ label, value }) => {
                    if (!progress[value].image.length) return;
                    return (
                      <View key={value}>
                        <Image
                          source={{ uri: progress[value].image }}
                          style={{ width: deviceWidth - 32, height: 159, borderRadius: 7 }}
                        />
                        <Text style={{ ...styles.directionText, marginTop: 8, marginBottom: 36 }}>{label}</Text>
                      </View>
                    );
                  })}
                </Pressable>
              </ScrollView>
            </View>
          }
          {files.length === 8 ?
            <LinearGradient
              start={[0, 0]}
              end={[0, 1]}
              colors={['transparent', '#222222']}
              style={{ ...gridArea(844, 9, [736, 0, 844, 9]) }}
            >
              <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  style={{
                    ...styles.grayButton,
                    width: deviceWidth / 2 - 24,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => setClearing(true)}
                >
                  <Text style={{ ...styles.buttonText }}>Clear All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    ...styles.grayButton,
                    backgroundColor: '#76b1cc',
                    width: deviceWidth / 2 - 24,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => handleImgUpload(imageObjectRef.current, stationObjectRef.current, 'auto', true)}
                >
                  <Text style={{ ...styles.buttonText, color: '#f1f1f1' }}>Upload</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          : null}
        </View>
    )
}

export default AutoPage;