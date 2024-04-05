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
  editAA,
  editProject,
  editStation,
  favoriteAA,
  favoriteProject,
  favoriteStation,
  moveProject,
} from '../helpers/fetchHelpers';
import { gridArea } from '../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../Context';

import EcoManageAccess from '../assets/icons/EcoManageAccess.svg';
import EcoStarOpen from '../assets/icons/EcoStarOpen.svg';
import EcoUserProfileEdit from '../assets/icons/EcoUserProfileEdit.svg';
import EcoMove from '../assets/icons/EcoMove.svg';
import EcoTrashcan from '../assets/icons/EcoTrashcan.svg';
import EcoLocked from '../../assets/EcoLocked.svg';

import Picker from '../../Picker';
import ManageAccess from './ManageAccess';
import MergeAsset from './MergeAsset';
import CopyAsset from './CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Modal = ({ app = 'ecosphere' }) => {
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
  } = useGlobalState();

  const { setProjectID, setLogo, projectID, userEmail, setPopupMsgState, setClearPopupState, getResponsiveHeight, getResponsiveWidth, isConnected } = useUniversalState();
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [moving, setMoving] = useState(false);
  const [newName, setNewName] = useState('');
  const [managingAccess, setManagingAccess] = useState(false);
  const [folderOpen, setFolderOpen] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [merging, setMerging] = useState(false);
  const [copying, setCopying] = useState(false);

  useEffect(() => {
    getOrgFolders(orgCode);
  }, []);

  useEffect(() => {
    switch (app) {
      case 'ecosphere':
        const newSelected = projects.filter((proj) => proj.projectID === modalProjectID)[0];
        // console.log(newSelected)
        setSelected(projects.filter((proj) => proj.projectID === modalProjectID)[0]);
        break;
      case 'ecoscan':
        setSelected(projectAAs.filter((aa) => aa.aaID === modalProjectID)[0]);
        break;
      case 'ecosnap':
        setSelected(projectStations.filter((station) => station.stationID === modalProjectID)[0]);
        break;
    }
  }, [modalProjectID, JSON.stringify(projects)]);

  if (!isModalVisible) return null;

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
        if (!isConnected) {
          setPopupMsgState({ message: 'No internet connection, Saving Locally', success: false });
          setClearPopupState(true);
          const action = {
            action: "rename",
            stationID: modalProjectID,
            newName: newName,
            timestamp: Date.now(),
          }
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction'));
          actionArray.push(action);
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curStations = curData.stations[projectID].projObj;
          const currStation = curStations.find((station) => station.stationID === modalProjectID);
          currStation.stationName = newName;
          const newStations = curStations.filter((station) => station.stationID !== modalProjectID);
          newStations.push(currStation);
          curData.stations[projectID].projObj = newStations;
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          await getProjectStations(projectID);
          return
        }
        await editStation(modalProjectID, newName, setPopupMsgState, setClearPopupState);
        await getProjectStations(projectID);
        break;
    }
  };

  const handleDelete = async () => {
    setDeleting(false);
    switch (app) {
      case 'ecosphere':
        if (!isConnected) {
          setPopupMsgState({ message: 'No internet connection, Saving Locally', success: false });
          setClearPopupState(true);
          const action = {
            action: "archive-project",
            deleteID: modalProjectID
          }
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'))
          const curProjects = curData.projects.map(proj => {
            if (proj.projectID === modalProjectID) {
              proj.archived = true;
            }
            return proj;
          })
          curData.projects = curProjects;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          setProjects(curProjects);
          setFiltered(curProjects)
        } else {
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
        }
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
        if (!isConnected) {
          setPopupMsgState({ message: 'No internet connection, Saving Locally', success: false });
          setClearPopupState(true);
          const action = {
            action: "archive-station",
            deleteID: modalProjectID
          }
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'))
          const curStations = curData.stations[projectID].projObj.map(proj => {
            if (proj.stationID === modalProjectID) {
              proj.archived = true;
            }
            return proj;
          })
          const curImages = curData.stations[projectID].images.map(proj => {
            if (proj.stationID === modalProjectID) {
              proj.archived = true;
            }
            return proj;
          })
          curData.stations[projectID].projObj = curStations;
          curData.stations[projectID].images = curImages;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          await getProjectStations(projectID);
        } else {
          await handleDeleteStation(modalProjectID, false, projectStations, projectID, getProjectStations);
          setPopupMsgState({ message: `Success: Asset Deleted`, success: true });
          setClearPopupState(true);
        }
        break;
    }
    handleCloseModal();
  };

  const getProjectName = () => {
    switch (app) {
      case 'ecosphere':
        return selected.projectName;
      case 'ecoscan':
        return selected.aaName;
      case 'ecosnap':
        return selected.stationName;
    }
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
  const ecosphereHeight = getResponsiveHeight(411);
  const assetsHeight = deviceHeight * 0.32;
  const renameHeight = deviceHeight * 0.3;

  const names = {
    ecosphere: 'Project',
    ecoscan: 'AA',
    ecosnap: 'Station',
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ ...styles.modalStyle, top: 0, left: 0, width: deviceWidth, height: deviceHeight }}
    >
      <Pressable
        onPress={() => handleCloseModal()}
        style={{ ...styles.modalStyle, ...gridArea(844, 9, [0, 0, 844, 9]) }}
      ></Pressable>
      <View
        style={{
          ...gridArea(844, 9, [
            app === 'ecosphere' ? 433 : 844 - getRows(assetsHeight),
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
        {!deleting ?
          <>
            {!editing ?
              <>
                <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                  <View
                    style={{
                      marginTop: 28,
                      borderBottomWidth: 1,
                      borderBottomColor: 'rgba(204,204,204,0.6)',
                      paddingBottom: 16,
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      style={{ fontSize: 16, fontFamily: 'Poppins-Medium', color: '#f1f1f1', maxWidth: 358 }}
                    >
                      {selected ? getProjectName() : null}
                    </Text>
                    <Text
                      numberOfLines={1}
                      style={{
                        fontSize: 13,
                        fontFamily: 'Poppins-Medium',
                        color: '#cccccc',
                        marginTop: 8,
                        maxWidth: 358,
                      }}
                    >
                      {selected ? getSubtitle() : null}
                    </Text>
                  </View>
                  {app === "ecosphere" && <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => handleFavoriteProject()}
                    disabled={!isConnected}
                  >
                    <View style={{ width: 40, justifyContent: 'center' }}>
                      {isConnected ? <EcoStarOpen
                        fill={selected && selected.favorite === true ? '#fdcc0d' : '#1e1e1e'}
                        stroke={selected && selected.favorite === true ? '#fdcc0d' : '#c4c4c4'}
                      /> : <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#818181'} />}
                    </View>
                    <Text style={{ color: isConnected ? '#F1F1F1' : "#A7A7A7", fontFamily: isConnected ? 'Poppins-SemiBold' : "Poppins-Medium", fontSize: 15 }}>Favorite</Text>
                  </Pressable>}
                  {app === "ecosnap" && projects.find(i => i.projectID === projectID).users.find(user => user.email === userEmail).merge && <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => setMerging(true)}
                    disabled={!isConnected}
                  >
                    <View style={{ width: 40, justifyContent: 'center' }}>
                      {isConnected ? <EcoManageAccess
                    /> : <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#818181'} />}
                    </View>
                    <Text style={{ color: isConnected ? '#F1F1F1' : "#A7A7A7", fontFamily: isConnected ? 'Poppins-SemiBold' : "Poppins-Medium", fontSize: 15 }}>Merge Asset</Text>
                  </Pressable>}
                  {app === "ecosnap" && projects.find(i => i.projectID === projectID).users.find(user => user.email === userEmail).merge && <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => setCopying(true)}
                    disabled={!isConnected}
                  >
                    <View style={{ width: 40, justifyContent: 'center' }}>
                      {isConnected ? <EcoManageAccess
                    /> : <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#818181'} />}
                    </View>
                    <Text style={{ color: isConnected ? '#F1F1F1' : "#A7A7A7", fontFamily: isConnected ? 'Poppins-SemiBold' : "Poppins-Medium", fontSize: 15 }}>Copy Asset</Text>
                  </Pressable>}
                  {app === "ecosphere" && orgs.find(org => org.orgCode === orgCode).userList.find(i => i.email === userEmail).role < 2 && <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => setManagingAccess(true)}
                    disabled={!isConnected}
                  >
                    <View style={{ width: 40, justifyContent: 'center' }}>
                      {isConnected ? <EcoManageAccess
                    /> : <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#818181'} />}
                    </View>
                    <Text style={{ color: isConnected ? '#F1F1F1' : "#A7A7A7", fontFamily: isConnected ? 'Poppins-SemiBold' : "Poppins-Medium", fontSize: 15 }}>Manage Access</Text>
                  </Pressable>}
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => {
                      setEditing(true);
                      setNewName(getProjectName());
                    }}
                    disabled={!isConnected}
                  >
                    <View style={{ width: 40, justifyContent: 'center' }}>
                      {isConnected ? <EcoUserProfileEdit
                    /> : <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#818181'} />}
                    </View>
                    <Text style={{ color: isConnected ? '#F1F1F1' : "#A7A7A7", fontFamily: isConnected ? 'Poppins-SemiBold' : "Poppins-Medium", fontSize: 15 }}>Rename</Text>
                  </Pressable>
                  {app === 'ecosphere' ?
                    <Pressable
                      style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                      onPress={() => {
                        setMoving(true);
                      }}
                      disabled={!isConnected}
                    >
                      <View style={{ width: 40, justifyContent: 'center' }}>
                        {isConnected ? <EcoMove
                      /> : <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#818181'} />}
                      </View>
                      <Text style={{ color: isConnected ? '#F1F1F1' : "#A7A7A7", fontFamily: isConnected ? 'Poppins-SemiBold' : "Poppins-Medium", fontSize: 15 }}>Move</Text>
                    </Pressable>
                  : null}
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                    onPress={() => {
                      setDeleting(true);
                    }}
                  >
                    <View style={{ width: 40, justifyContent: 'center' }}>
                      <EcoTrashcan />
                    </View>
                    <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}>Delete</Text>
                  </Pressable>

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
            : <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                <Text style={{ ...styles.headerText, marginTop: 28, marginBottom: 32 }}>
                  Rename {app == 'ecosphere' ? 'Project' : 'Asset'}
                </Text>
                <TextInput 
                  value={newName} 
                  style={{ ...styles.inputBox, ...styles.inputText, }} 
                  onChangeText={setNewName}
                  placeholderTextColor={styles.placeholderInputText.color}
                  placeholderStyle={styles.placeholderInputText.fontFamily}
                />
                {/* <Button title='Cancel' onPress={() => setEditing(false)} />
                <Button title='Submit' onPress={async () => await handleSubmit()} /> */}
                <View
                  style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 36, marginTop: 56 }}
                >
                  <TouchableOpacity
                    onPress={() => setEditing(false)}
                    style={{
                      ...styles.modalButton,
                      width: deviceWidth / 2 - 24,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ ...styles.buttonText }}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={async () => await handleSubmit()}
                    style={{
                      ...styles.modalButton,
                      backgroundColor: '#76b1cc',
                      flexDirection: 'row',
                      width: deviceWidth / 2 - 24,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ ...styles.buttonText }}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            }
          </>
        : null}
      </View>
      {deleting ?
        <View
          style={{
            // ...gridArea(844, 9, [299, 1, 546, 8]),
            ...gridArea(844, 9, [0, 1, 844, 8]),
            zIndex: 999999999999999,
            alignItems:'center', 
            justifyContent: 'center'
          }}
        >
          <View style={{...styles.popup}}>
            <Text style={{ ...styles.headerText }}>Delete {names[app]}</Text>
            <Text style={{ fontSize: 14, fontFamily: 'Poppins-Regular', color: '#cccccc', marginTop: 16 }}>
              Are you sure you want to delete{' '}
              <Text style={{ fontSize: 14, fontFamily: 'Poppins-Medium', color: '#f1f1f1' }}>{getProjectName()}</Text>?
              This action is irreversible and will permanently delete its contents.
              {/* {projects.filter((proj) => proj.projectID === modalProjectID)[0].projectName} */}
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 52 }}>
              <TouchableOpacity
                onPress={() => setDeleting(false)}
                style={{
                  ...styles.modalButton,
                  width: deviceWidth / 2 - 42,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: '#f1f1f1' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={async () => {
                  await handleDelete();
                }}
                style={{
                  ...styles.modalButton,
                  backgroundColor: '#cf6679',
                  flexDirection: 'row',
                  width: deviceWidth / 2 - 42,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: '#f1f1f1' }}>Delete</Text>
              </TouchableOpacity>
            
            </View>
          </View>
          {/* <Button
          title='Delete'
          onPress={async () => {
            await handleDelete();
          }}
        />
        <Button title='Cancel' onPress={() => setDeleting(false)} /> */}
        </View>
      : null}

      {moving ?
        <Picker
          name='Move Project'
          toggler={setMoving}
          items={folders.map((folder) => {
            return { label: folder, value: folder };
          })}
          selected={selected && selected.folder}
          set={handleMove}
        />
      : null}
      {managingAccess && <ManageAccess toggler={setManagingAccess} />}
      {merging && <MergeAsset toggler={setMerging} />}
      {copying && <CopyAsset toggler={setCopying} />}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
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
});

export default Modal;
