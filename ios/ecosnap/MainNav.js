import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { useGlobalState } from "../Context";
import { gridArea } from './layoutHelpers';
import { useGlobalState } from './Context';
import { useUniversalState } from '../Context';

import EcoCloudUpload from './assets/icons/EcoCloudUpload.svg';
import EcoExport from './assets/icons/EcoExport.svg';
import EcoGallery from './assets/icons/EcoGallery.svg';
import EcoMap from './assets/icons/EcoMap.svg';
import EcoLocked from '../assets/EcoLocked.svg';
import { useNetInfo } from '@react-native-community/netinfo';
import { useEffect } from 'react';

const MainNav = () => {
  const { setOmnibarSelectionState, omnibarSelectionState, leaving, setLeaving, setUploadProjectID, showMainNav, getStations } = useGlobalState();
  const { setAppState, setProjectID, projects, projectID, userEmail, isConnected, stationID } = useUniversalState();

  //   const {
  //     setShowCreatePage,
  //   } = useGlobalState();

  const handleOffline = async (state) => {
    if (!state) {
      if (omnibarSelectionState === 'gallery' || omnibarSelectionState === 'upload') {
        return
      }
      const projObj = await getStations();
      const station = projObj.find((station) => station.stationID === stationID)
      if (stationID && Object.keys(station.stationData).length !== 0) {
        setOmnibarSelectionState('gallery');
      }
    }
  }
  useEffect(() => {
    handleOffline(isConnected)
  }, [isConnected])

  return (
    <>
      {leaving ?
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 999 }}>
          <View style={{ ...gridArea(844, 9, [308, 1, 535, 8]), ...styles.leavePopup }}>
            <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16, color: '#F1F1F1' }}>Leave EcoSnap</Text>
            <Text style={{ ...styles.leavePopupBodyText }}>
              Are you sure you want to leave<Text style={{ fontFamily: 'Poppins-SemiBold' }}> EcoSnap</Text>? You will
              return to <Text style={{ fontFamily: 'Poppins-SemiBold' }}>EcoSphere</Text>.
            </Text>
            <View style={{ marginTop: 52, flexDirection: 'row', justifyContent: 'space-between' }}>
              {/* <Button title="Cancel" onPress={() => setLeaving(false)} />
            <Button title="Leave" onPress={() => {
              setAppState(0);
              setProjectID("")
            }} /> */}
              <TouchableOpacity style={{ ...styles.leavePopupCancel }} onPress={() => setLeaving(false)}>
                <Text style={{ ...styles.leavePopupBtnText }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ ...styles.leavePopupBtn }}
                onPress={() => {
                  setAppState(0);
                }}
              >
                <Text style={{ ...styles.leavePopupBtnText }}>Leave</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      : null}
      {showMainNav && <View style={{ ...gridArea(844, 9, [735, 0, 844, 9]), ...styles.mainNavBar }}>
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 2]), justifyContent: 'center' }}>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={() => {
              setUploadProjectID('');
              setOmnibarSelectionState('upload');
            }}
            disabled={!projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit}
          >
            {!projects.find(project => project.projectID === projectID).users.find(user => user.email === userEmail).edit && <View style={{position: 'absolute', top: -10, right: 20}}><EcoLocked width={11} height={13} stroke={omnibarSelectionState !== 'upload' ? '#818181' : '#F1F1F1'} /></View>}
            <EcoCloudUpload
              width={22}
              style={{ marginBottom: 8 }}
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
              width={22}
              style={{ marginBottom: 8 }}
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
          {!isConnected && <View style={{position: 'absolute', top: -10, left: 20}}><EcoLocked width={11} height={13} stroke={'#818181'} /></View>}
            <EcoMap
              width={22}
              style={{ marginBottom: 8 }}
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
            {!isConnected && <View style={{position: 'absolute', top: -10, left: 20}}><EcoLocked width={11} height={13} stroke={'#818181'} /></View>}
            <EcoExport
              idth={22}
              style={{ marginBottom: 8 }}
              stroke={omnibarSelectionState === 'export' ? '#F1F1F1' : '#818181'}
            />
            <Text style={{ color: omnibarSelectionState === 'export' ? '#F1F1F1' : '#818181' }}>Export</Text>
          </TouchableOpacity>
        </View>
      </View>}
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
  page: {
    overflow: 'auto',
    flex: 0.9,
    paddingTop: 40,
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
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  leavePopupBodyText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#F1F1F1',
    marginTop: 20,
  },
  leavePopupCancel: {
    borderColor: '#5d5d5d',
    borderWidth: 1.5,
    width: 155,
    paddingVertical: 13,
    borderRadius: 9999,
    alignItems: 'center',
  },
  leavePopupBtn: {
    width: 155,
    paddingVertical: 13,
    borderRadius: 9999,
    backgroundColor: '#cf6679',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leavePopupBtnText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    color: '#f1f1f1',
  },
});

export default MainNav;
