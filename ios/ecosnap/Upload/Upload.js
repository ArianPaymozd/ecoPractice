import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';
import GuidedCamera from './cameras/Camera/Camera';
import { gridArea } from '../../layoutHelpers';
import ARCamera from './cameras/ARCamera/ARCamera';
import Animated from 'react-native-reanimated';

import EcoBackArrow from '../assets/icons/EcoBackArrow.svg';
import useUploadHelpers from './uploadHelpers';
import AutoPage from './pages/AutoPage';
import ManualPage from './pages/ManualPage';
import Clearing from './popups/Clearing';
import Changing from './popups/Changing';
import StationList from './pages/StationList';
import CreatingStation from './popups/CreatingStation';

const Upload = () => {
  const {
    setOmnibarSelectionState,
    setUploadState,
    uploadState,
    uploadProjectID,
    setUploadProjectID,
    setShowMainNav,
    openingShowed,
  } = useGlobalState();

  const {
    stationData,
    deviceWidth,
    orientation,
    getResponsiveHeight, 
    getResponsiveWidth,
  } = useUniversalState();

  const helpers = useUploadHelpers();

  const {
    clearing,
    startCamera, setStartCamera,
    creatingStation,
    changing, setChanging,
    progress,
    files, setFiles,
    cameraState, setCameraState,
    nextUploadState, setNextUploadState,
    setInitialSlideTouch,
    setSlideTouch,
    sliderOptions,
    location,
    manualStationObj,
    manualImageObj,


    animatedSliderStyles,
    

    findSliderOptionLayout,
    handleSlideEnd,
    getDeviceDirection,
    clearPhotos,
    parseManualPic,
    handleImgUpload,


    styles
  } = helpers



  const renderPage = () => {
    switch (uploadState) {
      case 'auto':
        return <AutoPage useUploadHelpers={helpers} />;
      case 'manual':
        return <ManualPage useUploadHelpers={helpers} />;
    }
  };

  const renderCamera = () => {
    switch (cameraState) {
      case 'ar':
        return orientation !== 'landscape' ?
            <ARCamera useUploadHelpers={helpers}/>
          : null;
      case 'pam':
        return (
          <GuidedCamera useUploadHelpers={helpers}/>
        );
    }
  }

  return (
    <>
      {uploadProjectID.length > 0 &&
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: getResponsiveHeight(75),
                  paddingBottom: getResponsiveHeight(20),
                  borderColor: '#rgba(204,204,204,0.6)',
                  borderBottomWidth: 1,
                  alignItems: 'center',
                }}
              >
                <TouchableOpacity
                  style={{ width: getResponsiveWidth(30) }}
                  onPress={() => {
                    const station = stationData.filter((station) => station.stationID === uploadProjectID)[0];
                    if (!Object.keys(station.stationData).length && openingShowed) {
                      setOmnibarSelectionState('open');
                      setShowMainNav(false);
                    } else {
                      if (files.length) {
                        setChanging(true);
                        setNextUploadState('projects');
                      } else {
                        if (files.length) {
                          setChanging(true);
                          setNextUploadState('projects');
                        } else {
                          setUploadState('');
                          clearPhotos();
                          setUploadProjectID('');
                          setShowMainNav(true);
                        }
                      }
                    }}
                  >
                    <EcoBackArrow />
                  </TouchableOpacity>
                  <Text
                    numberOfLines={1}
                    style={{ fontSize: 18, color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', maxWidth: 331 }}
                  >
                    {stationData.length &&
                      stationData.filter((station) => station.stationID === uploadProjectID)[0].stationName}
                  </Text>
                </View>
                <View
                  onTouchEnd={(e) => {
                    handleSlideEnd(e);
                  }}
                  style={{
                    height: 100,
                    width: deviceWidth * 0.92,
                    position: 'absolute',
                    zIndex: 100000,
                    top: 110,
                    left: 0,
                  }}
                ></View>
                <View
                  style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 24, position: 'relative' }}
                >
                  <EcoBackArrow />
                </TouchableOpacity>
                <Text
                  numberOfLines={1}
                  style={{ fontSize: getResponsiveHeight(18), color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', maxWidth: getResponsiveWidth(331) }}
                >
                  {stationData.length &&
                    stationData.filter((station) => station.stationID === uploadProjectID)[0].stationName}
                </Text>
              </View>
              {/* <View
                onTouchStart={(e) => setInitialSlideTouch(e.nativeEvent.locationX)}
                onTouchMove={(e) => setSlideTouch(e.nativeEvent.locationX)}
                onTouchEnd={(e) => {
                  handleSlideEnd(e);
                }}
                style={{
                  height: getResponsiveHeight(100),
                  width: deviceWidth * 0.92,
                  position: 'absolute',
                  zIndex: 100000,
                  top: getResponsiveHeight(110),
                  left: 0,
                }}
              ></View> */}
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: getResponsiveHeight(24), position: 'relative' }}
              >
                <Animated.View
                  style={[
                    sliderOptions.auto && {
                      height: sliderOptions.auto.height,
                      width: getResponsiveWidth(100),
                      position: 'absolute',
                      top: 0,
                      borderBottomWidth: 1.75,
                      borderBottomColor: '#ededed',
                      paddingBottom: getResponsiveHeight(4),
                    },
                    animatedSliderStyles,
                  ]}
                ></Animated.View>
                <TouchableOpacity
                  onLayout={(e) => {
                    findSliderOptionLayout(e.nativeEvent.layout, 'camera');
                  }}
                  onPress={() => {
                    setNextUploadState('camera');
                    if (uploadState !== 'camera' && files.length) {
                      setChanging(true);
                    } else if (!files.length && uploadState !== 'camera') {
                      setUploadState('camera');
                    }
                    stationData.filter((station) => station.stationID === uploadProjectID)[0].coordinates.length ?
                      setCameraState('ar')
                    : setCameraState('pam');
                  }}
                >
                  <Text style={uploadState === 'camera' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                    Camera
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onLayout={(e) => {
                    findSliderOptionLayout(e.nativeEvent.layout, 'auto');
                  }}
                  onPress={() => {
                    setNextUploadState('auto');
                    if (uploadState !== 'auto' && files.length) {
                      setChanging(true);
                    } else if (!files.length && uploadState !== 'auto') {
                      setUploadState('auto');
                    }
                  }}
                >
                  <Text style={uploadState === 'auto' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                    Auto
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onLayout={(e) => {
                    findSliderOptionLayout(e.nativeEvent.layout, 'manual');
                  }}
                  onPress={() => {
                    setNextUploadState('manual');
                    if (uploadState !== 'manual' && files.length) {
                      setChanging(true);
                    } else if (!files.length && uploadState !== 'manual') {
                      setUploadState('manual');
                    }
                  }}
                >
                  <Text style={uploadState === 'manual' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                    Manual
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {(!changing && !clearing) && renderPage()}
            {uploadState === "camera" &&  renderCamera()}
            {changing && <Changing useUploadHelpers={helpers} />}
            {clearing && <Clearing useUploadHelpers={helpers} />}
          </View>
      }
      {!uploadProjectID.length && <StationList useUploadHelpers={helpers} />}
      {creatingStation && <CreatingStation useUploadHelpers={helpers} />}
    </>
  );
};

export default Upload;
