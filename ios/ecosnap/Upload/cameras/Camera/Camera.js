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
                  setNextUploadState('auto');
                  if (files.length) {
                    setChanging(true);
                  } else if (!files.length) {
                    setUploadState('auto');
                  }
                }}
              >
                <EcoBackArrow width={7} height={14} />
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
                <Text style={{ textAlign: 'center', color: 'white', fontSize: 13, fontFamily: 'Poppins-Medium' }}>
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
                  <Text style={{ color: '#F1F1F1', fontSize: 15, fontFamily: 'Poppins-Medium', marginBottom: 8 }}>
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
                    width: 75,
                    height: 75,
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
                        fontSize: 14,
                        fontFamily: 'Poppins-Bold',
                        color: '#99CA3C',
                        marginBottom: 80,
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
              <View style={{ position: 'absolute', bottom: 40, left: 0 }}>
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
