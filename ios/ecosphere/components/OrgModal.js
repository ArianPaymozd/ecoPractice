import {
    Button,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    Pressable,
    View,
    StyleSheet,
    Platform,
    KeyboardAvoidingView,
  } from 'react-native';
  import { handleDeleteAA, handleDeleteProject, handleDeleteStation } from '../helpers/projectHandlers';
  import { useGlobalState } from '../Context';
  import { fillProjects } from '../helpers/catalogHelpers';
  import {
      checkOrg,
    editAA,
    editProject,
    favoriteAA,
    favoriteProject,
    favoriteStation,
    moveProject,
  } from '../helpers/fetchHelpers';
  import { gridArea } from '../../layoutHelpers';
  import { useEffect, useState } from 'react';
  import { useUniversalState } from '../../Context';
  import Fuse from 'fuse.js';
  
  import EcoCloseX from '../assets/icons/EcoCloseX.svg';
  import EcoStarOpen from '../assets/icons/EcoStarOpen.svg';
  import EcoUserProfileEdit from '../assets/icons/EcoUserProfileEdit.svg';
  import EcoMove from '../assets/icons/EcoMove.svg';
  import EcoTrashcan from '../assets/icons/EcoTrashcan.svg';
  import EcoFilledStar from '../assets/icons/EcoFilledStar.svg';
  import Picker from '../../Picker';
  import EcoInvite from '../assets/icons/EcoInvite.svg';
  import EcoRequestTransfer from '../assets/icons/EcoRequestTransfer.svg';
  import EcoTransferOwnership from '../assets/icons/EcoTransferOwnership.svg';
  import EcoLeaveOrg from '../assets/icons/EcoLeaveOrg.svg';
  import EcoMembersList from '../assets/icons/EcoMembersList.svg';
  import EcoError from '../assets/icons/EcoError.svg';
  import EcoBack from '../assets/icons/EcoBack.svg';
  import EcoSearch from '../assets/icons/EcoSearch.svg';
  import EcoClearAll from '../../assets/EcoClearAll.svg';
  import EcoMore from '../assets/icons/EcoMore.svg';
  import EcoManage from '../assets/icons/EcoManage.svg';
  import EcoKick from '../assets/icons/EcoKick.svg';
  import EcoBlueCheck from '../../assets/EcoBlueCheck.svg';
  import Config from '../../Config';
  import AsyncStorage from '@react-native-async-storage/async-storage';
  import center from '@turf/center';
  
  const OrgModal = ({ toggler, app = "ecosphere" }) => {
    const {
      getOrgFolders,
      filteredAAs,
      filteredStations,
      setFiltered,
      orgCode,
      projectAAs,
      projectStations,
      setProjects,
      getProjectAAs,
      getProjectStations,
      setOrgCode,
      setOrgs,
      orgs,
      deviceHeight,
      deviceWidth,
      projects,
      modalProjectID,
      setModalProjectID,
      isModalVisible,
      setIsModalVisible,
      folders,
      setShowMainNav,
      setHasRequest
    } = useGlobalState();
  
    const { setProjectID, setLogo, projectID, userEmail, setPopupMsgState, setClearPopupState, getResponsiveHeight, getResponsiveWidth, isConnected } = useUniversalState();
    const [selected, setSelected] = useState(null);
    const [leaving, setLeaving] = useState(false);
    const [inviting, setInviting] = useState(false);
    const [transfering, setTransfering] = useState(false);
    const [showMembers, setShowMembers] = useState(false);
    const [kicking, setKicking] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [showMemberControl, setShowMemberControl] = useState(false);
    const [showRoleControl, setShowRoleControl] = useState(false);
    const [newName, setNewName] = useState('');
    const [inviteRecipient, setInviteRecipient] = useState('');
    const [orgInviteErrMsg, setOrgInviteErrMsg] = useState('');
    const [searchFocusState, setSearchFocusState] = useState(false);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedMember, setSelectedMember] = useState(null);
    const [userSearch, setUserSearch] = useState('');
    const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
    const fuseOptions = {
      // isCaseSensitive: false,
      // includeScore: false,
      // shouldSort: true,
      // includeMatches: false,
      // findAllMatches: false,
      // minMatchCharLength: 1,
      // location: 0,
      // threshold: 0.6,
      // distance: 100,
      // useExtendedSearch: false,
      // ignoreLocation: false,
      // ignoreFieldNorm: false,
      // fieldNormWeight: 1,
      keys: ['email', 'name'],
    };
  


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
      paddingVertical: getResponsiveHeight(32),
      paddingHorizontal: getResponsiveWidth(20),
    },
    header: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(26),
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
      fontSize: getResponsiveHeight(17),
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
      borderColor: 'rgba(204, 204, 204, 0.7)',
      borderWidth: 1.45,
    },
    selectAllText: {
      fontWeight: 700,
      fontSize: getResponsiveHeight(14),
      color: "#76B1CC"
    },
    modalStyle: {
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'rgba(0, 0, 0, 0.76)',
      zIndex: 9999999999,
    },
  
    popup: {
      borderRadius: 7,
      paddingVertical: 24,
      paddingHorizontal: 16,
      backgroundColor: '#1e1e1e',
    },
  
    headerText: {
      fontSize: 16,
      fontFamily: 'Poppins-SemiBold',
      color: '#f1f1f1',
    },
  
    buttonText: {
      fontSize: 16,
      fontFamily: 'Poppins-SemiBold',
      color: '#f1f1f1',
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
  
    modalButton: {
      height: 48,
      backgroundColor: '#3f3f3f',
      borderRadius: 99999,
    },
  
    inputBox: {
      borderColor: 'rgba(204, 204, 204, 0.55)',
      borderWidth: 0.5,
      backgroundColor: '#2a2a2a',
      borderRadius: 9,
      width: '99%',
      paddingVertical: 15,
      paddingHorizontal: 16,
    }, 

    popupButton: {
      paddingVertical: getResponsiveHeight(13),
      borderRadius: 9999,
    },
  
    popupButtonText: {
      fontFamily: 'Poppins-Bold',
      fontSize: getResponsiveHeight(14),
      color: '#f1f1f1',
    },
    popupCancel: {
      borderColor: '#5d5d5d',
      borderWidth: 1.5,
      paddingVertical: getResponsiveHeight(13),
      borderRadius: 9999,
    },
    popup: {
      borderRadius: 7,
      backgroundColor: '#1e1e1e',
    },
  
    redPopup: {
      borderRadius: 5,
      backgroundColor: '#cf6679',
      padding: getResponsiveHeight(16),
    },
    popupHeader: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },

    normalText: {
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(14),
      color: '#cccccc',
    },
  });


  const popupButtonDimentions = {
    width: getResponsiveWidth(155),
    height: getResponsiveHeight(47),
  }
  
    useEffect(() => {
      getOrgFolders(orgCode);
    }, []);

    const getOrgAtribute = (atribute) => {
      const org = orgs.filter((org) => org.orgCode === orgCode)[0];
      return org ? org[atribute] : '';
    };
  

    const fuseProject = new Fuse(
      users,
      fuseOptions
    );
  
    const handleUserSearch = (name) => {
      if (name.length === 0) {
        setFilteredUsers(users);
        setUserSearch(name);
        return
      }
      const result = fuseProject.search(name);
      const newFiltered = [];
      for (const item of result) {
        newFiltered.push(item.item);
      }
      setFilteredUsers(newFiltered);
      setUserSearch(name);
    };

    const setMemberNames = async () => {
      const userList = getOrgAtribute("userList");
      setUsers(userList)
      fuseProject.setCollection(userList)
      setFilteredUsers(userList)
      console.log(userList)
    }

    const updateSelectedMember = () => {
      if (selectedMember) {
        const user = getOrgAtribute('userList').find(user => user.email === selectedMember.email)
        setSelectedMember(user)
      } else {
        setSelectedMember(null)
      }
    }
  
    useEffect(() => {
      setMemberNames()
      updateSelectedMember()
    }, [orgCode, JSON.stringify(orgs)]);
  
    const handleCloseModal = () => {
      setIsModalVisible(false);
      setModalProjectID('');
      setShowMainNav(true);
      setSelected(null);
      setDeleting(false);
      setEditing(false);
      setMoving(false);
      setNewName('');
    };


  const handleInvite = async () => {
    if (!emailRegex.test(inviteRecipient)) {
      setOrgInviteErrMsg('Please enter a valid email address.');
      return;
    }

    const res = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/invite`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        admin: userEmail,
        userEmail: inviteRecipient,
      }),
    });
    if (res.ok) {
      setInviting(false);
      setInviteRecipient('');
      setPopupMsgState({ message: `Success: Invite Sent to ${inviteRecipient}`, success: true });
      setClearPopupState(true);
    } else {
      setPopupMsgState({ message: `Invalid Recipient Email`, success: false });
      setClearPopupState(true);
    }
  };


  const handleLeave = async () => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/leave`, {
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
    if (data.ok) {
      setPopupMsgState({ message: `Success: Organization left`, success: true });
      setClearPopupState(true);
    }
    await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
    toggler(false)
    setShowMainNav(true)
    setLeaving(false);
  };


  const handleKick = async () => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/leave`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        userEmail: selectedMember.email,
      }),
    });
    if (data.ok) {
      setPopupMsgState({ message: `Success: Kicked ${selectedMember.name}`, success: true });
      setClearPopupState(true);
    }
    setKicking(false);
    setShowMemberControl(false)
    await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
  };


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
    setTransfering(false);
  };


  const handleUpdateRole = async (role) => {
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/update-role`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        admin: userEmail,
        userEmail: selectedMember.email,
        role: role,
      }),
    });
    console.log("ASDJKASJDKAJSDKASKD")
    await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
  };
  
    const handleSelectedProject = async (modalProjectID) => {
      setProjectID(modalProjectID);
      // await getProjectAAs(modalProjectID);
      await getProjectStations(modalProjectID);
      // await getProjectDocs(projectID)
      handleCloseModal();
    };
  
    const handleMove = async (folder) => {
      await moveProject(modalProjectID, folder);
      await fillProjects(
        isConnected,
        setLogo,
        setProjects,
        setFiltered,
        setProjectID,
        orgCode,
        handleSelectedProject,
        userEmail,
        setOrgCode,
        setOrgs,
        orgs,
        false
      );
      handleCloseModal();
      setPopupMsgState({ message: `Success: Moved to ${folder}`, success: true });
      setClearPopupState(true);
    };
  
    const handleFavoriteProject = async () => {
      const status = selected.favorite === undefined ? true : !selected.favorite;
      switch (app) {
        case 'ecosphere':
          await favoriteProject(modalProjectID, status);
          await fillProjects(
            isConnected,
            setLogo,
            setProjects,
            setFiltered,
            setProjectID,
            orgCode,
            handleSelectedProject,
            userEmail,
            setOrgCode,
            setOrgs,
            orgs,
            false
          );
          break;
        case 'ecoscan':
          await favoriteAA(modalProjectID, status);
          await getProjectAAs(projectID);
          break;
        case 'ecosnap':
          await favoriteStation(modalProjectID, status);
          await getProjectStations(projectID)
          break;
      }
    };
  
    const handleSubmit = async () => {
      switch (app) {
        case 'ecosphere':
          newProj = projects.filter((proj) => proj.projectID === modalProjectID)[0];
          newProj.projectName = newName;
          await editProject(modalProjectID, newProj, setPopupMsgState, setClearPopupState);
          await fillProjects(
            isConnected,
            setLogo,
            setProjects,
            setFiltered,
            setProjectID,
            orgCode,
            handleSelectedProject,
            userEmail,
            setOrgCode,
            setOrgs,
            orgs,
            false
          );
          break;
        case 'ecoscan':
          await editAA(modalProjectID, newName);
          await getProjectAAs(projectID);
          break;
        case 'ecosnap':
          await editStation(modalProjectID, newName, setPopupMsgState, setClearPopupState);
          await getProjectStations(projectID);
          break;
      }
    };
  
    const handleDelete = async () => {
      let idx = 0;
      setDeleting(false);
      switch (app) {
        case 'ecosphere':
          await handleDeleteProject(
            modalProjectID,
            projectAAs,
            projectStations,
            setProjects,
            setFiltered,
            orgCode,
            handleSelectedProject
          );
          setPopupMsgState({ message: `Success: Project Deleted`, success: true });
          setClearPopupState(true);
          break;
        case 'ecoscan':
          let index = 0;
          filteredAAs.forEach((proj, i) => {
            if (proj.aaID === modalProjectID) index = i;
          });
          await handleDeleteAA(index, false, projectAAs, projectID, getProjectAAs);
          setPopupMsgState({ message: `Success: Asset Deleted`, success: true });
          setClearPopupState(true);
          break;
        case 'ecosnap':
          let idx = 0;
          filteredStations.forEach((proj, i) => {
            if (proj.stationID === modalProjectID) idx = i;
          });
          await handleDeleteStation(idx, false, projectStations, projectID, getProjectStations);
          setPopupMsgState({ message: `Success: Asset Deleted`, success: true });
          setClearPopupState(true);
          break;
      }
      handleCloseModal();
    };
  
    const getSubtitle = () => {
      if (app === 'ecosphere') {
        return selected.projectNumber;
      } else {
        return selected.name ? selected.name : projects.filter((proj) => proj.projectID === projectID)[0].projectName;
      }
    };
  
    const getRows = (height) => {
      const rowHeight = deviceHeight / 844;
      return Math.ceil(height / rowHeight);
    };
    const ecosphereHeight = deviceHeight * 0.4;
    const assetsHeight = deviceHeight * 0.32;
    const renameHeight = deviceHeight * 0.3;
  
    const names = {
      ecosphere: 'Project',
      ecoscan: 'AA',
      ecosnap: 'Station',
    };
    
    const returnRoleRow = () => {
      const org = orgs.filter((org) => org.orgCode === orgCode)[0];
      console.log(org)
      if (userEmail === getOrgAtribute('owner')) {
        return 551
      }
      if (getOrgAtribute('role') === 1) {
        return 551
      }
      if (getOrgAtribute('role') === 2) {
        return 598
      }
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const renderMemberList = () => {
      const memberList = (
        <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: "#1e1e1e", zIndex: 99999999999}}>
          <View style={{flexDirection: 'row', marginTop: getResponsiveHeight(90)}}>
            <TouchableOpacity onPress={() => setShowMembers(false)} style={{width: getResponsiveWidth(39), marginRight: getResponsiveWidth(4), justifyContent: 'center', alignItems: 'center'}}>
              <EcoBack height={getResponsiveHeight(14)}/>
            </TouchableOpacity>
            <Text style={{fontSize: getResponsiveHeight(22), fontFamily: 'Poppins-SemiBold', color: '#F1F1F1'}}>Member List</Text>
          </View>
          <View
            style={{
              marginTop: getResponsiveHeight(32),
              marginLeft: getResponsiveWidth(16),
              width: deviceWidth * .92,
              ...styles.searchBarView,
              borderColor: searchFocusState ? '#3886C7' : '#696969',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Pressable
              onPress={() => {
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
            {userSearch.length ? <Pressable
              onPress={() => {
                handleUserSearch('');
              }}
              style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
            >
              <EcoClearAll />
            </Pressable> : null}
          </View>
          <ScrollView style={{marginTop: getResponsiveHeight(40), height: getResponsiveHeight(650)}}>
            <Pressable>
              <Text style={{fontSize: getResponsiveHeight(12), color: '#CCCCCC', paddingHorizontal: getResponsiveWidth(16), marginBottom: getResponsiveHeight(12)}}>
                OWNER
              </Text>
              <View style={{paddingVertical: getResponsiveHeight(16), borderTopWidth: 1, borderColor: 'rgba(204, 204, 204, 0.24)', paddingHorizontal: getResponsiveWidth(16)}}>
                <Text style={{fontSize: getResponsiveHeight(14), color: "#F1F1F1", fontFamily: 'Poppins-Medium'}}>{users.find(i => i.role === 0).name}</Text>
                <Text style={{fontSize: getResponsiveHeight(12), color: "#CCCCCC", fontFamily: 'Poppins-Medium', marginTop: getResponsiveHeight(4)}}>{users.find(i => i.role === 0).email}</Text>
              </View>
              {filteredUsers.filter(user => user.role === 1).length ? <><Text style={{fontSize: getResponsiveHeight(12), color: '#CCCCCC', paddingHorizontal: getResponsiveWidth(16), marginBottom: getResponsiveHeight(12), marginTop: getResponsiveHeight(48)}}>
                ADMINS - {filteredUsers.filter(user => user.role === 1).length}
              </Text>
              {filteredUsers.filter(user => user.role === 1).map((user, i) => {
                return (
                  <View style={{paddingVertical: getResponsiveHeight(16), borderTopWidth: 1, borderColor: 'rgba(204, 204, 204, 0.24)', paddingHorizontal: getResponsiveWidth(16)}}>
                    <Text style={{fontSize: getResponsiveHeight(14), color: "#F1F1F1", fontFamily: 'Poppins-Medium'}}>{user.name}</Text>
                    <Text style={{fontSize: getResponsiveHeight(12), color: "#CCCCCC", fontFamily: 'Poppins-Medium', marginTop: getResponsiveHeight(4)}}>{user.email}</Text>
                    {getOrgAtribute('userList').find(i => i.email === userEmail).role < 1 && <TouchableOpacity onPress={() => {setShowMemberControl(true); setSelectedMember(user)}} style={{position: 'absolute', right: 0, top: getResponsiveHeight(27), width: getResponsiveWidth(32), justifyContent: 'center', alignItems: 'center'}}>
                      <EcoMore height={getResponsiveHeight(18)} width={getResponsiveWidth(5)} /> 
                    </TouchableOpacity>}
                  </View>
                )
              })}</> : null}
              {filteredUsers.filter(user => user.role === 2).length ? <><Text style={{fontSize: getResponsiveHeight(12), color: '#CCCCCC', paddingHorizontal: getResponsiveWidth(16), marginBottom: getResponsiveHeight(12), marginTop: getResponsiveHeight(48)}}>
                MEMBERS - {filteredUsers.filter(user => user.role === 2).length}
              </Text>
              {filteredUsers.filter(user => user.role === 2).map((user, i) => {
                return (
                  <View style={{paddingVertical: getResponsiveHeight(16), borderTopWidth: 1, borderColor: 'rgba(204, 204, 204, 0.24)', paddingHorizontal: getResponsiveWidth(16)}}>
                    <Text style={{fontSize: getResponsiveHeight(14), color: "#F1F1F1", fontFamily: 'Poppins-Medium'}}>{user.name}</Text>
                    <Text style={{fontSize: getResponsiveHeight(12), color: "#CCCCCC", fontFamily: 'Poppins-Medium', marginTop: getResponsiveHeight(4)}}>{user.email}</Text>
                    {getOrgAtribute('userList').find(i => i.email === userEmail).role < 2 && <TouchableOpacity onPress={() => {setShowMemberControl(true); setSelectedMember(user)}} style={{position: 'absolute', right: 0, top: getResponsiveHeight(27), width: getResponsiveWidth(32), justifyContent: 'center', alignItems: 'center'}}>
                      <EcoMore height={getResponsiveHeight(18)} width={getResponsiveWidth(5)} /> 
                    </TouchableOpacity>}
                  </View>
                )
              })}</> : null}
            </Pressable>
          </ScrollView>
          {showMemberControl && 
              <>
                <Pressable onPress={() => {setShowRoleControl(false); setShowMemberControl(false)}} style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)'}} />
                <View style={{ ...gridArea(844, 9, [showRoleControl ? 532 : kicking ? 844 : 598, 0, 844, 9]), backgroundColor: "#1E1E1E", paddingHorizontal: getResponsiveWidth(16), borderTopRightRadius: 24, borderTopLeftRadius: 24 }}>
                  <View
                    style={{
                      marginTop: getResponsiveHeight(28),
                      borderBottomWidth: 1,
                      borderBottomColor: 'rgba(204,204,204,0.6)',
                      paddingBottom: getResponsiveHeight(16),
                    }}
                  >
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      {showRoleControl && <TouchableOpacity onPress={() => setShowRoleControl(false)}><EcoBack height={getResponsiveHeight(14)}/></TouchableOpacity>}
                      <Text
                        numberOfLines={1}
                        style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-Medium', color: '#f1f1f1', maxWidth: 358, marginLeft: showRoleControl ? getResponsiveHeight(12) : 0 }}
                      >
                        {selectedMember.name}
                      </Text>
                    </View>
                    <View style={{marginTop: getResponsiveHeight(8), flexDirection: 'row', alignItems: 'center'}}>
                      {showRoleControl && <View style={{width: getResponsiveWidth(25)}}></View>}
                      <Text
                        numberOfLines={1}
                        style={{
                          fontSize: getResponsiveHeight(13),
                          fontFamily: 'Poppins-Medium',
                          color: '#cccccc',
                          maxWidth: 358,
                        }}
                      >
                        {selectedMember.email}
                      </Text>
                    </View>
                  </View>
                  {showRoleControl ? <><Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center', justifyContent: 'space-between' }}
                    onPress={() => handleUpdateRole(1)}
                  >
                    <View>
                      <Text style={{ color: '#F1F1F1', fontFamily: selectedMember.role === 1 ? 'Poppins-SemiBold' : 'Poppins-Regular', fontSize: getResponsiveHeight(14) }}>
                        Administrator
                      </Text>
                      <Text style={{ color: '#CCCCCC', fontFamily: 'Poppins-Italic', fontSize: getResponsiveHeight(12), marginTop: getResponsiveHeight(8), width: getResponsiveWidth(310) }}>
                        Owner privileges excluding the purchasing of licenses and granting administrator privileges
                      </Text>
                    </View>
                    {selectedMember.role === 1 && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)} />}
                  </Pressable>
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center', justifyContent: 'space-between' }}
                    onPress={() => handleUpdateRole(2)}
                  >
                    <View>
                      <Text style={{ color: '#F1F1F1', fontFamily: selectedMember.role === 2 ? 'Poppins-SemiBold' : 'Poppins-Regular', fontSize: getResponsiveHeight(14) }}>
                        Regular Member
                      </Text>
                      <Text style={{ color: '#CCCCCC', fontFamily: 'Poppins-Italic', fontSize: getResponsiveHeight(12), marginTop: getResponsiveHeight(8), width: getResponsiveWidth(310) }}>
                        Access projects and assets within the organization
                      </Text>
                    </View>
                    {selectedMember.role === 2 && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)} />}
                  </Pressable></> : <><Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => setShowRoleControl(true)}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoManage />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}>Manage Role</Text>
                  </Pressable>
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => {
                      setKicking(true);
                    }}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoKick />
                    </View>
                    <Text style={{ color: '#CF6679', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}>Kick</Text>
                  </Pressable></>}
                </View>
          </>}
          {kicking && 
          <View
            style={{
              ...gridArea(844, 9, [0, 1, 844, 8]),
              // paddingVertical: (24 / 844) * deviceHeight,
              // paddingHorizontal: (16 / 390) * deviceWidth,
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                backgroundColor: '#1e1e1e',
                borderRadius: 7,
                paddingHorizontal: getResponsiveWidth(16),
                paddingVertical: getResponsiveHeight(24),
              }}
            >
              <View>
                <Text style={{ ...styles.popupHeaderText }}>Kick {selectedMember.name}?</Text>
                <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight((16 / 844) * deviceHeight) }}>
                  Are you sure you want to kick <Text style={{fontFamily: 'Poppins-SemiBold'}}>{selectedMember.name}</Text> from <Text style={{fontFamily: 'Poppins-SemiBold'}}>{getOrgAtribute('orgName')}</Text>? Doing so will remove them 
                  the organization and deny them access to projects and assets within <Text style={{fontFamily: 'Poppins-SemiBold'}}>{getOrgAtribute('orgName')}</Text>.
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: getResponsiveHeight(52),
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    setKicking(false);
                  }}
                  style={{
                    height: getResponsiveHeight(47),
                    width: getResponsiveWidth(155),
                    borderRadius: 29,
                    backgroundColor: '#3F3F3F',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      ...styles.buttonText,
                    }}
                  >
                    Cancel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    handleKick();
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
                      ...styles.buttonText,
                    }}
                  >
                    Kick
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>}
        </View>
      )
      if (getOrgAtribute('owner') === userEmail) {
        return memberList
      } else {
        return memberList
      }
    }

    const handleSetRecipient = (user) => {
      setInviteRecipient(user.toLowerCase());
    }
  
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ ...styles.modalStyle, top: 0, left: 0, width: deviceWidth, height: deviceHeight }}
      >
        <Pressable onPress={() => {toggler(false); setShowMainNav(true)}} style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }} />
        <View
          style={{
            ...gridArea(844, 9, [
            !leaving && !deleting && !transfering ? returnRoleRow() : 844,
              0,
              844,
              9,
            ]),
            backgroundColor: '#1E1E1E',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            zIndex: 99999999999,
            opacity: deleting ? 0 : 1,
          }}
        >
          {!leaving && !deleting && !transfering ?
            <>
              {inviting ?
                <>
                <View
                  style={{
                    backgroundColor: '#1E1E1E',
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                    height: '100%',
                    paddingHorizontal: '4%',
                  }}
                >
                  <View style={{ marginTop: getResponsiveHeight(30) }}>
                    <Text style={{ fontFamily: "Poppins-SemiBold", fontSize: getResponsiveHeight(16), color: "#F1F1F1" }}>Organization Invite</Text>
                    <TextInput
                      style={{
                        color: '#f1f1f1',
                        borderWidth: 1,
                        borderColor: 'rgba(204, 204, 204, 0.6)',
                        borderRadius: 9,
                        paddingHorizontal: getResponsiveWidth(23),
                        paddingVertical: getResponsiveHeight(15),
                        marginTop: getResponsiveHeight(32),
                        height: getResponsiveHeight(51),
                        ...styles.inputText,
                      }}
                      value={inviteRecipient}
                      onChangeText={handleSetRecipient}
                      placeholderTextColor={passedStyles.placeholderInputText.color}
                      placeholderStyle={passedStyles.placeholderInputText.fontFamily}
                      placeholder='Enter email address'
                    />
                  </View>
                  {orgInviteErrMsg.length ?
                    <View style={{alignItems: 'center', flexDirection: 'row', marginTop: getResponsiveHeight(8)}}>
                      <EcoError />
                      <Text style={{fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: getResponsiveWidth(8)}}>{orgInviteErrMsg}</Text>
                    </View>
                  : null}
                  <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(56) }}>
                    <TouchableOpacity
                      onPress={() => {
                        setInviting(false);
                        setInviteRecipient('');
                        setOrgInviteErrMsg('');
                      }}
                      style={{
                        height: getResponsiveHeight(52),
                        width: getResponsiveWidth(171),
                        borderRadius: 29,
                        backgroundColor: '#3F3F3F',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        style={{
                          ...styles.popupHeaderText,
                        }}
                      >
                        Cancel
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleInvite()}
                      disabled={!inviteRecipient.length}
                      style={{
                        height: getResponsiveHeight(52),
                        width: getResponsiveWidth(171),
                        borderRadius: 29,
                        backgroundColor: inviteRecipient.length ? '#76B1CC' : '#3F3F3F',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        style={{
                          ...styles.popupHeaderText,
                          color: inviteRecipient.length ? '#f1f1f1' : '#818181',
                        }}
                      >
                        Invite
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                </>
              : 
              <>
                <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                  <View
                    style={{
                      marginTop: getResponsiveHeight(28),
                      borderBottomWidth: 1,
                      borderBottomColor: 'rgba(204,204,204,0.6)',
                      paddingBottom: getResponsiveHeight(16),
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1', maxWidth: getResponsiveWidth(358) }}
                    >
                      {getOrgAtribute("orgName")}
                    </Text>
                    <Text
                      numberOfLines={1}
                      style={{
                        fontSize: getResponsiveHeight(13),
                        fontFamily: 'Poppins-Medium',
                        color: '#cccccc',
                        marginTop: getResponsiveHeight(8),
                        maxWidth: getResponsiveWidth(358),
                      }}
                    >
                      Owner: <Text style={{color: '#f1f1f1'}}>{users.length ? users.filter((user) => user.email === getOrgAtribute('owner'))[0].name : null}</Text>
                    </Text>
                  </View>
                  {getOrgAtribute('userList').find(i => i.email === userEmail).role < 2 && <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center'}}
                    onPress={() => setInviting(true)}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoInvite />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>Invite</Text>
                  </Pressable>}
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => setShowMembers(true)}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoMembersList />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>Members List</Text>
                  </Pressable>
                  {/* {userEmail == getOrgAtribute('owner') && <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => {
                      // setTransfering(true);
                    }}
                  >
                    <View style={{ width: 40 }}>
                      <EcoRequestTransfer />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: 15 }}>
                      Request Ownership
                    </Text>
                  </Pressable>} */}
                  <Pressable
                    style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28)}}
                    onPress={() => {
                      setLeaving(true);
                    }}
                  >
                    <View style={{ width: getResponsiveWidth(40) }}>
                      <EcoLeaveOrg />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}>Leave Organization</Text>
                  </Pressable>
                  {/* <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => {
                      setDeleting(true);
                    }}
                  >
                    <View style={{ width: 40 }}>
                      <EcoTrashcan stroke={'#CF6679'}/>
                    </View>
                    <Text style={{ color: '#CF6679', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}>Delete Organization</Text>
                  </Pressable> */}

                  {/* <Button title={`Favorite ${names[app]}`} onPress={() => handleFavoriteProject()} /> */}
                  {/* <Button title={`Rename ${names[app]}`} onPress={() => {setEditing(true); setNewName(projects.filter(proj => proj.projectID === modalProjectID)[0].projectName)}} /> */}
                  {/* <View className='options-modal-item'>
                    <View>Delete Project</View>
                    <View><FaTrashAlt size={20} onClick={() => handleDeleteProject(projectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject)}/></View>
                  </View> */}
                  {/* {app === "ecosphere" ? <Button title={`Move ${names[app]}`} onPress={() => {setMoving(true)}} /> : null}
                  <Button title={`Delete ${names[app]}`} onPress={() => {setDeleting(true)}} /> */}
                </View>
              </>
              }
            </>
          : null}
        </View>
        {leaving ?
        <View
          style={{
            ...gridArea(844, 9, [0, 1, 844, 8]),
            // paddingVertical: (24 / 844) * deviceHeight,
            // paddingHorizontal: (16 / 390) * deviceWidth,
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              backgroundColor: '#1e1e1e',
              borderRadius: 7,
              paddingHorizontal: getResponsiveWidth(16),
              paddingVertical: getResponsiveHeight(24),
            }}
          >
            <View>
              <Text style={{ ...styles.popupHeaderText }}>Leave Organization</Text>
              <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
                Are you sure you want to leave your organization? You will need to be invited to regain access to your
                organization’s contents.
              </Text>
            </View>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: getResponsiveHeight(52),
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setLeaving(false);
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  backgroundColor: '#3F3F3F',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    ...styles.buttonText,
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleLeave();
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
                    ...styles.buttonText,
                  }}
                >
                  Leave
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        : null}
  
        {transfering ?
        <View
          style={{
            ...gridArea(844, 9, [0, 1, 844, 8]),
            // paddingVertical: (24 / 844) * deviceHeight,
            // paddingHorizontal: (16 / 390) * deviceWidth,
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              backgroundColor: '#1E1E1E',
              borderRadius: 7,
              paddingVertical: getResponsiveHeight(24),
              paddingHorizontal: getResponsiveWidth(16),
            }}
          >
            <Text style={{ ...styles.popupHeaderText }}>Transfer Request</Text>
            <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
              Requesting a transfer will notify the current organization owner of your request to take ownership of
              ecoAnalytics.
            </Text>
            <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
              Organization owners will have 1 week to respond to your request before it is automatically accepted.
            </Text>
            <Text style={{ ...styles.popupDescriptionText, marginTop: getResponsiveHeight(16) }}>
              While a request is active, no other administrators can send a transfer request for ecoAnalytics.
            </Text>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: getResponsiveHeight(52),
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setTransfering(false);
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  backgroundColor: '#3F3F3F',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    ...styles.buttonText,
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleTransfer();
                  setShowMainNav(true);
                }}
                style={{
                  height: getResponsiveHeight(47),
                  width: getResponsiveWidth(155),
                  borderRadius: 29,
                  backgroundColor: '#76B1CC',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    ...styles.buttonText,
                  }}
                >
                  Send Request
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        : null}
        {deleting ? 
            <View style={{...gridArea(844, 9, [300, 1, 650, 8]), ...styles.popup, paddingHorizontal: getResponsiveWidth(16), paddingVertical: getResponsiveHeight(24) }}>
              <Text style={{ ...styles.popupHeader, fontFamily: 'Poppins-Bold' }}>DELETE ACCOUNT?</Text>
              <View style={{ ...styles.redPopup, marginTop: getResponsiveHeight(20) }}>
                <Text style={{ ...styles.normalText, fontFamily: 'Poppins-SemiBold' }}>
                  Are you sure you want to delete your account?{'\n\n'}This action is irreversible and will permanently
                  remove your account.{'\n\n'}Once deleted, you will no longer be able to access your account or its
                  contents.
                </Text>
              </View>
              {/* <Button title="Cancel" onPress={() => {setSelectedSetting(""); setPassword("")}} />
                            <Button title="Delete" onPress={() => handleDeleteUser()} /> */}
              <View style={{ marginTop: getResponsiveHeight(32), flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions }}
                  onPress={() => {
                    setDeleting(false);
                  }}
                >
                  <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    ...styles.popupButton,
                    ...popupButtonDimentions,
                    backgroundColor: '#CF6679',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => handleDeleteUser()}
                >
                  <Text style={{ ...styles.popupButtonText, color: '#F1F1F1' }}>
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            </View> : null}
        {showMembers && renderMemberList()}
      </KeyboardAvoidingView>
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
      color: "#76B1CC"
    }
  });
  export default OrgModal;
  