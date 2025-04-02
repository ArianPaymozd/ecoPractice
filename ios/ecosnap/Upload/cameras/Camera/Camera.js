import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar } from 'react-native';
import { Camera, CameraView } from 'expo-camera';
import Compass from './Compass';
import { useUniversalState } from '../../../../Context';

import EcoCameraModeAlbum from '../../../assets/icons/EcoCameraModeAlbum.svg';
import EcoBackArrow from '../../../assets/icons/EcoBackArrow.svg';
import EcoLineArrow from '../../../assets/icons/EcoLineArrow.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { gridArea } from '../../../../layoutHelpers';
import useCameraHelpers from './useCameraHelpers';
import Changing from '../../popups/Changing';
import { replaceProjectID } from '../../../../slices/globalDataSlice';
import { useGlobalState } from '../../../Context';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { useDispatch } from 'react-redux';


export default function GuidedCamera({ useUploadHelpers }) {
  const { 
    deviceWidth, 
    deviceHeight, 
    getResponsiveHeight,
    getResponsiveWidth,
    navBarHeight,
    images,
  } = useUniversalState();

  const {
    setUploadState,
  } = useGlobalState()

  const {
    selectedStation,
    selectedStationImages,
    startCamera,
    changing, setChanging,
    uploadNumber,
    files,
    setNextUploadState,
    manualStationObj,
    manualImageObj,
    showNameOneOff, setShowNameOneOff,


    alignmentMap,
    camera,
    clearPhotos,
    

    getDeviceDirection,
    handleImgUpload,
    displayText,
    __takePicture,


    handleDeleteOneOff,
    


    styles
  } = useUploadHelpers

  const dispatch = useDispatch();

  const getAlignment = () => {
    if (selectedStation.numDirections === 1) {
      let found = {}
      let lowestDate = Infinity
      for (const img of selectedStationImages) {
        const dateNum = parseInt(img.date.split("-").join(""))
        if (dateNum < lowestDate) {
          lowestDate = dateNum
          found = img
        }
      }
      return {bearing: found.bearingAngle}
    } else {
      return alignmentMap[selectedStation.numDirections][files.length]
    }
  }

  const disableCamera = () => {
    if (selectedStation.numDirections === 1) {
      if (selectedStationImages.length === 0) {
        return false
      } else {
        return !(files.length < selectedStation.numDirections && Math.abs(getAlignment().bearing - getDeviceDirection(true)) <= 5)
      }
    } else {
      return !(files.length < selectedStation.numDirections && Math.abs(getAlignment().bearing - getDeviceDirection(true)) <= 5)
    }
  }



  return (
      <>
        {startCamera && (
          <View
            style={{
              width: deviceWidth - navBarHeight - StatusBar.currentHeight,
              height: deviceHeight,
              position: 'absolute',
              left: 0,
              top: 0,
              zIndex: 30,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Camera
              responsiveOrientationWhenOrientationLocked={true}
              onCameraReady={() => {
                console.log('Camera ready')
              } }
              flashMode={'off'}
              mute={true}
              facing='back'
              style={{
                width: deviceWidth,
                height: deviceHeight - navBarHeight - StatusBar.currentHeight,
              }}
              ref={camera}
            />

          </View>
        )}
        {startCamera && <View
          style={{
            //width: deviceHeight - navBarHeight - StatusBar.currentHeight,
            width: deviceHeight,
            height: deviceWidth,
            position: 'absolute',
            transform: [{rotate: '-270deg'}],
            left: getResponsiveWidth(-227),
            top: getResponsiveHeight(227),
            zIndex: 30,
          }}
        >
          <View style={{
            flexDirection: 'row',
            paddingHorizontal: getResponsiveHeight(20),
            paddingVertical: getResponsiveWidth(16),
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}>
            <TouchableOpacity
              style={{
                height: getResponsiveHeight(44),
                width: getResponsiveWidth(44),
                backgroundColor: 'rgba(30,30,30,0.75)',
                borderRadius: 50,
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 2,
                marginLeft: getResponsiveWidth(16),
              }}
              onPress={async() => {
                setNextUploadState('auto');
                if (
                  selectedStation.projectName === 'Unsorted' &&
                  (files.length || !files.length)
                ) {
                  clearPhotos();
                  await handleDeleteOneOff();
                  dispatch(replaceProjectID(''));
                  dispatch(replaceAppState(0));
                } else if (files.length) {
                  setChanging(true);
                } else if (!files.length) {
                  setUploadState('auto');
                }
              }}
            >
              <EcoBackArrow width={getResponsiveWidth(8)} height={16} />
            </TouchableOpacity>
            <View style={{
              marginLeft: getResponsiveWidth(108),
            }}>
              <View
                style={{
                  paddingHorizontal: getResponsiveWidth(24),
                  paddingVertical: getResponsiveHeight(8),
                  backgroundColor: 'rgba(30,30,30,0.75)',
                  borderRadius: 999,
                }}
              >
                <Text style={{color: 'white', fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Medium' }}>
                  {displayText()}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setUploadState('auto')}
              style={{
                paddingHorizontal: getResponsiveWidth(12),
                paddingVertical: getResponsiveHeight(8),
                backgroundColor: 'rgba(30,30,30,0.75)',
                borderRadius: 999,
                alignItems: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
                zIndex: 2,
              }}
            >
              <Text style={{
                color: 'white',
                fontSize: getResponsiveHeight(12),
                fontFamily: 'Poppins-SemiBold',
                marginRight: getResponsiveWidth(12),
              }}>
                Auto/Manual
              </Text>
              <View
                style={{
                  height: getResponsiveHeight(16),
                  width: getResponsiveWidth(28),
                  borderWidth: 2,
                  borderColor: '#F1F1F1',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  paddingHorizontal: getResponsiveWidth(2),
                  
                }}
              >
                <View
                  style={{
                    height: getResponsiveHeight(8),
                    width: getResponsiveWidth(8),
                    borderWidth: 2,
                    borderColor: '#F1F1F1',
                    borderRadius: 25,
                  }}
                />
              </View>
            </TouchableOpacity>
          </View>
          
          <View
            style={{
              position: 'absolute',
              zIndex: 2,
              right: 0,
              top: 0,
              height: deviceWidth,
              width: getResponsiveWidth(90),
              //backgroundColor: 'rgba(30,30,30,0.9)',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: getResponsiveHeight(112),
                alignItems: 'center',
                backgroundColor: 'rgba(30,30,30,0.75)',
                justifyContent: 'center',
                borderRadius: 999,
                width: getResponsiveHeight(36),
                height: getResponsiveHeight(36),

              }}
            >
              <Text style={{ 
                color: '#f1f1f1', 
                fontSize: getResponsiveHeight(15), 
                fontFamily: 'Poppins-Medium', 
              }}>
                {files.length}/{selectedStation.numDirections}
              </Text>
              {/* <EcoCameraModeAlbum />  */}
            </View>
            <TouchableOpacity
              onPress={() => __takePicture()}
              disabled={disableCamera()}
              style={{
                borderWidth: 4,
                borderColor: '#F1F1F1',
                width: getResponsiveHeight(70),
                height: getResponsiveHeight(70),
                position: 'absolute',
                top: getResponsiveHeight(160),
                borderRadius: 50,
                zIndex: 10,
                backgroundColor:
                  !disableCamera() ? '#F1F1F1' : 'gray',
              }}
            >
              <View style={{
                padding: getResponsiveHeight(4),
                borderRadius: 50,
                borderWidth: 2.25,
                borderColor: '#1e1e1e',
                width: '100%',
                height: '100%',
              }}
              />
            </TouchableOpacity>

            {files.length === selectedStation.numDirections &&
              <TouchableOpacity
                style={{
                  position: 'absolute',
                  top: getResponsiveHeight(293),
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: getResponsiveHeight(46),
                  width: getResponsiveWidth(46),
                  borderRadius: 99999,
                  backgroundColor: '#f1f1f1',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  selectedStation.oneOff === true && selectedStation.projectName !== 'Unsorted' 
                  ? setShowNameOneOff(true)
                  : handleImgUpload(manualImageObj, manualStationObj, 'camera', true)
                }}
              >
                <EcoLineArrow />
              </TouchableOpacity>
            }
          </View>
          <LinearGradient
            start={[0, 0]}
            end={[0, 1]}
            colors={['rgba(34, 34, 34, 0)', 'rgba(30, 30, 30, 1)']}
            style={{ position: 'absolute', height: getResponsiveHeight(66), width: deviceWidth, bottom: 0, width: "100%" }}
          />
          <View style={{ position: 'absolute', bottom: getResponsiveHeight(20), left: 0 }}>
            <Compass bearing={-Math.round(getDeviceDirection(true)) * 13 + deviceHeight / 2} />
          </View>
        </View>
        }
        {changing && 
          <Changing useUploadHelpers={useUploadHelpers} />
        }
            
      </>
  );
}
