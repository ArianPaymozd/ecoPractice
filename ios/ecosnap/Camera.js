import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ImageBackground, Image } from 'react-native';
import { Camera } from 'expo-camera';
import Compass from './Compass';
import { useUniversalState } from '../Context';

let camera = Camera;
export default function GuidedCamera({ orientation, dir, location, parse, capturedImage, setCapturedImage, upload }) {
  const { deviceWidth } = useUniversalState();
  const [startCamera, setStartCamera] = useState(true);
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

  const displayText = () => {
    if (capturedImage.length >= 8) return 'All Done';
    const info = alignmentMap[capturedImage.length];
    const turnDirection = info.bearing - orientation > 0 ? 'right' : 'left';
    if (dir === info.value) return 'Take a picture';
    return `Please turn ${Math.abs(Math.round(info.bearing - orientation))} degrees ${turnDirection} to face ${
      info.name
    }`;
  };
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
      {startCamera ?
        <View
          style={{
            flex: 1,
            width: '100%',
          }}
        >
          {previewVisible && capturedImage ?
            <CameraPreview photo={capturedImage} savePhoto={__savePhoto} retakePicture={__retakePicture} />
          : <Camera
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
                <View>
                  <Text>{displayText()}</Text>
                  <Text>{orientation}</Text>
                </View>
                <View
                  style={{
                    position: 'absolute',
                    left: '5%',
                    top: '10%',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <TouchableOpacity
                    onPress={__handleFlashMode}
                    style={{
                      backgroundColor: flashMode === 'off' ? '#000' : '#fff',
                      borderRadius: '50%',
                      height: 25,
                      width: 25,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 20,
                      }}
                    >
                      ⚡️
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={__switchCamera}
                    style={{
                      marginTop: 20,
                      borderRadius: '50%',
                      height: 25,
                      width: 25,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 20,
                      }}
                    >
                      {cameraType === 'front' ? '🤳' : '📷'}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    position: 'absolute',
                    bottom: 90,
                    flexDirection: 'row',
                    flex: 1,
                    width: '100%',
                    padding: 20,
                    justifyContent: 'space-between',
                  }}
                >
                  <View
                    style={{
                      alignSelf: 'center',
                      flex: 1,
                      alignItems: 'center',
                    }}
                  >
                    {capturedImage.length < 8 && alignmentMap[capturedImage.length].value === dir ?
                      <TouchableOpacity
                        onPress={__takePicture}
                        style={{
                          width: 70,
                          height: 70,
                          bottom: 0,
                          borderRadius: 50,
                          backgroundColor: '#fff',
                        }}
                      />
                    : null}
                  </View>
                </View>
                <View style={{ position: 'absolute', bottom: 90, left: 0 }}>
                  <Compass bearing={-Math.round(orientation) * 13 + deviceWidth / 2} />
                </View>
                {capturedImage.length === 8 ?
                  <View
                    style={{
                      position: 'absolute',
                      right: '5%',
                      top: '10%',
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => upload()}
                      style={{
                        borderRadius: '50%',
                        height: 25,
                        width: 25,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 20,
                        }}
                      >
                        ⬆
                      </Text>
                    </TouchableOpacity>
                  </View>
                : null}
              </View>
            </Camera>
          }
        </View>
      : <View
          style={{
            flex: 1,
            backgroundColor: '#fff',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={__startCamera}
            style={{
              width: 130,
              borderRadius: 4,
              backgroundColor: '#14274e',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              height: 40,
            }}
          >
            <Text
              style={{
                color: '#fff',
                fontWeight: 'bold',
                textAlign: 'center',
              }}
            >
              Take picture
            </Text>
          </TouchableOpacity>
        </View>
      }

      <StatusBar style='auto' />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
