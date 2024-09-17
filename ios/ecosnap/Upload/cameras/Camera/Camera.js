import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar } from 'react-native';
import { Camera } from 'expo-camera';
import Compass from './Compass';
import { useUniversalState } from '../../../../Context';

import EcoCameraModeAlbum from '../../../assets/icons/EcoCameraModeAlbum.svg';
import EcoBackArrow from '../../../assets/icons/EcoBackArrow.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { gridArea } from '../../../../layoutHelpers';
import useCameraHelpers from './useCameraHelpers';
import Changing from '../../popups/Changing';
import { useGlobalState } from '../../../Context';

export default function GuidedCamera({ useUploadHelpers }) {
  const { 
    deviceWidth, 
    deviceHeight, 
    getResponsiveHeight,
    getResponsiveWidth,
    navBarHeight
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


    alignmentMap,
    camera,
    

    getDeviceDirection,
    handleImgUpload,
    displayText,
    __takePicture,


    styles
  } = useUploadHelpers

  const helpers = useCameraHelpers(camera);
  const {
    isLocked, setIsLocked
  } = helpers;

  const getAlignment = () => {
    if (selectedStation.numDirections === 1) {
      let alignmentIndex = 0
      if (selectedStation.numDirections === 1) {
        alignmentIndex = Object.keys(alignmentMap[8]).find(i => alignmentMap[8][i].value === selectedStationImages[0].dir)
      }
      return alignmentMap[8][alignmentIndex]
    } else {
      return alignmentMap[selectedStation.numDirections][files.length]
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
              type={Camera.Constants.Type.back}
              responsiveOrientationWhenOrientationLocked={isLocked}
              flashMode={'off'}
              style={isLocked ? { 
                width: deviceHeight,
                height: deviceWidth - navBarHeight - StatusBar.currentHeight,
                transformOrigin: 'center',
                transform: [{rotate: '270deg'}],
              } : {
                width: deviceWidth - navBarHeight - StatusBar.currentHeight,
                height: deviceHeight,
              }}
              ref={camera}
            >
            </Camera>

          </View>
        )}
        {startCamera && <View
          style={{
            width: deviceWidth - navBarHeight - StatusBar.currentHeight,
            height: deviceHeight,
            position: 'absolute',
            left: 0,
            top: 0,
            zIndex: 30
          }}
        >
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(44),
              width: getResponsiveHeight(44),
              position: 'absolute',
              top: getResponsiveHeight(32),
              left: getResponsiveWidth(22),
              backgroundColor: 'rgba(30,30,30,0.75)',
              borderRadius: 50,
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 2,
            }}
            onPress={() => {
              setNextUploadState('auto');
              if (files.length) {
                setChanging(true);
              } else if (!files.length) {
                setUploadState('auto');
              }
            }}
          >
            <EcoBackArrow width={getResponsiveWidth(8)} height={16} />
          </TouchableOpacity>
          <View
            style={{
              marginTop: getResponsiveHeight(20),
              width: "100%",
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                height: getResponsiveHeight(60),
                paddingHorizontal: getResponsiveWidth(24),
                paddingVertical: getResponsiveHeight(12),
                backgroundColor: 'rgba(30,30,30,0.75)',
                borderRadius: 999,
              }}
            >
              <Text style={{ textAlign: 'center', color: 'white', fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Medium' }}>
                {displayText()}
              </Text>
            </View>
          </View>
          <View
            style={{
              position: 'absolute',
              zIndex: 2,
              right: 0,
              height: deviceHeight,
              width: getResponsiveWidth(90),
              backgroundColor: 'rgba(30,30,30,0.9)',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: getResponsiveHeight(84),
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#F1F1F1', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium', marginBottom: getResponsiveHeight(8) }}>
                {files.length}/{selectedStation.numDirections}
              </Text>
              <EcoCameraModeAlbum />
            </View>
            <TouchableOpacity
              onPress={() => __takePicture()}
              disabled={selectedStationImages.length > 0 && !(files.length < selectedStation.numDirections && Math.abs(getAlignment().bearing - getDeviceDirection(true)) <= 5)}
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
                  (selectedStationImages.length > 0 && files.length < selectedStation.numDirections && (Math.abs(getAlignment().bearing - getDeviceDirection(true)) <= 5)) ? '#F1F1F1' : 'gray',
              }}
            />

            {files.length === selectedStation.numDirections &&
              <TouchableOpacity
                style={{
                  position: 'absolute',
                  top: getResponsiveHeight(308),
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
                onPress={() => handleImgUpload(manualImageObj, manualStationObj, 'camera', true)}
              >
                <Text
                  style={{
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                    color: '#99CA3C',
                    marginBottom: getResponsiveHeight(80),
                  }}
                >
                  Upload
                </Text>
              </TouchableOpacity>
            }
          </View>
          <LinearGradient
            start={[0, 0]}
            end={[0, 1]}
            colors={['rgba(34, 34, 34, 0)', 'rgba(30, 30, 30, 1)']}
            style={{ position: 'absolute', height: getResponsiveHeight(66), width: deviceWidth, bottom: 0 }}
          />
          <View style={{ position: 'absolute', bottom: getResponsiveHeight(40), left: 0 }}>
            <Compass bearing={-Math.round(getDeviceDirection(true)) * 13 + deviceWidth / 2} />
          </View>
        </View>
        }
        {changing && 
          <Changing useUploadHelpers={useUploadHelpers} />
        }
            
      </>
  );
}
