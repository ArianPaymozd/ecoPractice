import { Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../layoutHelpers';
import { useUniversalState } from '../../Context';
import EcoRightArrow from '../../assets/EcoRightArrow.svg';
import EcoTrashRed from '../assets/icons/EcoTrashRed.svg';
import { useState } from 'react';
import { useGlobalState } from '../Context';
import Config from '../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EcoBack from '../assets/icons/EcoBack.svg';
import ImageLoader from '../../ImageLoader';
import { LinearGradient } from 'expo-linear-gradient';
import { checkOrg } from '../helpers/fetchHelpers';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
const REACT_APP_ECOSNAP_SERVER = Config.ECOSNAP_SERVER;

const Alerts = () => {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [previewAsset, setPreviewAsset] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [clearing, setClearinng] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [denying, setDenying] = useState(false);
  const { setShowMainNav, setHasRequest } = useGlobalState();
  const [requestState, setRequestState] = useState('incoming');
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    orgs,
    userEmail,
    setOrgs,
    setOrgCode,
    setLogo,
    setPopupMsgState,
    setClearPopupState,
  } = useUniversalState();

  const handleClearAll = async () => {
    try {
      if (requestState === 'incoming') {
        for (const org of orgs) {
          if (
            org.mergeRequests &&
            org.mergeRequests.length &&
            org.userList.find((i) => i.email === userEmail).role < 2
          ) {
            for (const request of org.mergeRequests) {
              await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/remove-request`, {
                method: 'POST',
                headers: {
                  Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
              });
            }
          }
        }
      } else {
        for (const org of orgs) {
          if (org.mergeRequests && org.mergeRequests.length) {
            for (const request of org.mergeRequests) {
              if (request.user.email === userEmail) {
                await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/remove-request`, {
                  method: 'POST',
                  headers: {
                    Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify(request),
                });
              }
            }
          }
        }
      }
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, rgCode);

      setClearinng(false);
      setShowMainNav(true);
      setPopupMsgState({ message: `All requests cleared`, success: true });
      setClearPopupState(true);
    } catch (error) {
      setPopupMsgState({ message: `Clearing requests failed`, success: false });
      setClearPopupState(true);
    }
  };

  const handleAcceptRequest = async () => {
    try {
      if (selectedRequest.destination === 'project') {
        await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project/copy`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            stationID: selectedRequest.assetID,
            newStationID: selectedRequest.newAssetID,
            projectID: selectedRequest.projectID,
            newProjectID: selectedRequest.newProjectID,
            creator: selectedRequest.user.name,
          }),
        });
      } else {
        await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project/merge`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            stationID: selectedRequest.assetID,
            newStationID: selectedRequest.newAssetID,
            projectID: selectedRequest.projectID,
            newProjectID: selectedRequest.newProjectID,
          }),
        });
      }
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/remove-request`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRequest),
      });
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, rgCode);

      setShowPreview(false);
      setShowMainNav(true);
      setSelectedRequest(null);
      setPopupMsgState({ message: 'Request accepted', success: true });
      setClearPopupState(true);
    } catch (error) {
      setPopupMsgState({ message: 'Request acceptance failed', success: false });
      setClearPopupState(true);
    }
  };

  const handleDenyRequest = async () => {
    try {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/remove-request`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRequest),
      });
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, rgCode);

      setDenying(false);
      setShowPreview(false);
      setShowMainNav(true);
      setSelectedRequest(null);
      setPopupMsgState({ message: 'Request denied', success: true });
      setClearPopupState(true);
    } catch (error) {
      setPopupMsgState({ message: 'Request denial failed', success: false });
      setClearPopupState(true);
    }
  };

  const handleWithdrawRequest = async () => {
    try {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/remove-request`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRequest),
      });
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, rgCode);

      setWithdrawing(false);
      setShowMainNav(true);
      setSelectedRequest(null);
      setPopupMsgState({ message: 'Request withdrawn', success: true });
      setClearPopupState(true);
    } catch (error) {
      setPopupMsgState({ message: 'Request withdrawal failed', success: false });
      setClearPopupState(true);
    }
  };

  const handleSelectRequest = async (request) => {
    const dirs = [
      { label: 'North', value: 'N' },
      { label: 'North East', value: 'NE' },
      { label: 'East', value: 'E' },
      { label: 'South East', value: 'SE' },
      { label: 'South', value: 'S' },
      { label: 'South West', value: 'SW' },
      { label: 'West', value: 'W' },
      { label: 'North West', value: 'NW' },
    ];

    const stationData = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        stationID: request.assetID,
      }),
    });
    const station = await stationData.json();
    let renewed = false;
    for (const date of Object.keys(station.stationData)) {
      for (const dir of dirs) {
        const expiration =
          (
            station.stationData[date][dir.value] &&
            station.stationData[date][dir.value].fileData &&
            station.stationData[date][dir.value].fileData.length
          ) ?
            parseInt(station.stationData[date][dir.value].fileData.split('Expires=')[1].split('&')[0])
          : Date.now();
        if (Date.now() / 1000 > expiration) {
          await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project/renew`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            },
            body: JSON.stringify({
              stationID: station.stationID,
              date: date,
              dir: dir.value,
              image: station.stationData[date][dir.value].fileData,
              projectID: station.projectID,
            }),
          });
          renewed = true;
        }
      }
    }

    if (renewed) {
      const newStationData = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          stationID: request.assetID,
        }),
      });
      const newStation = await newStationData.json();
      setSelectedRequest(request);
      setPreviewAsset(newStation);
      setShowMainNav(false);
      setShowPreview(true);
    } else {
      setSelectedRequest(request);
      setPreviewAsset(station);
      setShowMainNav(false);
      setShowPreview(true);
    }
  };

  const renderRequests = () => {
    let requests = [];
    for (const org of orgs) {
      if (
        org.mergeRequests &&
        org.mergeRequests.length &&
        org.userList.find((i) => i.email === userEmail) &&
        org.userList.find((i) => i.email === userEmail).role < 2
      ) {
        requests = [...requests, ...org.mergeRequests];
      }
    }
    return requests.map((request) => {
      return (
        <TouchableOpacity
          onPress={() => handleSelectRequest(request)}
          style={{
            paddingHorizontal: getResponsiveWidth(16),
            height: getResponsiveHeight(144),
            borderTopWidth: 1,
            borderColor: 'rgba(204, 204, 204, 0.24)',
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(15),
              marginTop: getResponsiveHeight(16),
              maxWidth: getResponsiveWidth(323),
            }}
          >
            {request.user.name}
          </Text>
          <Text
            numberOfLines={1}
            style={{
              color: '#EDEDED',
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(4),
              maxWidth: getResponsiveWidth(323),
            }}
          >
            {request.org.orgName}
          </Text>
          <Text
            numberOfLines={1}
            style={{
              maxWidth: getResponsiveWidth(323),
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(14),
              marginTop: getResponsiveHeight(24),
            }}
          >
            {request.assetName}
          </Text>
          <Text
            style={{
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(4),
            }}
          >
            Incoming {request.destination === 'project' ? 'copy' : 'merge'} request
          </Text>
          <View
            style={{
              height: getResponsiveHeight(144),
              position: 'absolute',
              top: 0,
              right: getResponsiveWidth(16),
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <EcoRightArrow width={getResponsiveWidth(10)} height={getResponsiveHeight(17)} />
          </View>
        </TouchableOpacity>
      );
    });
  };

  const renderUserRequests = () => {
    let requests = [];
    for (const org of orgs) {
      if (org.mergeRequests && org.mergeRequests.length) {
        for (const request of org.mergeRequests) {
          if (request.user.email === userEmail) {
            requests.push(request);
          }
        }
      }
    }
    return requests.map((request) => {
      return (
        <View
          style={{
            paddingHorizontal: getResponsiveWidth(16),
            height: getResponsiveHeight(121),
            borderTopWidth: 1,
            borderColor: 'rgba(204, 204, 204, 0.24)',
          }}
        >
          <Text
            style={{
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(15),
              marginTop: getResponsiveHeight(16),
            }}
          >
            {request.destination === 'project' ? 'Copy' : 'Merge'} Request
          </Text>
          <Text
            numberOfLines={1}
            style={{
              color: '#EDEDED',
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(4),
              maxWidth: getResponsiveWidth(323),
            }}
          >
            {request.org.orgName}
          </Text>
          {request.destination === 'project' ?
            <Text
              numberOfLines={2}
              style={{
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-SemiBold',
                color: '#F1F1F1',
                marginTop: getResponsiveHeight(24),
                maxWidth: getResponsiveWidth(323),
              }}
            >
              Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Copying</Text> {request.assetName}{' '}
              <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text> {request.projectName}
            </Text>
          : <Text
              numberOfLines={2}
              style={{
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-SemiBold',
                color: '#F1F1F1',
                marginTop: getResponsiveHeight(24),
                maxWidth: getResponsiveWidth(323),
              }}
            >
              Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Merging</Text> {request.assetName}{' '}
              <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text> {request.newAssetName}
            </Text>
          }
          <View
            style={{
              height: getResponsiveHeight(121),
              position: 'absolute',
              top: 0,
              right: getResponsiveWidth(16),
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setSelectedRequest(request);
                setShowMainNav(false);
                setWithdrawing(true);
              }}
            >
              <EcoTrashRed width={getResponsiveWidth(19)} height={getResponsiveHeight(25)} />
            </TouchableOpacity>
          </View>
        </View>
      );
    });
  };

  const renderPreviewImages = () => {
    const dirs = [
      { label: 'North', value: 'N' },
      { label: 'North East', value: 'NE' },
      { label: 'East', value: 'E' },
      { label: 'South East', value: 'SE' },
      { label: 'South', value: 'S' },
      { label: 'South West', value: 'SW' },
      { label: 'West', value: 'W' },
      { label: 'North West', value: 'NW' },
    ];

    return Object.keys(previewAsset.stationData).map((date, idx) => {
      return (
        <>
          <Text
            style={{
              color: '#CCCCCC',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(15),
              marginBottom: getResponsiveHeight(16),
            }}
          >
            {date}
          </Text>
          {dirs
            .filter(
              (i) =>
                previewAsset.stationData[date][i.value] &&
                previewAsset.stationData[date][i.value].fileData &&
                previewAsset.stationData[date][i.value].fileData.length
            )
            .map((dir, dirIDX) => {
              return (
                <>
                  <ImageLoader
                    style={{
                      width: getResponsiveWidth(358),
                      height: getResponsiveHeight(159),
                      borderRadius: 7,
                    }}
                    img={previewAsset.stationData[date][dir.value].fileData}
                  />
                  <Text
                    style={{
                      color: '#CCCCCC',
                      fontFamily: 'Poppins-Regular',
                      fontSize: getResponsiveHeight(14),
                      marginTop: getResponsiveWidth(8),
                      marginBottom: getResponsiveHeight(32),
                    }}
                  >
                    {dir.label}
                  </Text>
                </>
              );
            })}
        </>
      );
    });
  };

  const preview = (
    <View
      style={{
        ...gridArea(844, 9, [0, 0, 844, 9]),
        backgroundColor: '#1E1E1E',
        zIndex: 99999999,
      }}
    >
      <View
        style={{
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(82),
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            style={{
              width: getResponsiveWidth(30),
            }}
            onPress={() => {
              setShowPreview(false);
              setShowMainNav(true);
            }}
          >
            <EcoBack width={getResponsiveWidth(10)} height={getResponsiveHeight(17)} />
          </TouchableOpacity>
          <Text
            style={{
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(20),
            }}
          >
            {selectedRequest && selectedRequest.destination === 'project' ? 'Copy' : 'Merge'} Request
          </Text>
        </View>
        <Text
          numberOfLines={1}
          style={{
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-SemiBold',
            color: '#F1F1F1',
            marginTop: getResponsiveHeight(37),
            maxWidth: getResponsiveWidth(358),
          }}
        >
          {selectedRequest && selectedRequest.user.name}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Regular',
            color: '#EDEDED',
            marginTop: getResponsiveHeight(4),
            maxWidth: getResponsiveWidth(358),
          }}
        >
          {selectedRequest && selectedRequest.org.orgName}
        </Text>
        {selectedRequest && selectedRequest.destination === 'project' ?
          <Text
            numberOfLines={2}
            style={{
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
              marginTop: getResponsiveHeight(20),
              maxWidth: getResponsiveWidth(358),
            }}
          >
            Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Copying</Text> {selectedRequest.assetName}{' '}
            <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text> {selectedRequest.projectName}
          </Text>
        : <Text
            numberOfLines={2}
            style={{
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
              marginTop: getResponsiveHeight(20),
              maxWidth: getResponsiveWidth(358),
            }}
          >
            Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Merging</Text>{' '}
            {selectedRequest && selectedRequest.assetName} <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text>{' '}
            {selectedRequest && selectedRequest.newAssetName}
          </Text>
        }
      </View>
      <View
        style={{
          height: 1,
          backgroundColor: '#CCCCCC',
          opacity: 0.24,
          marginTop: getResponsiveHeight(10),
        }}
      />
      <ScrollView
        style={{
          paddingHorizontal: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(24),
        }}
      >
        <Pressable>{previewAsset && renderPreviewImages()}</Pressable>
        <View
          style={{
            height: getResponsiveHeight(108),
          }}
        />
      </ScrollView>
      <LinearGradient
        start={[0, 0]}
        end={[0, 1]}
        colors={['transparent', '#222222']}
        style={{
          height: getResponsiveHeight(108),
          paddingHorizontal: getResponsiveWidth(16),
          width: '100%',
          position: 'absolute',
          bottom: 0,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setShowMainNav(false);
            setDenying(true);
          }}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: getResponsiveHeight(48),
            width: getResponsiveWidth(171),
            backgroundColor: '#CF6679',
            marginRight: getResponsiveWidth(16),
            borderRadius: 29,
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(16),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
            }}
          >
            Deny
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAcceptRequest()}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: getResponsiveHeight(48),
            width: getResponsiveWidth(171),
            backgroundColor: '#76B1CC',
            borderRadius: 29,
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(16),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
            }}
          >
            Approve
          </Text>
        </TouchableOpacity>
      </LinearGradient>
      {denying && (
        <>
          <View
            style={{
              ...gridArea(844, 9, [0, 0, 844, 9]),
              backgroundColor: 'rgba(0, 0, 0, 0.83)',
            }}
          />
          <View
            style={{
              ...gridArea(844, 9, [298, 1, 545, 8]),
              backgroundColor: '#1E1E1E',
              borderRadius: 7,
              paddingHorizontal: getResponsiveWidth(16),
              paddingVertical: getResponsiveHeight(24),
            }}
          >
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(16),
                color: '#F1F1F1',
              }}
            >
              Deny Request
            </Text>
            <Text
              style={{
                marginTop: getResponsiveHeight(16),
                fontSize: getResponsiveHeight(13.5),
                color: '#CCCCCC',
                fontFamily: 'Poppins-Regular',
              }}
            >
              Are you sure you want to deny{' '}
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>{selectedRequest.user.name}’s</Text>{' '}
              request? Doing so will require a new request submittal for future merge attempts.
            </Text>
            <View
              style={{
                width: '100%',
                position: 'absolute',
                bottom: getResponsiveHeight(24),
                left: getResponsiveWidth(16),
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: getResponsiveHeight(52),
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setDenying(false);
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  borderWidth: 1.5,
                  borderColor: '#5D5D5D',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleDenyRequest();
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  backgroundColor: '#CF6679',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                  }}
                >
                  Deny
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );

  const memberAlertPage = (
    <View
      style={{
        ...gridArea(844, 9, [0, 0, 844, 9]),
      }}
    >
      <View
        style={{
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(76),
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(24),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
            }}
          >
            Alerts
          </Text>

          <TouchableOpacity
            onPress={() => {
              setClearinng(true);
              setShowMainNav(false);
            }}
          >
            <Text style={{ fontSize: getResponsiveHeight(15), color: '#CF6679', fontFamily: 'Poppins-SemiBold' }}>
              Clear All
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            marginTop: getResponsiveHeight(44),
          }}
        >
          <TouchableOpacity
            style={{
              borderBottomWidth: requestState === 'pending' ? 2 : 0,
              borderColor: '#EDEDED',
              paddingBottom: getResponsiveHeight(4),
            }}
            onPress={() => setRequestState('pending')}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(15),
                color: requestState === 'pending' ? '#F1F1F1' : '#cccccc',
                fontFamily: requestState === 'pending' ? 'Poppins-Bold' : 'Poppins-Regular',
              }}
            >
              Pending Requests
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              borderBottomWidth: requestState === 'incoming' ? 2 : 0,
              borderColor: '#EDEDED',
              paddingBottom: getResponsiveHeight(4),
            }}
            onPress={() => setRequestState('incoming')}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(15),
                color: requestState === 'incoming' ? '#F1F1F1' : '#cccccc',
                fontFamily: requestState === 'incoming' ? 'Poppins-Bold' : 'Poppins-Regular',
              }}
            >
              Incoming Requests
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: getResponsiveHeight(4),
          }}
        >
          <View />
          <TouchableOpacity
          // onPress={() => {setShowMainNav(false); setClearinng(true)}}
          >
            <Text
              style={{
                color: '#CF6679',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(15),
              }}
            >
              {' '}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        style={{
          marginTop: getResponsiveHeight(13),
          height: getResponsiveHeight(518),
        }}
      >
        <Pressable>{requestState === 'incoming' ? renderRequests() : renderUserRequests()}</Pressable>
      </ScrollView>
      <View
        style={{
          height: getResponsiveHeight(108),
        }}
      />
      {withdrawing && (
        <>
          <View
            style={{
              ...gridArea(844, 9, [0, 0, 844, 9]),
              backgroundColor: 'rgba(0, 0, 0, 0.83)',
            }}
          />
          <View
            style={{
              ...gridArea(844, 9, [298, 1, 545, 8]),
              backgroundColor: '#1E1E1E',
              borderRadius: 7,
              paddingHorizontal: getResponsiveWidth(16),
              paddingVertical: getResponsiveHeight(24),
            }}
          >
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(16),
                color: '#F1F1F1',
              }}
            >
              Withdraw Request
            </Text>
            <Text
              style={{
                marginTop: getResponsiveHeight(16),
                fontSize: getResponsiveHeight(13.5),
                color: '#CCCCCC',
                fontFamily: 'Poppins-Regular',
              }}
            >
              Are you sure you want to withdraw your request? Doing so will require a new request submittal for future
              merge or copy attempts.
            </Text>
            <View
              style={{
                width: '100%',
                position: 'absolute',
                bottom: getResponsiveHeight(24),
                left: getResponsiveWidth(16),
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: getResponsiveHeight(52),
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setWithdrawing(false);
                  setShowMainNav(true);
                  setSelectedRequest(null);
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  borderWidth: 1.5,
                  borderColor: '#5D5D5D',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleWithdrawRequest();
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  backgroundColor: '#CF6679',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                  }}
                >
                  Withdraw
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
      {clearing && (
        <>
          <View
            style={{
              ...gridArea(844, 9, [0, 0, 844, 9]),
              backgroundColor: 'rgba(0, 0, 0, 0.83)',
            }}
          />
          <View
            style={{
              ...gridArea(844, 9, [298, 1, 545, 8]),
              backgroundColor: '#1E1E1E',
              borderRadius: 7,
              paddingHorizontal: getResponsiveWidth(16),
              paddingVertical: getResponsiveHeight(24),
            }}
          >
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(16),
                color: '#F1F1F1',
              }}
            >
              Clear All Requests
            </Text>
            <Text
              style={{
                marginTop: getResponsiveHeight(16),
                fontSize: getResponsiveHeight(13.5),
                color: '#CCCCCC',
                fontFamily: 'Poppins-Regular',
              }}
            >
              Are you sure you want to clear all current requests? Doing so will require new requests for future merge
              or copy attempts.
            </Text>
            <View
              style={{
                width: '100%',
                position: 'absolute',
                bottom: getResponsiveHeight(24),
                left: getResponsiveWidth(16),
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: getResponsiveHeight(52),
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setClearinng(false);
                  setShowMainNav(true);
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  borderWidth: 1,
                  borderColor: '#5D5D5D',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleClearAll();
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  backgroundColor: '#CF6679',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontSize: getResponsiveHeight(14),
                    fontFamily: 'Poppins-Bold',
                  }}
                >
                  Clear All
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );

  return (
    <>
      {memberAlertPage}
      {showPreview && preview}
    </>
  );
};

export default Alerts;
