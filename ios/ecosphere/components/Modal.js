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
  favoriteAA,
  favoriteProject,
  favoriteStation,
  moveProject,
} from '../helpers/fetchHelpers';
import { gridArea } from '../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../Context';

import EcoCloseX from '../assets/icons/EcoCloseX.svg';
import EcoStarOpen from '../assets/icons/EcoStarOpen.svg';
import EcoUserProfileEdit from '../assets/icons/EcoUserProfileEdit.svg';
import EcoMove from '../assets/icons/EcoMove.svg';
import EcoTrashcan from '../assets/icons/EcoTrashcan.svg';
import EcoFilledStar from '../assets/icons/EcoFilledStar.svg';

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
    setLicense,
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
  const { setProjectID, setLogo, projectID, userEmail } = useUniversalState();
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [moving, setMoving] = useState(false);
  const [newName, setNewName] = useState('');
  const [folderOpen, setFolderOpen] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('');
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
  };

  const handleSelectedProject = async (modalProjectID) => {
    // setProjectID(modalProjectID)
    // await getProjectAAs(modalProjectID)
    // await getProjectStations(modalProjectID)
    // // await getProjectDocs(projectID)
    handleCloseModal();
  };

  const handleMove = async () => {
    await moveProject(modalProjectID, selectedFolder);
    await fillProjects(
      setLogo,
      setProjects,
      setFiltered,
      setProjectID,
      orgCode,
      handleSelectedProject,
      userEmail,
      setOrgCode,
      setOrgs,
      setLicense,
      orgs,
      false
    );
  };

  const handleFavoriteProject = async () => {
    const status = selected.favorite === undefined ? true : !selected.favorite;
    switch (app) {
      case 'ecosphere':
        await favoriteProject(modalProjectID, status);
        await fillProjects(
          setLogo,
          setProjects,
          setFiltered,
          setProjectID,
          orgCode,
          handleSelectedProject,
          userEmail,
          setOrgCode,
          setOrgs,
          setLicense,
          orgs,
          false
        );
        break;
      case 'ecoscan':
        await favoriteAA(modalProjectID, status);
        await getProjectAAs(modalProjectID);
        break;
      case 'ecosnap':
        await favoriteStation(modalProjectID, status);
        // await getProjectStations(modalProjectID)
        break;
    }
  };

  const handleSubmit = async () => {
    switch (app) {
      case 'ecosphere':
        newProj = projects.filter((proj) => proj.projectID === modalProjectID)[0];
        newProj.projectName = newName;
        await editProject(modalProjectID, newProj);
        await fillProjects(
          setLogo,
          setProjects,
          setFiltered,
          setProjectID,
          orgCode,
          handleSelectedProject,
          userEmail,
          setOrgCode,
          setOrgs,
          setLicense,
          orgs,
          false
        );
        break;
      case 'ecoscan':
        await editAA(modalProjectID, newName);
        await getProjectAAs(modalProjectID);
        break;
      case 'ecosnap':
        await editStation(modalProjectID, newName);
        await getProjectStations(modalProjectID);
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
        break;
      case 'ecoscan':
        let index = 0;
        filteredAAs.forEach((proj, i) => {
          if (proj.aaID === modalProjectID) index = i;
        });
        await handleDeleteAA(index, false, projectAAs, modalProjectID, getProjectAAs);
        break;
      case 'ecosnap':
        let idx = 0;
        filteredStations.forEach((proj, i) => {
          if (proj.stationID === modalProjectID) idx = i;
        });
        await handleDeleteStation(idx, false, projectStations, modalProjectID, getProjectStations);
        break;
    }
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
      return projects.filter((proj) => proj.projectID === projectID)[0].projectName;
    }
  };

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
          ...gridArea(844, 9, [0, 0, 844, 9]),
          marginTop: 496,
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
                {!moving ?
                  <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                    <View
                      style={{
                        marginTop: 28,
                        borderBottomWidth: 1,
                        borderBottomColor: 'rgba(204,204,204,0.6)',
                        paddingBottom: 16,
                      }}
                    >
                      <Text style={{ fontSize: 16, fontFamily: 'Poppins-Medium', color: '#f1f1f1' }}>
                        {selected ? getProjectName() : null}
                      </Text>
                      <Text style={{ fontSize: 13, fontFamily: 'Poppins-Medium', color: '#cccccc', marginTop: 8 }}>
                        {selected ? getSubtitle() : null}
                      </Text>
                    </View>
                    <Pressable
                      style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                      onPress={() => handleFavoriteProject()}
                    >
                      <View style={{ width: 40 }}>
                        <EcoStarOpen
                          fill={
                            projects.filter((project) => project.projectID === modalProjectID)[0].favorite === true ?
                              '#fdcc0d'
                            : '#1e1e1e'
                          }
                          stroke={
                            projects.filter((project) => project.projectID === modalProjectID)[0].favorite === true ?
                              '#fdcc0d'
                            : '#c4c4c4'
                          }
                        />
                      </View>
                      <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}>Favorite</Text>
                    </Pressable>
                    <Pressable
                      style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                      onPress={() => {
                        setEditing(true);
                        setNewName(getProjectName());
                      }}
                    >
                      <View style={{ width: 40 }}>
                        <EcoUserProfileEdit />
                      </View>
                      <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}>Rename</Text>
                    </Pressable>
                    {app === 'ecosphere' ?
                      <Pressable
                        style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                        onPress={() => {
                          setMoving(true);
                        }}
                      >
                        <View style={{ width: 40 }}>
                          <EcoMove />
                        </View>
                        <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}>Move</Text>
                      </Pressable>
                    : null}
                    <Pressable
                      style={{ flexDirection: 'row', marginTop: 28, alignItems: 'center' }}
                      onPress={() => {
                        setDeleting(true);
                      }}
                    >
                      <View style={{ width: 40 }}>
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
                : <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                    <Button
                      title='Back'
                      onPress={() => {
                        setMoving(false);
                        setSelectedFolder('');
                      }}
                    />
                    <Picker
                      name='folder'
                      toggler={setFolderOpen}
                      items={folders.map((folder) => {
                        return { label: folder, value: folder };
                      })}
                      set={setSelectedFolder}
                    />
                    {/* <ScrollView>
                      {folders.map((folder, idx) => {
                        return (
                          <Button
                            title={
                              (
                                selectedFolder === folder ||
                                (projects.filter((project) => project.projectID === modalProjectID)[0].folder ===
                                  folder) &
                                  !selectedFolder.length
                              ) ?
                                `${folder} (selected)`
                              : folder
                            }
                            onPress={() => setSelectedFolder(folder)}
                            key={idx}
                          />
                        );
                      })}
                    </ScrollView> */}
                    <View
                      style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 36, marginTop: 56 }}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          setMoving(false);
                          setSelectedFolder('');
                        }}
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
                        onPress={() => {
                          handleMove();
                        }}
                        style={{
                          ...styles.modalButton,
                          backgroundColor: '#76b1cc',
                          flexDirection: 'row',
                          width: deviceWidth / 2 - 24,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text style={{ ...styles.buttonText }}>Move</Text>
                      </TouchableOpacity>
                    </View>
                    {/* <Button
                      title='Cancel'
                      onPress={() => {
                        setMoving(false);
                        setSelectedFolder('');
                      }}
                    />
                    <Button
                      title='Move'
                      onPress={() => {
                        handleMove();
                      }}
                    /> */}
                  </View>
                }
              </>
            : <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
                <Text style={{ ...styles.headerText, marginTop: 28, marginBottom: 32 }}>Rename Project</Text>
                <TextInput value={newName} style={{ ...styles.inputBox, color: '#f1f1f1' }} onChangeText={setNewName} />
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
            ...gridArea(844, 9, [299, 1, 546, 8]),
            ...styles.popup,
            zIndex: 999999999999999,
            justifyContent: 'center',
          }}
        >
          <Text style={{ ...styles.headerText }}>Delete {names[app]}</Text>
          <Text style={{ fontSize: 14, fontFamily: 'Poppins-Regular', color: '#cccccc', marginTop: 16 }}>
            Are you sure you want to delete{' '}
            <Text style={{ fontSize: 14, fontFamily: 'Poppins-Medium', color: '#f1f1f1' }}>
              {projects.filter((proj) => proj.projectID === modalProjectID)[0].projectName}
            </Text>
            ? This action is irreversible and will permanently delete its contents.
            {/* {projects.filter((proj) => proj.projectID === modalProjectID)[0].projectName} */}
          </Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 52 }}>
            <TouchableOpacity
              onPress={() => setDeleting(false)}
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
              onPress={async () => {
                await handleDelete();
              }}
              style={{
                ...styles.modalButton,
                backgroundColor: '#cf6679',
                flexDirection: 'row',
                width: deviceWidth / 2 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ ...styles.buttonText }}>Delete</Text>
            </TouchableOpacity>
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
