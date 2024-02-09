import { useEffect, useState } from 'react';
import { Button, Text, TextInput, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../../Config';
import { useUniversalState } from '../../Context';

const TransferRequest = () => {
  const { deviceHeight, deviceWidth, orgCode, orgs, setHasRequest, hasRequest, setPageState, pageState, omnibarSelectionState, setOmnibarSelectionState } = useGlobalState();
  const {setPopupMsgState, setClearPopupState} = useUniversalState();
  const [org, setOrg] = useState({});
  const [transfering, setTransfering] = useState(false);
  const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

  useEffect(() => {
    const curOrg = orgs.filter((org) => org.orgCode === orgCode)[0];
    // UNCOMMENT FOR TESTING
    // if (curOrg) curOrg.transferRequests = [{user: "arian", time: Date.now()}]
    setOrg(curOrg);
  }, [orgCode]);

  const timeRemaining = () => {
    const remainingSeconds = Date.now() - org.transferRequests[0].time;
    const d = Math.floor(remainingSeconds / (3600*24));
    return d === 7 ? '1 week' : `${d} days`
  }

  const handleAcceptRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/accept`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    setHasRequest(false);
    pageState !==3 &&  setPageState(3);
    setPopupMsgState({ message: `Success: Ownership Transfered`, success: true });
    setClearPopupState(true);
  };

  const handleDenyRequest = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/deny`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    setHasRequest(false);
    pageState !== 3 && setPageState(3);
    setPopupMsgState({ message: `Success: Request Denied`, success: true });
    setClearPopupState(true);
  };

  if (!hasRequest) return;

  return (
    <>
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)'}}>
        <View style={{ ...styles.modalStyle, ...gridArea(844, 9, [222, 1, !transfering ? 604 : 500, 8]) }}>
          { !transfering 
            ? <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Bold', fontSize: 16, marginTop: 24, marginLeft: 16}}>URGENT: PENDING TRANSFER REQUEST</Text>
            : <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Bold', fontSize: 16, marginTop: 24, marginLeft: 16}}>ARE YOU SURE?</Text>
          }
          <View style={{backgroundColor: '#CF6679', marginHorizontal: 16, borderRadius: 5, marginTop: 20, padding: 16}}>
            { !transfering
              ? <>
                  <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Regular'}}>{org && org.transferRequests && org.transferRequests[0].user}
                    <Text>
                      {/* {Object.keys(org).length ? org.transferRequests[0].user : null}*/}
                    </Text>
                    <Text> is requesting ownership of </Text>
                    <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Bold',}}>{org && org.orgName}</Text>
                  </Text>
                  <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Regular', marginTop: 16}}>
                    You currently have
                    <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Bold',}}> {org && org.transferRequests && timeRemaining()} </Text>
                    to respond. Failing to do so will result in ownership being transferred to
                    <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Bold',}}>
                      {/* {Object.keys(org).length ? org.transferRequests[0].user : null}. */}
                    </Text>
                  </Text>
                  <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-Regular', marginTop: 16}}>Please select your response below.</Text>
              </>
              : <>
                <Text style={{color: '#F1F1F1', fontFamily: 'Poppins-SemiBold',}}>Are you sure you want to transfer ownership of {org.orgName}?</Text>
              </>
            }
          </View>
          <View style={{marginHorizontal: 16, marginTop: 60}}>
            { !transfering ? 
              <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <TouchableOpacity 
                  style={{
                    width: deviceWidth / 2 - 40,
                    borderColor: '#5d5d5d',
                    borderWidth: 1.5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 16,
                  }} 
                  onPress={() => setTransfering(true)}
                >
                  <Text style={{fontFamily: 'Poppins-Bold', fontSize: 14, color: '#F1F1F1'}}>Accept Request</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    width: deviceWidth / 2 - 40,
                    backgroundColor: '#cf6679',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 16,
                  }}
                  onPress={() => handleDenyRequest()}
                >
                  <Text style={{fontFamily: 'Poppins-Bold', fontSize: 14, color: '#F1F1F1'}}>Deny Request</Text>
                </TouchableOpacity>
              </View>
            : <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <TouchableOpacity 
                  style={{
                    width: deviceWidth / 2 - 20,
                    borderColor: '#5d5d5d',
                    borderWidth: 1.5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 16,
                  }} 
                  onPress={() => {setTransfering(false); handleAcceptRequest()}}
                >
                  <Text style={{fontFamily: 'Poppins-Bold', fontSize: 14, color: '#F1F1F1'}}>Transfer Ownership</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={{
                    width: deviceWidth / 2 - 60,
                    backgroundColor: '#cf6679',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 16,
                  }}
                  onPress={() => handleDenyRequest()}
                >
                  <Text style={{fontFamily: 'Poppins-Bold', fontSize: 14, color: '#F1F1F1'}}>Deny Request</Text>
                </TouchableOpacity>
              </View>
            }        
          </View>
        </View>        
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  modalStyle: {
    backgroundColor: '#1E1E1E',
    borderRadius: 7,
  },
  leftBtn: {

  },
  rightBtn: {

  },
});

export default TransferRequest;