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
import UploadOptions from './pages/UploadOptions';
import SinglePhotoManual from './pages/SinglePhotoManual';
import NameOneOff from './popups/NameOneOff';
import MissingInfo from './popups/MissingInfo';
import MissingDirection from './popups/MissingDirection';
import SvgButton from '../../ecoUI/SvgButton';
import Picker from '../../universalComponents/Picker';
import NameUnsortedStation from './popups/NameUnsortedStation';
import UnsortedWarning from './popups/UnsortedWarning';
import { replaceProjectID } from '../../slices/globalDataSlice';
import { replaceAppState } from '../../slices/globalValuesSlice';
import { useDispatch } from 'react-redux';


const Upload = () => {
  const {
    setOmnibarSelectionState,
    setUploadState,
    uploadState,
    uploadProjectID,
    setUploadProjectID,
    setShowMainNav,
    openingShowed,
    setLeaving,
    getStations
  } = useGlobalState();

  const {
    stationData,
    deviceWidth,
    orientation,
    getResponsiveHeight, 
    getResponsiveWidth,
    projects,
  } = useUniversalState();

  const helpers = useUploadHelpers();

  const {
    showUploadOptions, setShowUploadOptions,
    selectedStation,
    selectedStationImages,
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
    showNameOneOff, setShowNameOneOff,
    showMissingInfoPopup, setShowMissingInfoPopup,
    showMissingDirectionPopup, setShowMissingDirectionPopup,
    showProjectPicker, setShowProjectPicker,
    selectedProject, setSelectedProject,
    showNamingUnsorted, setShowNamingUnsorted,
    showUnsortedWarning, setShowUnsortedWarning,
    allProjectNames, setAllProjectNames,


    animatedSliderStyles,
    

    findSliderOptionLayout,
    handleSlideEnd,
    getDeviceDirection,
    clearPhotos,
    parseManualPic,
    handleImgUpload,
    handleDeleteOneOff,


    styles
  } = helpers

  const dispatch = useDispatch();

  const renderPage = () => {
    switch (uploadState) {
      case 'auto':
        return selectedStation && selectedStation.numDirections !== undefined ? <AutoPage useUploadHelpers={helpers} /> : null;
      case 'manual':
        return selectedStation.numDirections > 1 ? <ManualPage useUploadHelpers={helpers} /> : <SinglePhotoManual useUploadHelpers={helpers} />;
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
            {uploadState !== "camera" && 
              <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: getResponsiveHeight(60),
                    paddingBottom: getResponsiveHeight(20),
                    borderColor: '#rgba(204,204,204,0.6)',
                    borderBottomWidth: 1,
                    alignItems: 'center',
                  }}
                >
                  <SvgButton
                    style={{ marginRight: getResponsiveWidth(15) }}
                    onPress={async () => {
                      if (
                        selectedStation.projectName === 'Unsorted' &&
                        (files.length || !files.length)
                      ) {
                        clearPhotos();
                        await handleDeleteOneOff();
                        dispatch(replaceProjectID(''));
                        dispatch(replaceAppState(0));
                      } else if (!selectedStationImages.length && openingShowed) {
                        setLeaving(true)
                      } else {
                        if (selectedStation?.oneOff === true) {
                          await handleDeleteOneOff()
                          await getStations()
                        }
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
                  </SvgButton>
                  <Text
                    numberOfLines={1}
                    style={{ fontSize: getResponsiveHeight(17), color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', maxWidth: getResponsiveWidth(331) }}
                  >
                    {selectedStation &&
                      selectedStation.stationName}
                  </Text>
                </View>
                <View
                  onTouchEnd={(e) => {
                    handleSlideEnd(e);
                  }}
                  style={{
                    height: getResponsiveHeight(100),
                    width: deviceWidth * 0.92,
                    position: 'absolute',
                    zIndex: 100000,
                    top: getResponsiveHeight(92),
                    left: 0,
                  }}
                ></View>
                <View
                  style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: getResponsiveHeight(24), position: 'relative' }}
                >
                  <Animated.View
                    style={[
                      (sliderOptions.auto || sliderOptions.manual) && {
                        height: sliderOptions.auto ? sliderOptions.auto.height : sliderOptions.manual.height,
                        width: getResponsiveWidth(100),
                        position: 'absolute',
                        top: 0,
                        borderBottomWidth: 1.75,
                        borderBottomColor: '#ededed',
                        paddingBottom: getResponsiveHeight(8),
                      },
                      animatedSliderStyles,
                    ]}
                  ></Animated.View>
                  {selectedStation.manual !== true && <TouchableOpacity
                    hitSlop={{ top: 10, bottom: 10 }}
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
                      selectedStation.stationLat + selectedStation.stationLng !== 0 ?
                        setCameraState('ar')
                      : setCameraState('pam');
                    }}
                  >
                    <Text style={uploadState === 'camera' ? styles.uploadChoiceSelect : styles.uploadChoiceUnselect}>
                      Camera
                    </Text>
                  </TouchableOpacity>}
                  {selectedStation.manual !== true && <TouchableOpacity
                    hitSlop={{ top: 10, bottom: 10 }}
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
                  </TouchableOpacity>}
                  {(
                    selectedStation.numDirections > 1 ||
                    uploadState === "manual"
                  ) 
                  && <TouchableOpacity
                  hitSlop={{ top: 10, bottom: 10 }}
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
                  </TouchableOpacity>}
                </View>
              </View>
            }
            {(!changing && !clearing) && renderPage()}
            {uploadState === "camera" &&  renderCamera()}
            {changing && <Changing useUploadHelpers={helpers} />}
            {clearing && <Clearing useUploadHelpers={helpers} />}
          </View>
      }
      {!uploadProjectID.length && <StationList useUploadHelpers={helpers} />}
      {showUploadOptions && <UploadOptions useUploadHelpers={helpers} />}
      {creatingStation && <CreatingStation useUploadHelpers={helpers} />}
      {showNameOneOff && <NameOneOff useUploadHelpers={helpers} />}
      {showMissingInfoPopup && <MissingInfo useUploadHelpers={helpers} />}
      {showMissingDirectionPopup && <MissingDirection useUploadHelpers={helpers} />}
      {showNamingUnsorted && <NameUnsortedStation useUploadHelpers={helpers} />}
      {showUnsortedWarning && <UnsortedWarning useUploadHelpers={helpers} />}
      {showProjectPicker && 
        <Picker 
          name={`Select Project Location`}
          toggler={setShowProjectPicker}
          items={allProjectNames}
          selected={selectedProject}
          set={setSelectedProject}
          auto={true}
          //seems like the 'set' is the value of the obj rather than an obj?
        />
      }
    </>
  );
};

export default Upload;
