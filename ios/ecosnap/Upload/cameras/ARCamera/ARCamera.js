import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ViroARScene, ViroText, ViroARSceneNavigator, ViroImage, ViroFlexView } from '@viro-community/react-viro';
import RedPin from '../../../assets/images/pin-red.svg';
import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import EcoBackArrow from '../../../assets/icons/EcoBackArrow.svg';
import EcoCamera from '../../../assets/icons/EcoCamera.svg';
import EcoARMap from '../../../assets/icons/EcoARMap.svg';
import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import * as ScreenOrientation from 'expo-screen-orientation';
import useARHelpers from './useARHelpers';

export default ARCamera = ({useUploadHelpers}) => {
  const {
    stationData,
    deviceHeight,
    deviceWidth,
    getPixelsFromRow,
  } = useUniversalState();

  const { 
    uploadProjectID,
    setUploadState
   } = useGlobalState();


  const {
    setCameraState,


    styles
  } = useUploadHelpers

  
  const helpers = useARHelpers();

  const {
    moved,
    positionGathered,
    showButton,
    showMap, setShowMap,
    pos,
    showCircle,
    distance,



    navigatorRef,
    mapRef,



    zoomToStations,
    onInitialized,
  } = helpers

  const Scene = () => {

    return (
      <ViroARScene ref={navigatorRef} onTrackingUpdated={onInitialized}>
        <ViroFlexView
          position={[pos[0], 1, pos[2]]}
          backgroundColor='black'
          transformBehaviors={['billboard']}
          width={1}
          height={0.5}
          style={{ justifyContent: 'center', alignItems: 'center' }}
        >
          <ViroText
            fontSize={24}
            width={0.25}
            transformBehaviors={!showCircle ? ['billboard'] : null}
            text={`${parseInt(String(Math.round(Math.sqrt((distance[0] ^ 2) * (distance[1] ^ 2)))).padStart(4, '0'))}`}
          />
        </ViroFlexView>
        <ViroImage
          source={
            !showCircle ? require('../../../assets/images/red-pin-big.png') : require('../../../assets/images/blue-circle-big.png')
          }
          scale={[1, 1, 1]}
          transformBehaviors={!showCircle ? ['billboard'] : null}
          rotation={!showCircle ? null : [-90, 0, 0]}
          position={pos}
          style={styles.helloWorldTextStyle}
        />
      </ViroARScene>
    );
  };

  return (
    <>
      {positionGathered ?
        <>
          {showMap ?
            <View style={{ height: deviceHeight, width: deviceHeight, position: 'absolute', top: 0, left: 0 }}>
              <MapView
                provider={Platform.OS === 'ios' ? PROVIDER_DEFAULT : PROVIDER_GOOGLE}
                style={{ height: deviceHeight, width: deviceWidth }}
                showsUserLocation={true}
                ref={(ref) => (mapRef.current = ref)}
                onMapReady={(map) => {
                  zoomToStations();
                }}
              >
                <Marker
                  coordinate={{
                    latitude: stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates[1],
                    longitude: stationData.filter((station) => uploadProjectID === station.stationID)[0].coordinates[0],
                  }}
                  title={null}
                  draggable={false}
                >
                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ marginBottom: 8, fontSize: 18, color: 'black', fontFamily: 'Poppins-SemiBold' }}>
                      {stationData.filter((station) => uploadProjectID === station.stationID)[0].stationName}
                    </Text>
                    <RedPin width={28} height={51} />
                  </View>
                </Marker>
              </MapView>
            </View>
          : <ViroARSceneNavigator
              autofocus={true}
              worldAlignment={'GravityAndHeading'}
              initialScene={{
                scene: Scene,
              }}
              style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0 }}
            />
          }
        </>
      : null}
      <TouchableOpacity
        onPress={() => setUploadState('auto')}
        style={{
          position: 'absolute',
          top: getPixelsFromRow(76),
          left: getPixelsFromRow(16),
          height: deviceHeight * 0.05,
          width: deviceHeight * 0.05,
          borderRadius: 50,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 0,
          backgroundColor: 'rgba(30, 30, 30, 0.85)',
        }}
      >
        <EcoBackArrow width={getPixelsFromRow(7)} height={getPixelsFromRow(14)} />
      </TouchableOpacity>
      {showButton ?
        <TouchableOpacity
          onPress={async () => {await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT); setCameraState('pam'); }}
          style={{
            position: 'absolute',
            top: getPixelsFromRow(728),
            left: getPixelsFromRow(16),
            height: 48,
            width: deviceWidth - 32,
            borderRadius: 50,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 0,
            zIndex: 100,
            backgroundColor: showMap ? '#7da632' : '#689bb3',
          }}
        >
          <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Confirm Photo Station</Text>
        </TouchableOpacity>
      : null}
      {positionGathered ?
        <>
          <TouchableOpacity
            onPress={() => setShowMap((prev) => !prev)}
            style={[
              {
                padding: 6,
                position: 'absolute',
                top: getPixelsFromRow(76),
                left: getPixelsFromRow(339),
                height: deviceHeight * 0.08,
                width: deviceHeight * 0.04,
                borderRadius: 50,
                alignItems: 'center',
                justifyContent: showMap ? 'flex-end' : 'flex-start',
                backgroundColor: 'rgba(30, 30, 30, 0.85)',
              },
            ]}
          >
            {showMap ?
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: deviceHeight * 0.03,
                  width: deviceHeight * 0.03,
                  borderRadius: 50,
                  backgroundColor: '#98C93C',
                }}
              >
                <EcoARMap />
              </View>
            : <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: deviceHeight * 0.03,
                  width: deviceHeight * 0.03,
                  borderRadius: 50,
                  backgroundColor: '#93DDFF',
                }}
              >
                <EcoCamera />
              </View>
            }
          </TouchableOpacity>
          <View
            style={{
              ...gridArea(844, 9, [moved ? 599 : 620, 1, 844, 8]),
            }}
          >
            <View
              style={{
                backgroundColor: 'rgba(30,30,30,0.85)',
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 16,
                paddingHorizontal: 20,
              }}
            >
              {moved ?
                <>
                  <Text
                    style={{
                      color: '#f1f1f1',
                      textAlign: 'center',
                      fontFamily: 'Poppins-Medium',
                      fontSize: 14,
                      marginBottom: 15,
                    }}
                    numberOfLines={1}
                  >
                    Approaching
                    <Text
                      style={{
                        color: '#f1f1f1',
                        textAlign: 'center',
                        fontFamily: 'Poppins-Italic',
                        fontSize: 14,
                      }}
                    >
                      {' '}
                      {stationData.filter((station) => station.stationID === uploadProjectID)[0].stationName}
                    </Text>
                  </Text>
                  <Text
                    style={{
                      color: '#f1f1f1',
                      textAlign: 'center',
                      fontFamily: 'Poppins-Medium',
                      fontSize: 14,
                    }}
                  >
                    Step into the polygon to enter
                    <Text
                      style={{
                        color: '#f1f1f1',
                        textAlign: 'center',
                        fontFamily: 'Poppins-Bold',
                        fontSize: 14,
                      }}
                    >
                      {' '}
                      Assisted Photo Station System{' '}
                    </Text>
                    and begin taking photos.
                  </Text>
                </>
              : <Text
                  style={{
                    color: '#f1f1f1',
                    textAlign: 'center',
                    fontFamily: 'Poppins-Medium',
                    fontSize: 14,
                  }}
                >
                  Welcome to
                  <Text
                    style={{
                      color: '#f1f1f1',
                      textAlign: 'center',
                      fontFamily: 'Poppins-SemiBold',
                      fontSize: 14,
                    }}
                  >
                    {' '}
                    AR Mode!
                    {'\n'}
                  </Text>
                  Begin by walking towards a photo station designated by a pin.
                </Text>
              }
            </View>
          </View>
        </>
      : null}
    </>
  );
};

var styles = StyleSheet.create({
  f1: {},
  helloWorldTextStyle: {
    fontFamily: 'Arial',
    fontSize: 30,
    color: '#ffffff',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
});
