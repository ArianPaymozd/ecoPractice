import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ImageBackground, Image, ScrollView, Pressable, } from 'react-native';
import { Camera } from 'expo-camera';
import * as ScreenOrientation from 'expo-screen-orientation';
import Compass from './Compass';
import { useUniversalState } from '../Context';

import EcoCameraModeAlbum from './assets/icons/EcoCameraModeAlbum.svg';
import EcoCameraButton from './assets/icons/EcoCameraButton.svg';
import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { gridArea } from '../layoutHelpers';

let camera = Camera;
export default function GuidedCamera({
  orientation,
  dir,
  location,
  parse,
  capturedImage,
  setCapturedImage,
  upload,
  setUploadState,
  setNextUploadState,
  setChanging,
  changing,
  clearPhotos,
  nextUploadState,
  progress
}) {
  const { deviceWidth, deviceHeight, getResponsiveHeight, getResponsiveWidth } = useUniversalState();
  const [startCamera, setStartCamera] = useState(true);
  const [showAlbum, setShowAlbum] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [cameraType, setCameraType] = useState(Camera.Constants.Type.back);
  const [flashMode, setFlashMode] = useState('off');

  const alignmentMap = {
    0: { name: 'North', value: 'N', bearing: 0 },
    1: { name: 'North East', value: 'NE', bearing: 45 },
    2: { name: 'East', value: 'E', bearing: 90 },
    3: { name: 'South East', value: 'SE', bearing: 135 },
    4: { name: 'South', value: 'S', bearing: 180 },
    5: { name: 'South West', value: 'SW', bearing: 225 },
    6: { name: 'West', value: 'W', bearing: 270 },
    7: { name: 'North West', value: 'NW', bearing: 315 },
  };

  const correctOrientation  = (difference) => {
    if (difference > 0) {
      return -360 + difference
    } else {
      return difference
    }
  }
  const displayText = () => {
    if (capturedImage.length >= 8) return "You're all set! Select Upload to finish.";
      const info = alignmentMap[capturedImage.length];
      const turnDirection = Math.abs(correctOrientation(Math.round(info.bearing - orientation))) > 180 ? 'right' : 'left';
      // console.log(correctOrientation(Math.round(info.bearing - orientation)))
      const degrees = turnDirection === 'left' ? Math.abs(Math.round(info.bearing - orientation)) : 360 - Math.abs(correctOrientation(Math.round(info.bearing - orientation)));
      if (dir === info.value) return 'Awesome work! Snap a photo!';
      return `Please turn ${degrees} degrees ${turnDirection} to face ${
        info.name
      }`;
  };

  useEffect(() => {
    async function changeScreenOrientation() {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT);
    }
    changeScreenOrientation();

    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);

  useEffect(() => {
    __startCamera();
  }, []);

  const __startCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    console.log(status);
    if (status === 'granted') {
      setStartCamera(true);
    } else {
      Alert.alert('Access denied');
    }
  };
  const __takePicture = async () => {
    const photo = await camera.takePictureAsync({
      exif: true,
      additionalExif: {
        GPSLatitude: location.latitude,
        GPSLongitude: location.longitude,
        GPSAltitude: location.altitude,
      },
    });
    await parse(alignmentMap[capturedImage.length].value, true, photo);
  };
  const __savePhoto = () => {};
  const __retakePicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    __startCamera();
  };
  const __handleFlashMode = () => {
    if (flashMode === 'on') {
      setFlashMode('off');
    } else if (flashMode === 'off') {
      setFlashMode('on');
    } else {
      setFlashMode('auto');
    }
  };
  const __switchCamera = () => {
    if (cameraType === 'back') {
      setCameraType('front');
    } else {
      setCameraType('back');
    }
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          flex: 1,
          width: '100%',
        }}
      >
        <Camera
          type={cameraType}
          flashMode={flashMode}
          style={{ flex: 1 }}
          ref={(r) => {
            camera = r;
          }}
        >
          <View
            style={{
              flex: 1,
              width: '100%',
              backgroundColor: 'transparent',
              flexDirection: 'row',
            }}
          >
            <TouchableOpacity
              style={{
                height: 50,
                width: 50,
                position: 'absolute',
                top: 20,
                left: 30,
                backgroundColor: 'rgba(30,30,30,0.75)',
                borderRadius: 50,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => {
                console.log("SADASD")
                setNextUploadState('auto');
                if (capturedImage.length) {
                  setChanging(true);
                } else if (!capturedImage.length) {
                  setUploadState('auto');
                }}}
            >
              {/* <Text style={{ textAlign: 'center', color: 'white' }}>Back</Text> */}
              <EcoBackArrow width={7} height={14}/>
            </TouchableOpacity>
            <View
              style={{
                height: 42,
                width: 365,
                position: 'absolute',
                top: 20,
                left: deviceWidth / 2 - 150,
                paddingHorizontal: 24,
                paddingVertical: 12,
                backgroundColor: 'rgba(30,30,30,0.75)',
                borderRadius: 999,
              }}
            >
              <Text style={{ textAlign: 'center', color: 'white', fontSize: 13, fontFamily: 'Poppins-Medium' }}>{displayText()}</Text>
            </View>
            <View
              style={{
                position: 'absolute',
                zIndex: 2,
                right: 0,
                height: deviceHeight,
                width: deviceWidth * 0.14,
                backgroundColor: 'rgba(30,30,30,0.9)',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <View
                style={{
                  position: 'absolute',
                  top: deviceHeight * 0.24,
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#F1F1F1', fontSize: 15, fontFamily: 'Poppins-Medium', marginBottom: 8 }}>
                  {capturedImage.length}/8
                </Text>
                <EcoCameraModeAlbum />
              </View>
              {/* <View
                style={{
                  width: 75,
                  height: 75,
                  top: deviceHeight - 399.5,
                  borderRadius: 40, // Half of width and height
                  borderWidth: 4, // Thickness of the border
                  borderColor: '#F1F1F1', // Color of the border
                  backgroundColor: 'transparent', // Make the inside of the circle transparent
                  zIndex: 11,
                }}
              /> */}
              <TouchableOpacity
                onPress={__takePicture}
                disabled={!(capturedImage.length < 8 && alignmentMap[capturedImage.length].value === dir)}
                style={{
                  borderWidth: 4,
                  borderColor: '#F1F1F1', // Color of the border
                  width: 75,
                  height: 75,
                  position: 'absolute',
                  top: deviceHeight / 2 - 32.5,
                  borderRadius: 50,
                  zIndex: 10,
                  backgroundColor:
                    capturedImage.length < 8 && alignmentMap[capturedImage.length].value === dir ? '#F1F1F1' : 'gray',
                }}
              />

              {capturedImage.length === 8 ?
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    top: deviceHeight * 0.79,
                    flexDirection: 'column',
                    alignItems: 'center',
                  }} 
                  onPress={() => upload()} 
                  >
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: 'Poppins-Bold',
                      color: '#99CA3C',
                      marginBottom: 80,
                    }}
                  >
                    Upload
                  </Text>
                </TouchableOpacity>
              : null}
            </View>
            <LinearGradient
              start={[0, 0]}
              end={[0, 1]}
              colors={['rgba(34, 34, 34, 0)', 'rgba(30, 30, 30, 1)']}
              style={{ position: "absolute", height: deviceHeight * .17, width: deviceWidth, bottom: 0 }}
            />
            <View style={{ position: 'absolute', bottom: 40, left: 0 }}>
              <Compass bearing={-Math.round(orientation) * 13 + deviceWidth / 2} />
            </View>
          </View>
        {/* {showAlbum && (
          <View style={{...gridArea(844, 9, [300, 1, 600, 8]), backgroundColor: "blue"}}>
            {Object.keys(alignmentMap).map(i => {
              return (
                <View>
                  {progress[alignmentMap[i].value].image.length ? <Image source={{ uri: progress[alignmentMap[i].value].image }} style={{ width: 50, height: 50 }} /> : <View><Text>PLACEHOLDER</Text></View>}
                  <Text>{alignmentMap[i].name}</Text>
                </View>
              )
            })}
          </View>
        )} */}
          {changing && (
            <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 99999999 }}>
              <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
                <View
                  style={{
                    zIndex: 100,
                    borderRadius: 7,
                    backgroundColor: '#1e1e1e',
                    paddingHorizontal: 16,
                    paddingVertical: 24,
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Restart</Text>
                  <Text style={{ fontSize: 13, fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: 16 }}>
                    Are you sure you want to restart? This action is irreversible and will clear all of your
                    currently uploaded photos and restart your progress.
                  </Text>
                  <View
                    style={{
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 52,
                      flexDirection: 'row',
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        setChanging(false);
                        setNextUploadState('');
                      }}
                      style={{
                        width: getResponsiveWidth(155),
                        height: getResponsiveHeight(47),
                        borderColor: '#5d5d5d',
                        borderWidth: 1.5,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: 999999,
                      }}
                    >
                      <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        clearPhotos();
                        setUploadState(nextUploadState);
                        setChanging(false);
                      }}
                      style={{
                        width: getResponsiveWidth(155),
                        height: getResponsiveHeight(47),
                        backgroundColor: '#cf6679',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: 999999,
                      }}
                    >
                      <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Restart</Text>
                    </TouchableOpacity>
                  </View>
                  {/* <Button
                    title='Cancel'
                    onPress={() => {
                      setClearing(false);
                      setClearing(false);
                    }}
                  />
                  <Button
                    title='Delete'
                    onPress={() => {
                      clearPhotos();
                      setClearing(false);
                    }}
                  /> */}
                </View>
              </View>
            </View>
          )}
        </Camera>
      </View>

      <StatusBar style='auto' />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'pink',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const CameraPreview = ({ photo, retakePicture, savePhoto }) => {
  console.log('sdsfds', photo);
  return (
    <View
      style={{
        backgroundColor: 'transparent',
        flex: 1,
        width: '100%',
        height: '100%',
      }}
    >
      <ImageBackground
        source={{ uri: photo && photo.uri }}
        style={{
          flex: 1,
        }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
            padding: 15,
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              onPress={retakePicture}
              style={{
                width: 130,
                height: 40,

                alignItems: 'center',
                borderRadius: 4,
              }}
            >
              <Text
                style={{
                  color: '#fff',
                  fontSize: 20,
                }}
              >
                Re-take
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={savePhoto}
              style={{
                width: 130,
                height: 40,

                alignItems: 'center',
                borderRadius: 4,
              }}
            >
              <Text
                style={{
                  color: '#fff',
                  fontSize: 20,
                }}
              >
                save photo
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
