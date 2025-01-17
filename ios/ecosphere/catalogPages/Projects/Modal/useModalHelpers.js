import {
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  View,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useGlobalState } from '../../../Context';
import {
  checkOrg,
  editAA,
  editStation,
  favoriteAA,
  favoriteProject,
  favoriteStation,
  moveProject,
  deleteAA, 
  deleteProject, 
  deleteStation, 
  getProjects, 
  updateProject
} from '../../../helpers/fetchHelpers';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../Context';

import EcoManageAccess from '../../../assets/icons/EcoManageAccess.svg';
import EcoStarOpen from '../../../assets/icons/EcoStarOpen.svg';
import EcoUserProfileEdit from '../../../assets/icons/EcoUserProfileEdit.svg';
import EcoMove from '../../../assets/icons/EcoMove.svg';
import EcoTrashcan from '../../../assets/icons/EcoTrashcan.svg';
import EcoLocked from '../../../../assets/EcoLocked.svg';

import Picker from '../../../../universalComponents/Picker';
import ManageAccess from './pages/ManageAccess./ManageAccess';
import MergeAsset from './pages/MergeAsset/MergeAsset';
import CopyAsset from './pages/CopyAsset/CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../universalComponents/SlideUp';
import useInfoHelpers from '../../../../useFetchHelpers';
import Config from '../../../../Config';
import useAWSHelpers from '../../../helpers/awsHelpers';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../../slices/globalValuesSlice';
import { replaceFiltered, replaceProjectID, replaceProjects } from '../../../../slices/globalDataSlice';



const useModalHelpers = (useCatalogHelpers) => {

  // CONTEXT VALUES
  const {
    getOrgFolders,
    filteredAAs,
    projectAAs,
    projectStations,
    getProjectAAs,
    getProjectStations,
    modalProjectID,
    setModalProjectID,
    isModalVisible,
    setIsModalVisible,
    setShowMainNav,
    selectedApp,
    projectDocs,
    getProjectDocs,
  } = useGlobalState();

  const {
    orgs,
    projects,
    orgCode,
    projectID,
    userEmail,
    isConnected,
    handleDeleteAssociatedRequests,
    images,
    updateStations,
    stationData
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()

  const {
    deleteFromAWS
  } = useAWSHelpers()

  const {
    fillProjects
  } = useCatalogHelpers;

  const dispatch = useDispatch();
      
      
      
      
  // STATE VALUES
  const [selected, setSelected] = useState(null);
  const [selectedImages, setSelectedImages] = useState(null);

  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [moving, setMoving] = useState(false);
  const [newName, setNewName] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newNumber, setNewNumber] = useState(0);
  const [managingAccess, setManagingAccess] = useState(false);
  const [merging, setMerging] = useState(false);
  const [copying, setCopying] = useState(false);
  const [renamingAsset, setRenamingAsset] = useState(false);
  const [newAssetName, setNewAssetName] = useState('');
  const [renameProjectError, setRenameProjectError] = useState(false);
  const [newProjectNumberError, setNewProjectNumberError] = useState(false);
  const [renameStationError, setRenameStationError] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const names = {
    ecosphere: 'Project',
    ecoscan: 'AA',
    ecosnap: 'Station',
  };
  const app = selectedApp.length ? selectedApp : 'ecosphere'
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    if (isModalVisible) {
      getOrgFolders(orgCode);
    }
  }, [isModalVisible]);

  useEffect(() => {
    if (isModalVisible) {
      switch (app) {
        case 'ecosphere':
          const proj = projects.find((proj) => proj.projectID === modalProjectID);
          setSelected(proj);
          setNewName(proj.projectName);
          setNewClient(proj.projectClient);
          setNewNumber(proj.projectNumber);
          break;
        case 'ecoscan':
          setSelected(projectAAs.filter((aa) => aa.aaID === modalProjectID)[0]);
          break;
        case 'ecosnap':
          setSelected(projectStations.find((station) => station.stationID === modalProjectID));
          setSelectedImages(images.filter((image) => image.stationID === modalProjectID));
          break;
        case 'ecodocs':
          setSelected(projectDocs.find((doc) => doc.formID === modalProjectID));

      }
    }
  }, [modalProjectID, JSON.stringify(projects), isModalVisible]);
      
      
      
      
  // FUNCTIONS

  const getProjectName = () => {
    switch (app) {
      case 'ecosphere':
        return selected.projectName;
      case 'ecoscan':
        return selected.aaName;
      case 'ecosnap':
        return selected.stationName;
      case 'ecodocs':
        return selected.formName;
    }
  };

  const getSubtitle = () => {
    if (app === 'ecosphere') {
      return selected.projectNumber;
    } else if (app === 'ecosnap') {
      return selected.name ? selected.name : projects.filter((proj) => proj.projectID === projectID)[0].projectName;
    } else if (app === 'ecodocs') {
      return selected.userName;
    }
  };

        
      
      
      
      
  // HANDLERS
  const handleDeleteAA = async (idx) => {
    await deleteAA(projectAAs[idx].aaID);
    await deleteFromAWS(
      process.env.EXPO_PUBLIC_ECOSCAN_BUCKET,
      process.env.EXPO_PUBLIC_ECOSCAN_REGION,
      modalProjectID,
      projectAAs[idx].aaID
    );
  };

  const handleDeleteStation = async (group) => {
    await deleteStation(modalProjectID);

    group !== true && getProjectStations(modalProjectID);
  };

  const handleDeleteProject = async () => {
    await deleteProject(modalProjectID);
    const projects = await getProjects(orgCode);
    dispatch(replaceProjects(projects));
    dispatch(replaceFiltered(projects));
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setModalProjectID('');
    setShowMainNav(true);
    setSelected(null);
    setSelectedImages(null);
    setDeleting(false);
    setEditing(false);
    setMoving(false);
    setNewName('');
    setRenameProjectError(false);
    setNewProjectNumberError(false);
    setNewClient('');
    setNewNumber('');
  };

  const handleSelectedProject = async (modalProjectID) => {
    dispatch(replaceProjectID(modalProjectID));
    // await getProjectAAs(modalProjectID);
    await getProjectStations(modalProjectID);
    // await getProjectDocs(projectID)
    handleCloseModal();
  };

  const handleMove = async (folder) => {
    await moveProject(modalProjectID, folder);
    await fillProjects();
    handleCloseModal();
    dispatch(replacePopupMsg({ message: `Success: Moved to ${folder}`, success: true }));
    dispatch(triggerPopupMsgClear());
  };

  const handleFavoriteProject = async () => {
    const status = selected.favorite === undefined ? true : !selected.favorite;
    switch (app) {
      case 'ecosphere':
        await favoriteProject(modalProjectID, status);
        await fillProjects();
        break;
      case 'ecoscan':
        await favoriteAA(modalProjectID, status);
        await getProjectAAs(projectID);
        break;
      case 'ecosnap':
        await favoriteStation(modalProjectID, status);
        await getProjectStations(projectID);
        break;
    }
  };

  const handleEditProject = async () => {
    try {
      if (newName !== selected.projectName) {
        if (!isConnected) {
          dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          dispatch(triggerPopupMsgClear());
          const action = {
            action: 'edit-project',
            projectID: modalProjectID,
            key: "projectName",
            value: newName,
          };
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curProjects = curData.projects.map((proj) => {
            if (proj.projectID === modalProjectID) {
              proj.projectName = newName;
            }
            return proj;
          });
          const curStations = curData.assets[projectID].stations.map((proj) => {
            if (proj.projectID === modalProjectID) {
              proj.projectName = newName;
            }
            return proj;
          });
          const curImages = curData.assets[projectID].images.map((proj) => {
            if (proj.projectID === modalProjectID) {
              proj.projectName = newName;
            }
            return proj;
          });
          curData.assets[projectID].stations = curStations;
          curData.assets[projectID].images = curImages;
          curData.projects = curProjects;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          dispatch(replaceProjects(curProjects));
          dispatch(replaceFiltered(curProjects));
          return
        }
        await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
          method: 'PUT',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            projectID: modalProjectID,
            key: "projectName",
            value: newName,
          }),
        });
      }
      if (newClient !== selected.projectClient) {
        if (!isConnected) {
          dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          dispatch(triggerPopupMsgClear());
          const action = {
            action: 'edit-project',
            projectID: modalProjectID,
            key: "projectClient",
            value: newClient,
          };
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curProjects = curData.projects.map((proj) => {
            if (proj.projectID === modalProjectID) {
              proj.projectClient = newClient;
            }
            return proj;
          });
          curData.projects = curProjects;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          dispatch(replaceProjects(curProjects));
          dispatch(replaceFiltered(curProjects));
          return
        }
        await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
          method: 'PUT',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            projectID: modalProjectID,
            key: "projectClient",
            value: newClient,
          }),
        });
      }
      if (parseInt(newNumber) !== parseInt(selected.projectNumber)) {
        if (!isConnected) {
          dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          dispatch(triggerPopupMsgClear());
          const action = {
            action: 'edit-project',
            projectID: modalProjectID,
            key: "projectNumber",
            value: newNumber,
          };
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curProjects = curData.projects.map((proj) => {
            if (proj.projectID === modalProjectID) {
              proj.projectNumber = newNumber;
            }
            return proj;
          });
          curData.projects = curProjects;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          dispatch(replaceProjects(curProjects));
          dispatch(replaceFiltered(curProjects));
          return
        }
        await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
          method: 'PUT',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            projectID: modalProjectID,
            key: "projectNumber",
            value: newNumber,
          }),
        });
      }
      setRenameProjectError(false);
      setNewProjectNumberError(false);
      dispatch(replacePopupMsg({ message: 'Your project has been updated.', success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
      throw new Error(error);
    }
  }

  const handleSubmit = async () => {
    switch (app) {
      case 'ecosphere':
        let duplicate = false;
        if (projects.some((proj) => proj.projectName === newName) && newName !== selected.projectName) {
          setRenameProjectError(true);
          duplicate = true
        } else {
          setRenameProjectError(false);
        }
        if (projects.some((proj) => proj.projectNumber === newNumber && newNumber !== selected.projectNumber)) {
          setNewProjectNumberError(true);
          duplicate = true
        } else {
          setNewProjectNumberError(false);
        }
        if (duplicate) return;
        await handleEditProject();
        handleCloseModal();
        await fillProjects();
        break;
      case 'ecoscan':
        await editAA(modalProjectID, newName);
        await getProjectAAs(projectID);
        break;
      case 'ecodocs':
        if (projectDocs.some((form) => form.formName === newAssetName)) {
          setRenameStationError(true);
          return;
        }
        await fetch(`${Config.ECODOCS_SERVER}/api/forms/update`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify(
            {
              formID: modalProjectID,
              key: "formName",
              value: newAssetName,
            }
          ),
        });
        await getProjectDocs(projectID);
        setRenameStationError(false);
        handleCloseModal();
        break;
      case 'ecosnap':
        if (stationData.some((station) => station.stationName === newAssetName)) {
          setRenameStationError(true);
          return;
        }
        if (!isConnected) {
          dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          dispatch(triggerPopupMsgClear());
          const action = {
            action: 'rename-station',
            stationID: modalProjectID,
            newName: newAssetName,
            timestamp: Date.now(),
          };
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction'));
          actionArray.push(action);
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curStations = curData.assets[projectID].stations;
          const curImages = curData.assets[projectID].images;
          const currStation = curStations.find((station) => station.stationID === modalProjectID);
          currStation.stationName = newAssetName;
          const newStations = curStations.filter((station) => station.stationID !== modalProjectID);
          newStations.push(currStation);
          const newImages = curImages.map((image) => {
            if (image.stationID === modalProjectID) {
              image.stationName = newAssetName;
            }
            return image;
          })
          curData.assets[projectID].images = newImages;
          curData.assets[projectID].stations = newStations;
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          await getProjectStations(projectID);
          return;
        }
        await editStation(modalProjectID, newAssetName, (msg) => dispatch(replacePopupMsg(msg)), dispatch(triggerPopupMsgClear()));
        await getProjectStations(projectID);
        setRenameStationError(false);
        handleCloseModal();
        break;
    }
  };

  const handleDelete = async () => {
    setDeleting(false);
    switch (app) {
      case 'ecosphere':
        if (!isConnected) {
          dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          dispatch(triggerPopupMsgClear());
          const action = {
            action: 'archive-project',
            deleteID: modalProjectID,
          };
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curProjects = curData.projects.map((proj) => {
            if (proj.projectID === modalProjectID) {
              proj.archived = true;
            }
            return proj;
          });
          curData.projects = curProjects;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          dispatch(replaceProjects(curProjects));
          dispatch(replaceFiltered(curProjects));
        } else {
          await handleDeleteProject(
            modalProjectID,
            projectAAs,
            projectStations,
            (p) => dispatch(replaceProjects(p)),
            (f) => dispatch(replaceFiltered(f)),
            orgCode,
            handleSelectedProject
          );
          await fillPermissionInfo();
          await fillProjects();
          dispatch(replacePopupMsg({ message: `Success: project archived`, success: true }));
          dispatch(triggerPopupMsgClear());
        }
        break;
      case 'ecoscan':
        let index = 0;
        filteredAAs.forEach((proj, i) => {
          if (proj.aaID === modalProjectID) index = i;
        });
        await handleDeleteAA(index);
        dispatch(replacePopupMsg({ message: `Success: Asset Deleted`, success: true }));
        dispatch(triggerPopupMsgClear());
        break;
      case 'ecodocs':
        await fetch(`${Config.ECODOCS_SERVER}/api/forms/archive`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            formID: modalProjectID,
            status: true,
          }),
        })
        await getProjectDocs(projectID);
        dispatch(replacePopupMsg({ message: `Asset archived.`, success: true }));
        dispatch(triggerPopupMsgClear());
        break;
      case 'ecosnap':
        if (!isConnected) {
          dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          dispatch(triggerPopupMsgClear());
          const action = {
            action: 'archive-station',
            deleteID: modalProjectID,
          };
          const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          actionArray.push(action);
          const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          const curStations = curData.assets[projectID].stations.map((proj) => {
            if (proj.stationID === modalProjectID) {
              proj.archived = true;
            }
            return proj;
          });
          const curImages = curData.assets[projectID].images.map((proj) => {
            if (proj.stationID === modalProjectID) {
              proj.archived = true;
            }
            return proj;
          });
          curData.stations[projectID].projObj = curStations;
          curData.stations[projectID].images = curImages;
          await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          await getProjectStations(projectID);
        } else {
          await handleDeleteStation(false);
          await updateStations(projectID);
          dispatch(replacePopupMsg({ message: `Success: asset archived`, success: true }));
          dispatch(triggerPopupMsgClear());
        }
        break;
    }
    const deletedRequest = await handleDeleteAssociatedRequests(modalProjectID);
    if (deletedRequest) {
      await fillOrgInfo()
      await fillPermissionInfo()
      await fillRoleInfo()
    }
    handleCloseModal();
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
    backgroundColor: '#1e1e1e',
  },

  headerText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },

  placeholderInputText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular',
  },

  inputText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Medium',
  },

  modalButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99999,
  },

  inputBox: {
    borderColor: 'rgba(204, 204, 204, 0.55)',
    borderWidth: 0.5,
    backgroundColor: '#2a2a2a',
    borderRadius: 9,
    width: '99%',
  },
});
      
      
  return {
    selected, setSelected,
    selectedImages, setSelectedImages,
    deleting, setDeleting,
    editing, setEditing,
    moving, setMoving,
    newName, setNewName,
    newClient, setNewClient,
    newNumber, setNewNumber,
    managingAccess, setManagingAccess,
    merging, setMerging,
    copying, setCopying,
    renamingAsset, setRenamingAsset,
    newAssetName, setNewAssetName,
    renameProjectError, setRenameProjectError,
    newProjectNumberError, setNewProjectNumberError,
    renameStationError, setRenameStationError,


    names,
    app,




    getProjectName,
    getSubtitle,




    handleCloseModal,
    handleSelectedProject,
    handleMove,
    handleFavoriteProject,
    handleSubmit,
    handleDelete,




    styles,
  }
}
    
export default useModalHelpers;