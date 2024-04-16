import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../layoutHelpers';
import { useGlobalState } from './Context';
import { useUniversalState } from '../Context';

import EcoCloudUpload from './assets/icons/EcoCloudUpload.svg';
import EcoExport from './assets/icons/EcoExport.svg';
import EcoGallery from './assets/icons/EcoGallery.svg';
import EcoMap from './assets/icons/EcoMap.svg';
import EcoLocked from '../assets/EcoLocked.svg';
import { useEffect } from 'react';

const MainNav = () => {
  const {
    setOmnibarSelectionState,
    omnibarSelectionState,
    leaving,
    setLeaving,
    setUploadProjectID,
    showMainNav,
    getStations,
  } = useGlobalState();
  const { 
    setAppState, 
    projects, 
    projectID, 
    userEmail, 
    isConnected, 
    stationID, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();

  const handleOffline = async (state) => {
    if (!state) {
      if (omnibarSelectionState === 'gallery' || omnibarSelectionState === 'upload') {
        return;
      }
      const projObj = await getStations();
      const station = projObj.find((station) => station.stationID === stationID);
      if (stationID && Object.keys(station.stationData).length !== 0) {
        setOmnibarSelectionState('gallery');
      }
    }
  };
  useEffect(() => {
    handleOffline(isConnected);
  }, [isConnected]);

  return (
    <>
      {leaving ?
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 999 }}>
          <View
            style={{
              ...gridArea(844, 9, [308, 1, 535, 8]),
              ...styles.leavePopup,
              paddingHorizontal: getResponsiveWidth(16),
              paddingVertical: getResponsiveHeight(24),
            }}
          >
            <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
              Leave EcoSnap
            </Text>
            <Text
              style={{
                ...styles.leavePopupBodyText,
                marginTop: getResponsiveHeight(20),
                fontSize: getResponsiveHeight(13),
              }}
            >
              Are you sure you want to leave<Text style={{ fontFamily: 'Poppins-SemiBold' }}> EcoSnap</Text>? You will
              return to <Text style={{ fontFamily: 'Poppins-SemiBold' }}>EcoSphere</Text>.
            </Text>
            <View style={{ marginTop: getResponsiveHeight(52), flexDirection: 'row', justifyContent: 'space-between' }}>
              {/* <Button title="Cancel" onPress={() => setLeaving(false)} />
            <Button title="Leave" onPress={() => {
              setAppState(0);
              setProjectID("")
            }} /> */}
              <TouchableOpacity
                style={{
                  ...styles.leavePopupCancel,
                  width: getResponsiveWidth(155),
                  paddingVertical: getResponsiveHeight(13),
                }}
                onPress={() => setLeaving(false)}
              >
                <Text style={{ ...styles.leavePopupBtnText, fontSize: getResponsiveHeight(14) }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  ...styles.leavePopupBtn,
                  width: getResponsiveWidth(155),
                  paddingVertical: getResponsiveHeight(13),
                }}
                onPress={() => {
                  setAppState(0);
                }}
              >
                <Text style={{ ...styles.leavePopupBtnText, fontSize: getResponsiveHeight(14) }}>Leave</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      : null}
      {showMainNav && (
        <View style={{ ...gridArea(844, 9, [735, 0, 844, 9]), ...styles.mainNavBar }}>
          <View style={{ ...gridArea(844, 9, [0, 1, 844, 2]), justifyContent: 'center' }}>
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
                width={getResponsiveWidth(22)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState !== 'upload' ? '#818181' : '#F1F1F1'}
              />
              <Text style={{ color: omnibarSelectionState === 'upload' ? '#F1F1F1' : '#818181' }}>Upload</Text>
            </TouchableOpacity>
          </View>
          <View style={{ ...gridArea(844, 9, [0, 3, 844, 4]), justifyContent: 'center' }}>
            <TouchableOpacity
              style={{ alignItems: 'center' }}
              onPress={() => {
                setUploadProjectID('');
                setOmnibarSelectionState('gallery');
              }}
            >
              <EcoGallery
                width={getResponsiveWidth(22)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState === 'gallery' ? '#F1F1F1' : '#818181'}
              />
              <Text style={{ color: omnibarSelectionState === 'gallery' ? '#F1F1F1' : '#818181' }}>Gallery</Text>
            </TouchableOpacity>
          </View>
          <View style={{ ...gridArea(844, 9, [0, 5, 844, 6]), justifyContent: 'center' }}>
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
                width={getResponsiveWidth(22)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState === 'map' ? '#F1F1F1' : '#818181'}
              />
              <Text style={{ color: omnibarSelectionState === 'map' ? '#F1F1F1' : '#818181' }}>Map</Text>
            </TouchableOpacity>
          </View>
          <View style={{ ...gridArea(844, 9, [0, 7, 844, 8]), justifyContent: 'center' }}>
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
                width={getResponsiveWidth(22)}
                style={{ marginBottom: getResponsiveHeight(8) }}
                stroke={omnibarSelectionState === 'export' ? '#F1F1F1' : '#818181'}
              />
              <Text style={{ color: omnibarSelectionState === 'export' ? '#F1F1F1' : '#818181' }}>Export</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  project: {
    height: 100,
    margin: 10,
    marginTop: 50,
    borderWidth: 1,
    padding: 10,
  },
  assetButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
  },

  mainNavBar: {
    borderRadius: 14,
    zIndex: 2,
    backgroundColor: '#2A2A2A',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leavePopup: {
    borderRadius: 7,
    backgroundColor: '#1E1E1E',
  },
  leavePopupBodyText: {
    fontFamily: 'Poppins-Regular',
    color: '#F1F1F1',
  },
  leavePopupCancel: {
    borderColor: '#5d5d5d',
    borderWidth: 1.5,
    borderRadius: 9999,
    alignItems: 'center',
  },
  leavePopupBtn: {
    borderRadius: 9999,
    backgroundColor: '#cf6679',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leavePopupBtnText: {
    fontFamily: 'Poppins-Bold',
    color: '#f1f1f1',
  },
});

export default MainNav;
