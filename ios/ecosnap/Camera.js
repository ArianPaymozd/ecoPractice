import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ImageBackground, Image } from 'react-native';
import { Camera } from 'expo-camera';
import Compass from './Compass';
import { useUniversalState } from '../Context';

let camera = Camera;
export default function GuidedCamera({ orientation, dir, location, parse, capturedImage, setCapturedImage, upload, setUploadState }) {
  const { deviceWidth, deviceHeight } = useUniversalState();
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
                    position: "absolute",
                    top: 20,
                    left: 30,
                    backgroundColor: "black",
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                  onPress={() => setUploadState("")}
                >
                  <Text style={{textAlign: "center", color: "white"}}>Back</Text>
                </TouchableOpacity>
                <View
                  style={{
                    height: 50,
                    width: 300,
                    position: "absolute",
                    top: 20,
                    left: deviceWidth / 2 - 150,
                    paddingHorizontal: 30,
                    paddingVertical: 5,
                    backgroundColor: "black",
                    borderRadius: 50
                  }}
                >
                  <Text style={{textAlign: "center", color: "white"}}>{displayText()}</Text>
                </View>
                <View
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    flexDirection: 'row',
                    flex: 1,
                    width: deviceWidth * .09,
                    height: deviceHeight,
                    backgroundColor: "black",
                    padding: 20,
                    justifyContent: 'space-between',
                    zIndex: 10,
                    opacity: .9
                  }}
                >
                  <View
                    style={{
                      position: "absolute",
                      left: 35,
                      top: (deviceHeight / 3.5),
                    }}>
                    <Text style={{color: "white"}}>{capturedImage.length}/8</Text>
                  </View>
                  <TouchableOpacity
                    onPress={__takePicture}
                    disabled={!(capturedImage.length < 8 && alignmentMap[capturedImage.length].value === dir)}
                    style={{
                      width: 70,
                      height: 70,
                      position: "absolute",
                      left: 10,
                      top: (deviceHeight / 2) - 35,
                      borderRadius: 50,
                      backgroundColor: capturedImage.length < 8 && alignmentMap[capturedImage.length].value === dir ? '#fff' : "gray",
                    }}
                  />
                  {capturedImage.length === 8 ?
                      <TouchableOpacity
                        onPress={() => upload()}
                        style={{
                          position: "absolute",
                          left: 10,
                          top: (deviceHeight / 1.2),
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 20,
                            color: "green"
                          }}
                        >
                          Upload
                        </Text>
                      </TouchableOpacity>
                  : null}
                </View>
                <View style={{ position: 'absolute', bottom: 40, left: 0 }}>
                  <Compass bearing={-Math.round(orientation) * 13 + deviceWidth / 2} />
                </View>
              </View>
            </Camera>
        </View>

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
