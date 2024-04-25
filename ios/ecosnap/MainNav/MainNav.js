import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../layoutHelpers';
import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';

import EcoCloudUpload from '../assets/icons/EcoCloudUpload.svg';
import EcoExport from '../assets/icons/EcoExport.svg';
import EcoGallery from '../assets/icons/EcoGallery.svg';
import EcoMap from '../assets/icons/EcoMap.svg';
import EcoLocked from '../../assets/EcoLocked.svg';
import useMainNavHelpers from './useMainNavHelpers';
import Leaving from './popups/Leaving';

const MainNav = () => {
  const {
    setOmnibarSelectionState,
    omnibarSelectionState,
    leaving,
    setUploadProjectID,
    showMainNav,
  } = useGlobalState();

  const { 
    projects, 
    projectID, 
    userEmail, 
    isConnected, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();

  const helpers = useMainNavHelpers()
  const {
    styles
  } = helpers

  return (
    <>
      {leaving &&
        <Leaving useMainNavHelpers={helpers} />
      }
      {showMainNav && (
        <View style={{ ...gridArea(844, 9, [735, 0, 844, 9]), ...styles.mainNavBar }}>
          <View style={{height: getResponsiveHeight(45), width: getResponsiveWidth(42), marginLeft: getResponsiveWidth(34), justifyContent: 'center' }}>
            <TouchableOpacity
              style={{ alignItems: 'center' }}
              onPress={() => {
                setUploadProjectID('');
                setOmnibarSelectionState('upload');
              }}
              disabled={
                !projects
                  .find((project) => project.projectID === projectID)
                  .users.find((user) => user.email === userEmail).edit
              }
            >
              {!projects
                .find((project) => project.projectID === projectID)
                .users.find((user) => user.email === userEmail).edit && (
                <View style={{ position: 'absolute', top: getResponsiveHeight(-10), right: getResponsiveWidth(20) }}>
                  <EcoLocked
                    width={getResponsiveWidth(11)}
                    height={getResponsiveHeight(13)}
                    stroke={omnibarSelectionState !== 'upload' ? '#818181' : '#F1F1F1'}
                  />
                </View>
              )}
              <EcoCloudUpload
                width={getResponsiveWidth(24)}
                height={getResponsiveHeight(20)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState !== 'upload' ? '#818181' : '#F1F1F1'}
              />
              <Text style={{ fontSize: getResponsiveHeight(13), color: omnibarSelectionState === 'upload' ? '#F1F1F1' : '#818181' }}>Upload</Text>
            </TouchableOpacity>
          </View>
          <View style={{height: getResponsiveHeight(45), width: getResponsiveWidth(42), marginLeft: getResponsiveWidth(53), justifyContent: 'center' }}>
            <TouchableOpacity
              style={{ alignItems: 'center' }}
              onPress={() => {
                setUploadProjectID('');
                setOmnibarSelectionState('gallery');
              }}
            >
              <EcoGallery
                width={getResponsiveWidth(24)}
                height={getResponsiveHeight(20)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState === 'gallery' ? '#F1F1F1' : '#818181'}
              />
              <Text style={{ fontSize: getResponsiveHeight(13), color: omnibarSelectionState === 'gallery' ? '#F1F1F1' : '#818181' }}>Gallery</Text>
            </TouchableOpacity>
          </View>
          <View style={{height: getResponsiveHeight(45), width: getResponsiveWidth(42), marginLeft: getResponsiveWidth(53), justifyContent: 'center' }}>
            <TouchableOpacity
              style={{ alignItems: 'center' }}
              onPress={() => {
                setUploadProjectID('');
                setOmnibarSelectionState('map');
              }}
              disabled={!isConnected}
            >
              {!isConnected && (
                <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
                  <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
                </View>
              )}
              <EcoMap
                width={getResponsiveWidth(24)}
                height={getResponsiveHeight(20)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState === 'map' ? '#F1F1F1' : '#818181'}
              />
              <Text style={{ fontSize: getResponsiveHeight(13), color: omnibarSelectionState === 'map' ? '#F1F1F1' : '#818181' }}>Map</Text>
            </TouchableOpacity>
          </View>
          <View style={{height: getResponsiveHeight(45), width: getResponsiveWidth(42), marginLeft: getResponsiveWidth(53), justifyContent: 'center' }}>
            <TouchableOpacity
              style={{ alignItems: 'center' }}
              onPress={() => {
                setUploadProjectID('');
                setOmnibarSelectionState('export');
              }}
              disabled={!isConnected}
            >
              {!isConnected && (
                <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
                  <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
                </View>
              )}
              <EcoExport
                width={getResponsiveWidth(24)}
                height={getResponsiveHeight(20)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState === 'export' ? '#F1F1F1' : '#818181'}
              />
              <Text style={{ fontSize: getResponsiveHeight(13), color: omnibarSelectionState === 'export' ? '#F1F1F1' : '#818181' }}>Export</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
};

export default MainNav;
