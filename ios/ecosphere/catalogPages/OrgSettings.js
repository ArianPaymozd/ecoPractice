import { Button, Text, TextInput, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import DropDownPicker from 'react-native-dropdown-picker';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Stripe from '../components/Stripe';
import { useUniversalState } from '../../Context';

import EcoInvite from '../assets/icons/EcoInvite.svg';
import EcoTransfer from '../assets/icons/EcoTransfer.svg';
import EcoLeaveOrg from '../assets/icons/EcoLeaveOrg.svg';
import EcoBuyLicense from '../assets/icons/EcoBuyLicense.svg';
import EcoUpdatePay from '../assets/icons/EcoUpdatePay.svg';
import EcoDropDownArrow from '../assets/icons/EcoDropDownArrow.svg';
import OrgAppItem from '../components/OrgAppItem';

const OrgSettings = () => {
  const { deviceHeight, deviceWidth, orgs, orgCode, setOrgCode, setPageState, setHasRequest, getOrgFolders } =
    useGlobalState();
  const { userEmail } = useUniversalState();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [showLicensePage, setShowLicensePage] = useState(false);
  const [dropdownItems, setDropdownItems] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [cancelingSub, setCancelingSub] = useState(false);
  const [canceledSub, setCanceledSub] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [showLeave, setShowLeave] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [showStripe, setShowStripe] = useState(false);
  const [inviteRecipient, setInviteRecipient] = useState('');
  const [org, setOrg] = useState(orgs.filter((org) => org.orgCode === orgCode)[0]);
  const REACT_APP_ECOSPHERE_SERVER = 'https://ecoanalytics.org';
  useEffect(() => {
    const items = orgs.map((org) => {
      return { label: org.orgName, value: org.orgCode };
    });
    setDropdownItems(items);
  }, []);

  useEffect(() => {
    const org = orgs.filter((org) => org.orgCode === orgCode)[0];
    setOrg(org);
    getOrgFolders(orgCode);
    if (org.transferRequests.length) {
      setHasRequest(true);
      setPageState(1);
    }
  }, [orgCode]);

  const handleTransfer = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/request-transfer`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: userEmail,
      }),
    });
    setShowTransfer(false);
  };

  const handleInvite = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/invite`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: inviteRecipient,
      }),
    });
    setShowInvite(false);
  };

  const handleLeave = async () => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/leave`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: userEmail,
      }),
    });
    setShowLeave(false);
  };

  const mainPage = (
    <>
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e' }}>
        <View style={{ ...gridArea(844, 9, [80, 1, 844, 8]) }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ ...styles.header }}>Organization</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => setShowInvite(true)}>
                <EcoInvite />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: 16 }} onPress={() => setShowTransfer(true)}>
                <EcoTransfer />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: 16 }} onPress={() => setShowLeave(true)}>
                <EcoLeaveOrg />
              </TouchableOpacity>
              {/* <Button title="invite" onPress={() => setShowInvite(true)} />
                            <Button title="transfer" onPress={() => setShowTransfer(true)} />
                            <Button title="leave" onPress={() => setShowLeave(true)} /> */}
            </View>
          </View>
          <View style={{ marginTop: 8 }}>
            {/* {dropdownItems.length ?
              <DropDownPicker
                open={openDropdown}
                value={orgs.filter((org) => org.orgCode === orgCode)[0].orgName}
                items={dropdownItems}
                setOpen={setOpenDropdown}
                // setValue={setSortState}
                onSelectItem={(item) => setOrgCode(item.value)}
                theme='DARK'
              />
            : null} */}
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ color: '#cccccc', fontSize: 14, fontFamily: 'Poppins-SemiBold' }}></Text>
              <View style={{ marginLeft: 10, flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ ...styles.subText, marginRight: 5, maxWidth: 166 }} numberOfLines={1}>
                  {org.orgName}
                </Text>
                <EcoDropDownArrow />
              </View>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 28, justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={() => setShowStripe(true)}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', ...styles.grayTab, width: (deviceWidth /2) - 24 }}>
                <EcoBuyLicense />
                <Text style={{ ...styles.subText, marginLeft: 12 }}>Buy Licenses</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', ...styles.grayTab, width: (deviceWidth /2) - 24 }}>
                <EcoUpdatePay />
                <Text style={{ ...styles.subText, marginLeft: 12 }}>Update Payment</Text>
              </View>
            </TouchableOpacity>

            {/* <Button title="Buy Licenses" style={{width: "50%"}} onPress={() => setShowStripe(true)} />
                        <Button title="Update Payment" style={{width: "50%"}} /> */}
          </View>
          <View
            style={{ ...gridArea(844, 9, [200, 0, 351, 9]), flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <OrgAppItem
              locked={org.licenses.total.ecoScan === 0}
              onPress={() => {
                setSelectedApp('ecoScan');
                setShowLicensePage(true);
              }}
              app='ecoscan'
              appName='ecoScan'
              nextPayment={org.licenses.nextPayment.ecoScan}
              quantity={org.licenses.total.ecoScan}
              appColor='#A9C7E1'
            />
            <OrgAppItem
              locked={org.licenses.total.ecoSnap === 0}
              onPress={() => {
                setSelectedApp('ecoSnap');
                setShowLicensePage(true);
              }}
              app='ecosnap'
              appName='ecoSnap'
              nextPayment={org.licenses.nextPayment.ecoSnap}
              quantity={org.licenses.total.ecoSnap}
              appColor='#BFACE4'
            />
          </View>
          <View
            style={{ ...gridArea(844, 9, [381, 0, 521, 9]), flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <OrgAppItem
              locked={org.licenses.total.ecoDocs === 0}
              onPress={() => {
                setSelectedApp('ecoDocs');
                setShowLicensePage(true);
              }}
              app='ecodocs'
              appName='ecoDocs'
              nextPayment={org.licenses.nextPayment.ecoDocs}
              quantity={org.licenses.total.ecoDocs}
              appColor='#DCC38C'
            />
          </View>
          {showInvite || showLeave || showLeave ?
            <View
              style={{
                height: deviceHeight,
                width: deviceWidth,
                backgroundColor: 'black',
                paddingTop: 50,
                position: 'absolute',
                top: 0,
                left: 0,
                opacity: 0.5,
              }}
            ></View>
          : null}
          {showInvite ?
            <View style={{ backgroundColor: 'black', ...gridArea(40, 9, [27, 0, 40, 9]) }}>
              <Text style={{ color: 'white' }}>Organization Invite</Text>
              <Text style={{ color: 'white' }}>Email Address</Text>
              <TextInput
                style={{ color: 'white', borderWidth: 1, borderColor: 'white' }}
                value={inviteRecipient}
                onChangeText={setInviteRecipient}
                placeholderTextColor='white'
                placeholder='Enter email address'
              />
              <View style={{ display: 'flex', flexDirection: 'row' }}>
                <Button title='Cancel' onPress={() => setShowInvite(false)} />
                <Button title='Invite' onPress={() => handleInvite()} />
              </View>
            </View>
          : null}
          {showLeave ?
            <View style={{ backgroundColor: 'black', ...gridArea(40, 9, [15, 1, 25, 8]) }}>
              <Text style={{ color: 'white' }}>Leave Organization</Text>
              <Text style={{ color: 'white' }}>
                Are you sure you want to leave your organization? You will need to be invited to regain access to your
                organization’s contents.
              </Text>
              <View style={{ display: 'flex', flexDirection: 'row' }}>
                <Button title='Cancel' onPress={() => setShowLeave(false)} />
                <Button title='Leave' onPress={() => handleLeave()} />
              </View>
            </View>
          : null}
          {showTransfer ?
            <View style={{ backgroundColor: 'black', ...gridArea(40, 9, [15, 1, 25, 8]) }}>
              <Text style={{ color: 'white' }}>Transfer Request</Text>
              <Text style={{ color: 'white' }}>
                Requesting a transfer will notify the current organization owner of your request to take ownership of
                ecoAnalytics.
              </Text>
              <Text style={{ color: 'white' }}>
                Organization owners will have 1 week to respond to your request before it is automatically accepted.
              </Text>
              <Text style={{ color: 'white' }}>
                While a request is active, no other administrators can send a transfer request for ecoAnalytics.
              </Text>
              <View style={{ display: 'flex', flexDirection: 'row' }}>
                <Button title='Cancel' onPress={() => setShowTransfer(false)} />
                <Button title='Send Request' onPress={() => handleTransfer()} />
              </View>
            </View>
          : null}
          {showStripe ?
            <View
              style={{
                height: deviceHeight,
                width: deviceWidth,
                position: 'aboslute',
                top: 0,
                left: 0,
                zIndex: 10,
                backgroundColor: 'black',
              }}
            >
              <Stripe />
            </View>
          : null}
        </View>
      </View>
    </>
  );

  const licensePage = (
    <>
      <Button title='back' onPress={() => setShowLicensePage(false)} />
      <Text>{selectedApp}</Text>
      {org.userList &&
        org.userList.map((user, idx) => {
          const rowStart = 5 + idx * 3 + 3 + idx;
          const colStart = 1;
          const rowEnd = rowStart + 3;
          const colEnd = 8;
          return (
            <View
              key={idx}
              style={{
                ...gridArea(40, 9, [rowStart, colStart, rowEnd, colEnd]),
                display: 'flex',
                flexDirection: 'row',
              }}
            >
              <Text>{user}</Text>
              <Button
                title={
                  org.assignedUsers[selectedApp] && org.assignedUsers[selectedApp][user] ?
                    JSON.stringify(org.assignedUsers[selectedApp])
                  : 'unassigned'
                }
              />
            </View>
          );
        })}
      {canceledSub || cancelingSub ?
        <View
          style={{
            height: deviceHeight,
            width: deviceWidth,
            backgroundColor: 'black',
            paddingTop: 50,
            position: 'absolute',
            top: 0,
            left: 0,
            opacity: 0.5,
          }}
        ></View>
      : null}
      {cancelingSub ?
        <View style={{ ...gridArea(40, 9, [15, 1, 25, 8]), backgroundColor: 'black' }}>
          <Text style={{ color: 'white' }}>
            Are you sure you want to cancel your subscription for ecoScan? You will lose access to ecoScan’s features.
            If you cancel your subcription now, you will continue to have access to ecoScan until 10/25/24.
          </Text>
          <Button title='Keep Plan' onPress={() => setCancelingSub(false)} />
          <Button
            title='Cancel Subscription'
            onPress={() => {
              setCancelingSub(false);
              setCanceledSub(true);
            }}
          />
        </View>
      : null}
      {canceledSub ?
        <View style={{ ...gridArea(40, 9, [15, 1, 25, 8]), backgroundColor: 'black' }}>
          <Text style={{ color: 'white' }}>
            Your subscription for ecoScan has been cancelled and you will no longer be billed. You will continue to have
            access to ecoScan until the end of your current billing cycle on: 10/25/24.
          </Text>
          <Button title='Return' onPress={() => setCanceledSub(false)} />
        </View>
      : null}
      <View style={{ ...gridArea(40, 9, [35, 1, 37, 8]) }}>
        <Button title='Cancel Subscription' onPress={() => setCancelingSub(true)} />
      </View>
    </>
  );

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        backgroundColor: 'gray',
        paddingTop: 50,
        position: 'relative',
        zIndex: 2,
      }}
    >
      {showLicensePage ? licensePage : mainPage}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 28,
  },

  subText: {
    color: '#cccccc',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },

  grayTab: {
    borderRadius: 7,
    borderColor: 'rgba(204, 204, 204, 0.7)',
    borderWidth: 1.25,
    paddingVertical: 12,
  },
});

export default OrgSettings;
