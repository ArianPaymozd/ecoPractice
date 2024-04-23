import { useUniversalState } from '../../../Context';
import { useState } from 'react';
import { useGlobalState } from '../../Context';
import Config from '../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg } from '../../helpers/fetchHelpers';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
const REACT_APP_ECOSNAP_SERVER = Config.ECOSNAP_SERVER;
const useAlertHelpers = () => {

  // CONTEXT VALUES
  const { 
    setShowMainNav, 
    setHasRequest 
  } = useGlobalState();

  const {
    orgs,
    userEmail,
    setOrgs,
    setOrgCode,
    setLogo,
    setPopupMsgState,
    setClearPopupState,
    orgCode
  } = useUniversalState();
      
      
      
      
  // STATE VALUES
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [previewAsset, setPreviewAsset] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [denying, setDenying] = useState(false);
  const [requestState, setRequestState] = useState('incoming');
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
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
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
      
      
      
      
  // FUNCTIONS
  const returnIncomingRequests = () => {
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
    return requests
  };

  const returnPendingRequests = () => {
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
    return requests
  };
        
      
      
      
      
  // HANDLERS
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
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);

      setClearing(false);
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
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);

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
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);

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
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);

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


      
      
    return {
      selectedRequest, setSelectedRequest,
      previewAsset, setPreviewAsset,
      showPreview, setShowPreview,
      clearing, setClearing,
      withdrawing, setWithdrawing,
      denying, setDenying,
      requestState, setRequestState,



      dirs,



      returnIncomingRequests,
      returnPendingRequests,




      handleClearAll,
      handleAcceptRequest,
      handleDenyRequest,
      handleWithdrawRequest,
      handleSelectRequest,
    }
  }
      
  export default useAlertHelpers;