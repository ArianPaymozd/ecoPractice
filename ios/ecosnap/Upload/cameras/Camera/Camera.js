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

let camera = Camera;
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
    startCamera,
    changing, setChanging,
    files,
    setNextUploadState,
    manualStationObj,
    manualImageObj,


    alignmentMap,
    

    getDeviceDirection,
    handleImgUpload,
    displayText,
    __takePicture,


    styles
  } = useUploadHelpers

  const helpers = useCameraHelpers();



  return (
      <>
        {startCamera && (
          <Camera
            type={Camera.Constants.Type.back}
            flashMode={'off'}
            style={{ 
              width: deviceWidth - navBarHeight - StatusBar.currentHeight,
              height: deviceHeight,
              position: 'absolute',
              left: 0,
              top: 0,
              zIndex: 30
            }}
            ref={(r) => {
              camera = r;
            }}
          >
            <View
              style={{
                flex: 1,
                width: "100%",
                backgroundColor: 'transparent',
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                style={{
                  height: getResponsiveHeight(100),
                  width: getResponsiveHeight(100),
                  position: 'absolute',
                  top: getResponsiveHeight(32),
                  left: getResponsiveWidth(22),
                  backgroundColor: 'rgba(30,30,30,0.75)',
                  borderRadius: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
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
                  height: getResponsiveHeight(60),
                  width: getResponsiveWidth(365),
                  position: 'absolute',
                  top: getResponsiveHeight(20),
                  left: deviceWidth / 2 - 150,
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
                  <Text style={{ color: '#F1F1F1', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium', marginBottom: getResponsiveHeight(8) }}>
                    {files.length}/8
                  </Text>
                  <EcoCameraModeAlbum />
                </View>
                <TouchableOpacity
                  onPress={() => __takePicture()}
                  disabled={!(files.length < 8 && Math.abs(alignmentMap[files.length].value - getDeviceDirection()) <= 5)}
                  style={{
                    borderWidth: 4,
                    borderColor: '#F1F1F1', // Color of the border
                    width: getResponsiveWidth(75),
                    height: getResponsiveHeight(75),
                    position: 'absolute',
                    top: deviceHeight / 2 - 32.5,
                    borderRadius: 50,
                    zIndex: 10,
                    backgroundColor:
                      files.length < 8 && Math.abs(alignmentMap[files.length].value - getDeviceDirection()) <= 5 ? '#F1F1F1' : 'gray',
                  }}
                />

                {files.length === 8 &&
                  <TouchableOpacity
                    style={{
                      position: 'absolute',
                      top: deviceHeight * 0.79,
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
                style={{ position: 'absolute', height: deviceHeight * 0.17, width: deviceWidth, bottom: 0 }}
              />
              <View style={{ position: 'absolute', bottom: getResponsiveHeight(40), left: 0 }}>
                <Compass bearing={-Math.round(getDeviceDirection(true)) * 13 + deviceWidth / 2} />
              </View>
            </View>
            {changing && 
              <Changing useUploadHelpers={useUploadHelpers} />
            }
          </Camera>
        )}
      </>
  );
}
