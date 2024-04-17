import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Touchable,
} from 'react-native';
import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Stripe from '../components/Stripe';
import { useUniversalState } from '../../Context';

import EcoSubLicense from '../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../assets/icons/EcoAddLicense.svg';
import EcoDropDownArrow from '../assets/icons/EcoDropDownArrow.svg';
import EcoSearch from '../assets/icons/EcoSearch.svg';
import EcoBack from '../assets/icons/EcoBack.svg';
import EcoBlueCheck from '../../assets/EcoBlueCheck.svg';
import OrgAppItem from '../components/OrgAppItem';
import Fuse from 'fuse.js';
import { checkOrg, updateLastOrg } from '../helpers/fetchHelpers';
import Picker from '../../Picker';
import Config from '../../Config';
import EcoClearAll from '../../assets/EcoClearAll.svg';
import OrgModal from '../components/OrgModal';
import EcoMore from '../assets/icons/EcoMore.svg';
import EcoBluePlus from '../assets/icons/EcoBluePlus.svg';

const OrgSettings = () => {
  const {
    setPageState,
    setHasRequest,
    getOrgFolders,
    setShowMainNav,
    showLicensePage,
    setShowLicensePage,
    showStripe,
    setShowStripe,
  } = useGlobalState();
  const {
    setOrgs,
    orgs,
    orgCode,
    setOrgCode,
    deviceHeight,
    deviceWidth,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    setLogo,
    getResponsiveHeight,
    getResponsiveWidth,
    firstName,
    lastName,
    projects,
  } = useUniversalState();
  const [openDropdown, setOpenDropdown] = useState(false);
  const [dropdownItems, setDropdownItems] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [cancelingSub, setCancelingSub] = useState(false);
  const [canceledSub, setCanceledSub] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [org, setOrg] = useState(orgs.filter((org) => org.orgCode === orgCode)[0]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [userList, setUserList] = useState([]);
  const [assignedUsers, setAssignedUsers] = useState(null);
  const [searchFocusState, setSearchFocusState] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showNewOrg, setShowNewOrg] = useState(false);
  const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

  const styles = StyleSheet.create({
    appBox: {
      borderRadius: 11,
      padding: getResponsiveHeight(20),
    },

    appText: {
      fontSize: getResponsiveHeight(16),
      fontFamily: 'Poppins-SemiBold',
      color: '#1e1e1e',
    },

    popup: {
      borderRadius: 7,
      borderWidth: 2,
      backgroundColor: '#1e1e1e',
      paddingVertical: getResponsiveHeight(24),
      paddingHorizontal: getResponsiveWidth(16),
    },
    header: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(22),
    },

    inviteHeader: {
      color: '#f1f1f1',
      fontSize: getResponsiveHeight(18),
      fontFamily: 'Poppins-SemiBold',
    },
    searchBar: {
      backgroundColor: '#0D0D0D',
      flex: 1,
    },
    searchBarView: {
      borderRadius: 5,
      borderWidth: 1.35,
      paddingRight: getResponsiveWidth(16),
      backgroundColor: '#0D0D0D',
    },
    searchButtonPadding: {
      paddingHorizontal: getResponsiveWidth(16),
      height: getResponsiveHeight(40),
      flexDirection: 'row',
      alignItems: 'center',
    },

    searchBarPlaceholderText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Lato-Regular',
      color: '#7c7c7c',
    },
    searchBarInputText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Lato-Regular',
      color: '#f1f1f1',
    },
    quantityText: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(15),
      color: '#CCCCCC',
    },
    quantityNumberText: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(15),
      color: '#F1F1F1',
    },
    userNameText: {
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(14),
      color: '#F1F1F1',
    },
    subText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(14),
    },
    popupHeaderText: {
      color: '#F1F1F1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },
    buttonText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Poppins-Bold',
      color: '#f1f1f1',
    },
    popupDescriptionText: {
      color: '#ededed',
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(13),
    },
    grayTab: {
      borderRadius: 7,
      borderColor: 'rgba(204, 204, 204, 0.75)',
      borderWidth: 1.45,
    },
    selectAllText: {
      fontWeight: 700,
      fontSize: getResponsiveHeight(14),
      color: '#76B1CC',
    },
    backButton: {
      backgroundColor: '#3f3f3f',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    createButton: {
      backgroundColor: '#76b1cc',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    // buttonText: {
    //   color: '#f1f1f1',
    //   fontFamily: 'Poppins-SemiBold',
    //   fontSize: getResponsiveHeight(16),
    // },
    slideUp: {
      backgroundColor: '#1e1e1e',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      zIndex: 100,
    },
    inputBox: {
      borderColor: 'rgba(204, 204, 204, 0.4)',
      borderRadius: 9,
      backgroundColor: '#2a2a2a',
      paddingBottom: getResponsiveHeight(15),
      paddingTop: getResponsiveHeight(15),
      paddingLeft: getResponsiveWidth(24),
      borderWidth: 1,
    },
    placeholderInputText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(14),
    },
    inputText: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(14),
    },
  });
  const fuseOptions = {
    keys: ['email', 'name'],
  };

  const fuseProject = new Fuse(userList, fuseOptions);

  const handleUserSearch = (name) => {
    if (name.length === 0) {
      setFilteredUsers(userList);
      setUserSearch(name);
      return;
    }
    const result = fuseProject.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredUsers(newFiltered);
    setUserSearch(name);
  };

  useEffect(() => {
    const items = orgs.map((org) => {
      return { label: org.orgName, value: org.orgCode };
    });
    setDropdownItems(items);
  }, [JSON.stringify(orgs)]);

  useEffect(() => {
    if (openDropdown) {
      setShowMainNav(false);
    } else {
      setShowMainNav(true);
    }
  }, [openDropdown]);

  const setOrgInfo = async () => {
    const org =
      orgs.filter((org) => org.orgCode === orgCode).length ? orgs.filter((org) => org.orgCode === orgCode)[0] : orgs[0];

    setAssignedUsers(org.assignedUsers[selectedApp]);
    setUserList(org.userList);
    setFilteredUsers(org.userList);
    fuseProject.setCollection(org.userList);
    setOrg(org);
    getOrgFolders(orgCode);
    if (org.transferRequests.length) {
      setHasRequest(true);
      setPageState(1);
    }
  };

  const handleOrgSwitch = async (orgCode) => {
    try {
      await updateLastOrg(userEmail, orgCode);
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      setPopupMsgState({ message: `Switch to ${orgs.find((i) => i.orgCode === orgCode).orgName}`, success: true });
      setClearPopupState(true);
    } catch (error) {
      console.log(error);
      setPopupMsgState({ message: 'Switch failed. Please try again', success: false });
      setClearPopupState(true);
    }
  };

  useEffect(() => {
    setOrgInfo();
  }, [orgCode, JSON.stringify(orgs)]);

  useEffect(() => {
    if (selectedApp.length) {
      setAssignedUsers(org.assignedUsers[selectedApp]);
    } else {
      setAssignedUsers(null);
    }
  }, [selectedApp, JSON.stringify(org.assignedUsers)]);

  const handleCheckUser = async (user) => {
    if (assignedUsers[user.email] === true) {
      const newAssigned = assignedUsers;
      delete newAssigned[user.email];
      const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
      const distributeData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerID: customerID,
          assignedUsers: { ...newAssigned },
          app: selectedApp,
        }),
      });
      if (distributeData.ok) {
        await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      } else {
        setPopupMsgState({ message: `An error occured, Please try again`, success: false });
        setClearPopupState(true);
      }
    } else {
      const newAssigned = assignedUsers;
      newAssigned[user.email] = true;
      const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
      const distributeData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerID: customerID,
          assignedUsers: newAssigned,
          app: selectedApp,
        }),
      });
      if (distributeData.ok) {
        await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      } else {
        setPopupMsgState({ message: `An error occured, Please try again`, success: false });
        setClearPopupState(true);
      }
    }
  };

  const handleRemoveSub = async () => {
    const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
    const response = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/stripe/update-quantity`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerID: customerID,
        quantity:
          parseInt(orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[selectedApp]) - parseInt(quantity),
        app: selectedApp,
      }),
    });
    if (response.ok) {
      setPopupMsgState({ message: `Success: Removed ${quantity} Licenses`, success: true });
      setClearPopupState(true);
      setCancelingSub(false);
      setQuantity(0);
    } else {
      setPopupMsgState({ message: `An error occured, Please try again`, success: false });
      setClearPopupState(true);
    }
  };

  const handleCreateOrg = async () => {
    const newOrgObj = {
      orgCode: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
      orgName: newOrgName,
      owner: userEmail,
      userList: [{ email: userEmail, name: `${firstName} ${lastName}` }],
      projectList: [],
      logo: '',
      transferRequests: [],
    };
    const response = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/create`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newOrgObj),
    });
    if (response.ok) {
      setPopupMsgState({ message: `Success: ${newOrgName} has been created`, success: true });
      setClearPopupState(true);
      setShowNewOrg(false);
      setNewOrgName('');
      setShowMainNav(true);
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, newOrgObj.orgCode);
      setOrgCode(newOrgObj.orgCode);
    } else {
      setPopupMsgState({ message: `An error occured, Please try again`, success: false });
      setClearPopupState(true);
    }
  };

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  function timeConverter(UNIX_timestamp) {
    const a = new Date(UNIX_timestamp * 1000);
    const year = a.getFullYear();
    const month = a.getMonth() + 1;
    const date = a.getDate();
    const time = `${month}/${date}/${year}`;
    return time;
  }

  const mainPage = (
    <>
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e' }}>
        <View style={{ ...gridArea(844, 9, [80, 1, 844, 8]) }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ ...styles.header }}>Organization</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' }}>
              <TouchableOpacity
                onPress={() => {
                  setShowNewOrg(true);
                  setShowMainNav(false);
                }}
              >
                <EcoBluePlus width={getResponsiveHeight(21)} height={getResponsiveHeight(21)} />
              </TouchableOpacity>
              {orgs[0].orgCode !== orgCode && (
                <TouchableOpacity
                  style={{ width: getResponsiveWidth(24), justifyContent: 'flex-end', alignItems: 'flex-end' }}
                  onPress={() => {
                    setShowModal(true);
                    setShowMainNav(false);
                  }}
                >
                  <EcoMore width={getResponsiveWidth(5)} height={getResponsiveHeight(21)} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          <View style={{ marginTop: 8 }}>
            <TouchableOpacity
              onPress={() => setOpenDropdown(true)}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ ...styles.subText, marginRight: 10, maxWidth: 166 }} numberOfLines={1}>
                  {org.orgName}
                </Text>
                <EcoDropDownArrow />
              </View>
            </TouchableOpacity>
          </View>

          {org.userList.find((i) => i.email === userEmail).role === 0 ?
            <View style={{ flexDirection: 'row', marginTop: 28, justifyContent: 'space-between' }}>
              {org.owner === userEmail && (
                <View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      ...styles.grayTab,
                      width: getResponsiveWidth(368),
                      height: getResponsiveHeight(64),
                      paddingVertical: getResponsiveHeight(12),
                      paddingHorizontal: getResponsiveWidth(16),
                    }}
                  >
                    <Text
                      style={{
                        textAlign: 'center',
                        fontSize: getResponsiveHeight(12.5),
                        color: '#F1F1F1',
                        fontFamily: 'Poppins-Regular',
                      }}
                    >
                      Please visit{' '}
                      <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium' }}>ecoanalytics.com </Text>
                      to manage your subscriptions.
                    </Text>
                  </View>
                </View>
              )}
            </View>
          : null}

          <View
            style={[
              {
                ...gridArea(844, 9, [
                  org.userList.find((i) => i.email === userEmail).role === 0 ? 220 : 100,
                  0,
                  org.userList.find((i) => i.email === userEmail).role === 0 ? 391 : 271,
                  9,
                ]),
                flexDirection: 'row',
                justifyContent: 'space-between',
              },
              org.userList.find((i) => i.email === userEmail).role > 1 && {
                pointerEvents: 'none',
                ...gridArea(844, 9, [116, 0, 229, 9]),
              },
            ]}
          >
            <OrgAppItem
              locked={org.licenses.total.ecoScan === 0}
              onPress={() => {
                setSelectedApp('ecoScan');
                setShowLicensePage(true);
                setShowMainNav(false);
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
                setShowMainNav(false);
              }}
              app='ecosnap'
              appName='ecoSnap'
              nextPayment={org.licenses.nextPayment.ecoSnap}
              quantity={org.licenses.total.ecoSnap}
              appColor='#BFACE4'
            />
          </View>
          <View
            style={[
              {
                ...gridArea(844, 9, [
                  org.userList.find((i) => i.email === userEmail).role === 0 ? 435 : 312,
                  0,
                  org.userList.find((i) => i.email === userEmail).role === 0 ? 586 : 483,
                  9,
                ]),
                flexDirection: 'row',
                justifyContent: 'space-between',
              },
              org.userList.find((i) => i.email === userEmail).role > 1 && {
                pointerEvents: 'none',
                ...gridArea(844, 9, [270, 0, 383, 9]),
              },
            ]}
          >
            <OrgAppItem
              locked={org.licenses.total.ecoDocs === 0}
              onPress={() => {
                setSelectedApp('ecoDocs');
                setShowLicensePage(true);
                setShowMainNav(false);
              }}
              app='ecodocs'
              appName='ecoDocs'
              nextPayment={org.licenses.nextPayment.ecoDocs}
              quantity={org.licenses.total.ecoDocs}
              appColor='#DCC38C'
            />
          </View>
        </View>
      </View>
    </>
  );

  const appColors = { ecoScan: '#a9c7e1', ecoSnap: '#bface4', ecoDocs: '#dcc38c' };

  const licensePage = (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e', zIndex: 100 }}>
      <View
        style={{
          ...gridArea(844, 9, [76, 1, 118, 8]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setShowLicensePage(false);
              setSearchFocusState(false);
              setShowMainNav(true);
            }}
            style={{ width: 37 }}
          >
            <EcoBack />
          </TouchableOpacity>
          <Text style={{ ...styles.header }}>{selectedApp}</Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            setCancelingSub(true);
            setShowMainNav(false);
          }}
        >
          <Text
            style={{
              fontSize: 15,
              fontFamily: 'Poppins-SemiBold',
              color: '#93ddff',
            }}
          >
            Manage
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          ...gridArea(844, 9, [126, 1, 144, 8]),
          flexDirection: 'row',
        }}
      >
        <View style={{ width: 37 }}></View>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Italic',
            color: '#cccccc',
          }}
        >
          Select names below to assign licenses
        </Text>
      </View>

      <View
        style={{
          ...gridArea(844, 9, [184, 1, 224, 8]),
          ...styles.searchBarView,
          borderColor: searchFocusState ? '#3886C7' : '#696969',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Pressable
          onPress={() => {
            setFiltered(projects);
            setProjectSearch('');
            setSearching(false);
            setShowMainNav(true);
          }}
          style={{ ...styles.searchButtonPadding }}
        >
          <EcoSearch />
        </Pressable>
        <TextInput
          onBlur={() => setSearchFocusState(false)}
          onFocus={() => setSearchFocusState(true)}
          placeholder='Search'
          placeholderTextColor={styles.searchBarPlaceholderText.color}
          placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
          style={{ ...styles.searchBar, ...styles.searchBarInputText }}
          value={userSearch}
          onChangeText={handleUserSearch}
        />
        {userSearch.length ?
          <Pressable
            onPress={() => {
              handleUserSearch('');
            }}
            style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
          >
            <EcoClearAll />
          </Pressable>
        : null}
      </View>
      <View
        style={{
          ...gridArea(844, 9, [260, 1, 283, 8]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ ...styles.quantityText }}>Quantity: </Text>
          <Text style={{ ...styles.quantityNumberText }}>{org.licenses.total[selectedApp]}</Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ ...styles.quantityText }}>Remaining: </Text>
          {assignedUsers && (
            <Text style={{ ...styles.quantityNumberText }}>
              {org.licenses.total[selectedApp] - Object.keys(assignedUsers).length}
            </Text>
          )}
        </View>
      </View>
      <ScrollView
        style={{
          position: 'absolute',
          height: getPixelsFromRow(380),
          top: getPixelsFromRow(299),
          width: deviceWidth * 0.92,
          left: deviceWidth * 0.04,
        }}
      >
        <Pressable>
          {filteredUsers.map((user, idx) => {
            return (
              <Pressable onPress={() => handleCheckUser(user)} style={{ marginBottom: 16 }}>
                <View
                  key={idx}
                  style={{
                    borderWidth: 1,
                    borderColor: 'rgba(204, 204, 204, 0.55)',
                    backgroundColor: '#2A2A2A',
                    borderRadius: 9,
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    // height: getPixelsFromRow(51),
                    paddingVertical: 15,
                    paddingHorizontal: 18,
                  }}
                >
                  <Text numberOfLines={1} style={{ ...styles.userNameText, maxWidth: getResponsiveWidth(279) }}>
                    {user.name}
                  </Text>
                  {assignedUsers && selectedApp.length && assignedUsers[user.email] ?
                    <View
                      style={{
                        borderWidth: 1.75,
                        borderColor: '#93DDFF',
                        height: 23,
                        width: 23,
                        borderRadius: 50,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <EcoBlueCheck width={14} />
                    </View>
                  : <View
                      style={{
                        borderWidth: 1.75,
                        borderColor: 'rgba(204, 204, 204, 0.55)',
                        height: 23,
                        width: 23,
                        borderRadius: 50,
                      }}
                    />
                  }
                </View>
              </Pressable>
            );
          })}
        </Pressable>
      </ScrollView>
      {canceledSub || cancelingSub ?
        <View
          style={{
            ...gridArea(844, 9, [0, 0, 844, 9]),
            backgroundColor: 'rgba(0, 0, 0, 0.83)',
            position: 'absolute',
            zIndex: 10,
          }}
        ></View>
      : null}
      {cancelingSub ?
        <View
          style={{
            ...gridArea(844, 9, [207, 1, 641, 8]),
            zIndex: 999,
            ...styles.popup,
            // borderColor: appColors[selectedApp],
          }}
        >
          <View style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
            <View>
              <View style={{ flexDirection: 'row' }}>
                {/* <TouchableOpacity
                  style={{ marginRight: 10 }}
                  onPress={() => {
                    setCancelingSub(false), setShowMainNav(true);
                  }}
                >
                  <EcoBack />
                </TouchableOpacity> */}
                {/* <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1', marginBottom: 10 }}>
                  Manage {selectedApp} License
                </Text> */}
                <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1', marginBottom: 16 }}>
                  Manage License(s)
                </Text>
              </View>
              <Text
                style={{ 
                  color: '#f1f1f1', 
                  fontFamily: 'Poppins-Regular', 
                  fontSize: 13 }}
              >
                Select how many licenses you wish to remove. These changes will reflect during the next payment period.{'\n\n'}

                Please note you are only able to remove licenses currently not in use. 
              </Text>
              {/* <Text
                style={{
                  marginLeft: 24,
                  color: '#cccccc',
                  fontFamily: 'Poppins-Italic',
                  fontSize: 11.75,
                  marginTop: 6,
                }}
              >
                (Please note that you can only remove licenses that are currently not in use. License quantity will
                update the following payment period.)
              </Text> */}
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              marginTop: 44,
              justifyContent: 'center',
              // borderBottomWidth: 0.5,
              // borderColor: '#cccccc',
              // paddingBottom: 28,
              marginBottom: 24,
            }}
          >
            <View
              style={{
                borderRadius: 99999,
                backgroundColor: '#f1f1f1',
                justifyContent: 'space-between',
                paddingHorizontal: 12,
                height: 32,
                width: 100,
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  if (quantity > 0) setQuantity((prev) => prev - 1);
                }}
                style={{ height: 24, width: 24, justifyContent: 'center' }}
              >
                <EcoSubLicense />
              </TouchableOpacity>
              <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>{quantity}</Text>
              <TouchableOpacity
                onPress={() => {
                  if (quantity < orgs.filter((org) => org.orgCode === orgCode)[0].licenses.available[selectedApp])
                    setQuantity((prev) => prev + 1);
                }}
                style={{ height: 24, width: 24, justifyContent: 'center', alignItems: 'flex-end' }}
              >
                <EcoAddLicense />
              </TouchableOpacity>
            </View>
          </View>

          <View style={{alignItems: 'center'}}>
            <TouchableOpacity
              onPress={() =>
                setQuantity(orgs.filter((org) => org.orgCode === orgCode)[0].licenses.available[selectedApp])
              }
            >
              <Text style={{ ...styles.selectAllText, color: '#93ddff' }}>Select All Licenses</Text>
            </TouchableOpacity>
          </View>

          <View style={{
            borderColor: 'rgba(204, 204, 204, 0.6)',
            borderBottomWidth: 0.5,
            marginTop: 32, 
            marginBottom: 30,
          }}>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >

        

            <TouchableOpacity 
              onPress={() => {
                setCancelingSub(false), setShowMainNav(true);
              }}
              style={{
                ...styles.backButton,
                width: getResponsiveWidth(155),
                backgroundColor: '#1e1e1e',
                borderColor: '#707070',
                borderWidth: 1.5,
              }}
            >
              <Text style={{...styles.buttonText}}>Cancel</Text>
            </TouchableOpacity>

            {quantity > 0 ?
              <TouchableOpacity
                style={{
                  ...styles.createButton,
                  width: getResponsiveWidth(155),
                  backgroundColor: '#cf6679',
                }}
                >
                <Text style={{...styles.buttonText, color: '#f1f1f1'}}>Remove</Text>
              </TouchableOpacity> : 
              
              <View
                style={{
                  ...styles.createButton,
                  width: getResponsiveWidth(155),
                  backgroundColor: '#3f3f3f',
                }}
                >
                <Text style={{...styles.buttonText, color: '#818181'}}>Remove</Text>
              </View>
            }

          </View>
          {/* {quantity > 0 && (
            <TouchableOpacity
              onPress={() => handleRemoveSub()}
              style={{
                marginTop: 52,
                borderRadius: 9999,
                backgroundColor: appColors[selectedApp],
                paddingVertical: 13,
                width: deviceWidth - 72,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Remove Licenses</Text>
            </TouchableOpacity>
          )} */}
        </View>
      : null}
      {canceledSub ?
        <View
          style={{
            backgroundColor: '#1E1E1E',
            ...gridArea(844, 9, [289, 1, 556, 8]),
            borderRadius: 7,
            paddingVertical: (24 / 844) * deviceHeight,
            paddingHorizontal: (16 / 390) * deviceWidth,
            zIndex: 11,
          }}
        >
          <Text style={{ ...styles.popupHeaderText }}>Subscription Canceled</Text>
          <Text style={{ ...styles.popupDescriptionText, marginTop: (16 / 844) * deviceHeight }}>
            Your subscription for{' '}
            <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>{selectedApp}</Text> has been cancelled
            and you will no longer be billed.
          </Text>
          <Text style={{ ...styles.popupDescriptionText, marginTop: (16 / 844) * deviceHeight }}>
            You will continue to have access to{' '}
            <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>{selectedApp}</Text> until the end of
            your current billing cycle on:{' '}
            <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>
              {timeConverter(org.licenses.nextPayment[selectedApp])}
            </Text>
            .
          </Text>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: (52 / 844) * deviceHeight,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setCanceledSub(false);
                setShowMainNav(true);
              }}
              style={{
                height: 52,
                width: (deviceWidth * 0.92 - 48) / 2,
                borderRadius: 29,
                backgroundColor: '#76B1CC',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  ...styles.popupHeaderText,
                }}
              >
                Return
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      : null}
    </View>
  );

  const buttonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(48),
  };

  return (
    <>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          position: 'relative',
          zIndex: 2,
        }}
      >
        {mainPage}
        {showNewOrg ?
          <Pressable
            onPress={() => {
              setShowMainNav(true);
              setShowNewOrg(false);
            }}
            style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 10 }}
          ></Pressable>
        : null}
        {showModal ?
          <OrgModal toggler={setShowModal} />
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
            <Stripe toggler={setShowStripe} />
          </View>
        : null}
        {showNewOrg ?
          <>
            <View style={{ ...gridArea(844, 9, [517, 0, 844, 9]), ...styles.slideUp }}>
              <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
                  <TouchableOpacity
                    onPress={() => {
                      setShowNewOrg(false);
                      setShowMainNav(true);
                    }}
                  >
                    <EcoBack />
                  </TouchableOpacity>
                  <View style={{ marginLeft: getResponsiveWidth(20) }}>
                    <Text style={{ ...styles.inviteHeader }}>New Organization</Text>
                  </View>
                </View>
                <View style={{}}>
                  <View style={{ marginTop: getResponsiveHeight(36) }}>
                    <Text style={{ ...styles.popupDescriptionText, marginBottom: getResponsiveHeight(12), fontSize: getResponsiveHeight(13) }}>
                      Organization Name *
                    </Text>
                    <TextInput
                      placeholder={`Enter Organization Name`}
                      value={newOrgName}
                      onChangeText={setNewOrgName}
                      style={{ ...styles.inputBox, ...styles.inputText }}
                      placeholderTextColor={styles.placeholderInputText.color}
                      placeholderStyle={styles.placeholderInputText.fontFamily}
                    />
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: getResponsiveHeight(56),
                      marginBottom: getResponsiveHeight(36),
                    }}
                  >
                    <TouchableOpacity
                      style={{ ...styles.backButton, ...buttonDimentions }}
                      onPress={() => {
                        setShowMainNav(true);
                        setShowNewOrg(false);
                      }}
                    >
                      <Text style={{ ...styles.buttonText }}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        handleCreateOrg();
                      }}
                      style={{ ...styles.createButton, ...buttonDimentions }}
                    >
                      <Text style={{ ...styles.buttonText }}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </>
        : null}
        {openDropdown && (
          <Picker
            set={handleOrgSwitch}
            name='Switch Organization'
            items={dropdownItems}
            selected={orgCode}
            toggler={setOpenDropdown}
          />
        )}
      </KeyboardAvoidingView>
      {showLicensePage ? licensePage : null}
    </>
  );
};

const passedStyles = StyleSheet.create({
  appBox: {
    borderRadius: 11,
    padding: 20,
  },

  appText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#1e1e1e',
  },

  popup: {
    borderRadius: 7,
    borderWidth: 2,
    backgroundColor: '#1e1e1e',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  header: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 26,
  },
  searchBar: {
    backgroundColor: '#0D0D0D',
    flex: 1,
  },
  searchBarView: {
    borderRadius: 5,
    borderWidth: 1.35,
    paddingRight: 16,
    backgroundColor: '#0D0D0D',
  },
  searchButtonPadding: {
    paddingHorizontal: 16,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchBarPlaceholderText: {
    fontSize: 14,
    fontFamily: 'Lato-Regular',
    color: '#7c7c7c',
  },
  searchBarInputText: {
    fontSize: 14,
    fontFamily: 'Lato-Regular',
    color: '#f1f1f1',
  },
  quantityText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#CCCCCC',
  },
  quantityNumberText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 15,
    color: '#F1F1F1',
  },
  userNameText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#F1F1F1',
  },
  subText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
  },
  popupHeaderText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },

  placeholderInputText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },

  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
  },

  buttonText: {
    fontSize: 14,
    fontFamily: 'Poppins-Bold',
    color: '#f1f1f1',
  },
  popupDescriptionText: {
    color: '#ededed',
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
  },
  grayTab: {
    borderRadius: 7,
    borderColor: 'rgba(204, 204, 204, 0.7)',
    borderWidth: 1.45,
  },
  selectAllText: {
    fontWeight: 700,
    fontSize: 14,
    color: '#76B1CC',
  },
});

export default OrgSettings;
