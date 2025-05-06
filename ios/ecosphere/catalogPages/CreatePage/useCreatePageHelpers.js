import { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet
} from 'react-native';

import Project from '../../components/Project';
import Fuse from 'fuse.js';

import { handleCreateProject, handleCreateStation } from '../../helpers/catalogHelpers';
import { createFolder, getStations } from '../../helpers/fetchHelpers';

import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import useInfoHelpers from '../../../useFetchHelpers';
import Config from '../../../Config';
import { useDispatch } from 'react-redux';
import { replaceAppState, replacePopupMsg, startBuffering, stopBuffering, triggerPopupMsgClear } from '../../../slices/globalValuesSlice';
import { replacePermissions } from '../../../slices/permissionsSlice';
import { replaceFiltered, replaceProjectID, replaceProjects, replaceStationID } from '../../../slices/globalDataSlice';
import { addNewStationController } from '../../../ecosnap/LocalData/controllers/stationController';


const useCreatePageHelpers = () => {

  // CONTEXT VALUES
  const {
    setShowCreatePage,
    setShowAddAssetState,
    selectedApp,
    getOrgFolders,
    populateCreatePage,
    setPopulateCreatePage,
    folders,
    listView,
    setShowMainNav,
    getProjectDocs,
    getProjectAAs,
    setSelectedApp,
    showAddAssetState,
  } = useGlobalState();

  const {
    orgs,
    projects,
    filtered,
    orgCode,
    projectID,
    getResponsiveHeight,
    getResponsiveWidth,
    userEmail,
    isConnected,
    deviceHeight,
    deviceWidth,
    firstName,
    lastName,
    permissions,
    updateStations,
  } = useUniversalState();
      

  const {
    fillPermissionInfo,
  } = useInfoHelpers();
      
  const dispatch = useDispatch();
      
  // STATE VALUES
  const [newName, setNewName] = useState('');
  const [newProjNameError, setNewProjNameError] = useState('');
  const [newFolder, setNewFolder] = useState('');
  const [openDropdown, setOpenDropdown] = useState(false);
  const [newClient, setNewClient] = useState('');
  const [newClientError, setNewClientError] = useState('');
  const [sortState, setSortState] = useState('number');
  const [newNumber, setNewNumber] = useState('');
  const [newProjNumError, setNewProjNumError] = useState('');
  const [selectingAsset, setSelectingAsset] = useState(false);
  const [selectedProjectID, setSelectedProjectID] = useState('');
  const [stations, setStations] = useState([]);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showCreateAsset, setShowCreateAsset] = useState(false);
  const [showAppPage, setShowAppPage] = useState(false);
  const [folderError, setFolderError] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('');
  const [sortedProjects, setSortedProjects] = useState([]);
  const [renderedProjects, setRenderedProjects] = useState([]);
  const [expantionMap, setExpantionMap] = useState({});
  const [chooseFolderDropdown, setChooseFolderDropdown] = useState(false);
  const [searchFocusState, setSearchFocusState] = useState(true);
  const [searching, setSearching] = useState(false);
  const [name, setName] = useState('');
  const [avoidanceOffset, setAvoidanceOffset] = useState(-1000);
  const [ecosnapPhotoNum, setEcosnapPhotoNum] = useState(null);
  const [showDataPage, setShowDataPage] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const buttonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(48),
  };

  const fuseOptions = {
    keys: ['projectName', 'aaName', 'stationName'],
  };

  const fuseProject = new Fuse(projects, fuseOptions);

      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    if (!populateCreatePage) return
    if (projectID.length) {
      handleSelectedProject(projectID);
    } else {
      const project = returnUnsorted();
      handleSelectedProject(project.projectID);
    }
    setShowCreateAsset(true)
  }, [projectID, populateCreatePage]);

  useEffect(() => {
    getOrgFolders(orgCode);
  }, []);

  useEffect(() => {
    handleSort(sortState);
  }, [JSON.stringify(filtered)]);

  useEffect(() => {
    renderProjects(sortedProjects, sortState);
  }, [listView, JSON.stringify(expantionMap), JSON.stringify(sortedProjects)]);
      
      
      
      
  // FUNCTIONS
  const returnUnsorted = () => {
    const project = projects.find((project) => project.projectName === "Unsorted");
    return project
  }

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  const closePage = () => {
    setPopulateCreatePage(false);
    setCreatingFolder(false);
    setShowAddAssetState('');
    setSelectedProjectID('');
    setShowCreateAsset(false);
    setShowCreateProject(false);
    setShowCreatePage(false);
  };

  const getProjectStations = async (projectID) => {
    if (isConnected) {
      const stationInfo = await getStations(projectID);
      setStations(stationInfo.stations);
    } else {
      const data = JSON.parse(await AsyncStorage.getItem('offlineData'));
      const stations = data.assets[projectID].stations;
      setStations(stations);
    }
  };
  const renderProjects = async (sortedProjects, sortState) => {
    let result = [];
    let expantions = {};
    for (const idx in sortedProjects) {
      const sortMap = {
        number: 'projectNumber',
        client: 'projectClient',
        name: 'projectName',
        folder: 'folder',
        favorite: 'favorite',
      };
      const group = sortedProjects[idx];
      const expandable = [];
      const projectHeight = listView ? getResponsiveHeight(121) : getResponsiveHeight(154);
      const projectWidth = listView ? getResponsiveWidth(358) : getResponsiveWidth(171);
      const projectVerticalMargin = listView ? getResponsiveHeight(8) : getResponsiveHeight(10);
      const projectTotalVerticalMargin = projectVerticalMargin * 2;

      group.forEach((project, idx) => {
        expandable.push(
          <TouchableOpacity
            onPress={() => {
              handleSelectedProject(project.projectID);
            }}
            key={project.projectID}
            style={{
              marginVertical: projectVerticalMargin,
              height: projectHeight,
              width: projectWidth,
              marginHorizontal: getResponsiveWidth(5),
            }}
          >
            <View style={{ position: 'relative', zIndex: -1, pointerEvents: 'none' }}>
              <Project
                favorite={project.favorite}
                projObj={project}
                key={idx}
                projectName={project.projectName}
                projectID={project.projectID}
              />
            </View>
          </TouchableOpacity>
        );
      });

      const label =
        sortState === 'favorite' ?
          group[0][sortMap[sortState]] === true ?
            'Favorites'
          : 'Non-Favorites'
        : group[0][sortMap[sortState]];

      result.push(
        <View
          key={`${idx}label`}
          style={{
            marginTop: searching ? 0 : getResponsiveHeight(32),
            marginBottom: getResponsiveHeight(8),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(16),
              color: '#f1f1f1',
              maxWidth: expandable.length > 10 ? getResponsiveWidth(265) : getResponsiveWidth(358),
            }}
          >
            {sortState === 'name' ? label.toUpperCase()[0] : label}
          </Text>
          {expandable.length > 10 ?
            <TouchableOpacity
              onPress={() => {
                setExpantionMap((prev) => ({
                  ...prev,
                  [label]: prev[label] === true ? false : true,
                }));
                dispatch(replaceFiltered(
                  expantionMap[label] ? projects : filtered.filter((project) => project[sortMap[sortState]] === label)
                ));
              }}
            >
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: getResponsiveHeight(14) }}>
                {expantionMap[label] === true ? 'View Less' : 'View All'}
              </Text>
            </TouchableOpacity>
          : null}
        </View>
      );
      const expandedHeight =
        listView ?
          (projectHeight + projectTotalVerticalMargin) * expandable.length
        : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1);
      const collapsedHeight =
        listView ? (projectHeight + projectTotalVerticalMargin) * 10 : (projectHeight + projectTotalVerticalMargin) * 5;
      result.push(
        <View
          key={result.length}
          style={{
            overflow: 'hidden',
            marginBottom: listView ? getResponsiveHeight(48) : getResponsiveHeight(44),
            height: expantionMap[label] === true || expandable.length < 10 ? expandedHeight : collapsedHeight,
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent:
              expandable.length % 2 === 0 ? 'space-evenly'
              : listView ? 'space-evenly'
              : 'flex-start',
          }}
        >
          {expandable}
        </View>
      );
    }
    setRenderedProjects(result);
  };
        

      
      
  // HANDLERS

  const handleToggleDropdown = (status) => {
    setOpenDropdown(status);
    setShowMainNav(!status);
  };

  const handleProjectSearch = (name) => {
    const result = fuseProject.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    dispatch(replaceFiltered(newFiltered));
    setProjectSearch(name);
  };

  const handleSelectedProject = async (projectID) => {
    //dispatch(startBuffering());
    setSelectedProjectID(projectID);
    await getProjectStations(projectID);
    await getProjectDocs(projectID);
    const project = returnUnsorted();
    if (project.projectName !== 'Unsorted') {
      setShowAppPage(true);
    }
    //dispatch(stopBuffering());
  };

  const handleProjectCreation = async () => {
    let hasError = false;
    if (!newName.length || newName[0] === ' ') {
      //setNewProjNameError('Please enter a valid project name.');
      dispatch(replacePopupMsg({ message: 'Please enter a valid project name.', success: false }));
      dispatch(triggerPopupMsgClear());
      hasError = true;
    }
    if (projects.some((project) => project.projectName === newName)) {
      dispatch(replacePopupMsg({ message: 'A project with this name already exists.', success: false }));
      //setNewProjNameError('A project with this name already exists. Please enter another project name.');
      dispatch(triggerPopupMsgClear());
      hasError = true;
    }
    if (!newClient.length || newClient[0] === ' ') {
      //setNewClientError('Please enter a valid client name.');
      dispatch(replacePopupMsg({ message: 'Please enter a valid client name', success: false }));
      dispatch(triggerPopupMsgClear());
      hasError = true;
    }
    if (!newNumber.length || newNumber[0] === ' ') {
      //setNewProjNumError('Please enter a valid project number.');
      dispatch(replacePopupMsg({ message: 'Please enter a valid project number.', success: false }));
      dispatch(triggerPopupMsgClear());
      hasError = true;
    }
    if (projects.some((project) => project.projectNumber === newNumber)) {
      //setNewProjNumError('A project with this number already exists. Please enter another project number.');
      dispatch(replacePopupMsg({ message: 'This project number is taken. Please select another.', success: false }));
      dispatch(triggerPopupMsgClear());
      hasError = true;
    }
    if (hasError) {
      return;
    }

    try {
      if (!isConnected) {
        dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
        dispatch(triggerPopupMsgClear());
        const newProject = {
          date: Date.now(),
          favorite: false,
          projectName: newName,
          folder: selectedFolder,
          projectID: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          orgCode: orgCode,
          projectClient: newClient,
          projectNumber: newNumber,
          creator: `${firstName} ${lastName}`,
          creatorEmail: userEmail,
        };
        const action = {
          action: 'create-project',
          project: newProject,
        };
        const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
        actionArray.push(action);
        const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
        const curProjects = curData.projects;
        curProjects.push(newProject);
        curData.projects = curProjects;
        curData.assets[newProject.projectID] = { stations: [], images: [] };
        curData.permissions[`${newProject.projectID}_view`] = true;
        curData.permissions[`${newProject.projectID}_create`] = true;
        curData.permissions[`${newProject.projectID}_edit`] = true;
        curData.permissions[`${newProject.projectID}_merge`] = true;
        await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
        await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
        dispatch(replacePermissions({
          ...permissions,
          [`${newProject.projectID}_view`]: true,
          [`${newProject.projectID}_create`]: true,
          [`${newProject.projectID}_edit`]: true,
          [`${newProject.projectID}_merge`]: true,
        }))
        dispatch(replaceProjects(curProjects));
        dispatch(replaceFiltered(curProjects));
        closePage();
      } else {
        await handleCreateProject(
          newName,
          setShowCreatePage,
          (p) => dispatch(replaceProjects(p)),
          (f) => dispatch(replaceFiltered(f)),
          (id) => dispatch(replaceProjectID(id)),
          orgCode,
          newClient,
          newNumber,
          selectedFolder,
          `${firstName} ${lastName}`,
          userEmail
        );
        await fillPermissionInfo()
        closePage();
        dispatch(replacePopupMsg({ message: `${newName} has been created.`, success: true }));
        dispatch(triggerPopupMsgClear());
      }
    } catch (err) {
      console.log('An error occurred in one of the async/await calls.');
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolder.length || newFolder[0] === ' ') {
      setFolderError('Please enter a valid folder name.');
      return;
    }
    
    if (folders.some(folderObj => folderObj.folder === newFolder)) {
      //setFolderError('A folder with this name already exists. Please enter another folder name.');
      dispatch(replacePopupMsg({ message: `A folder with name already exists.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return;
    }
    await createFolder(orgCode, newFolder, (msg) => dispatch(replacePopupMsg(msg)), dispatch(triggerPopupMsgClear()));
    await getOrgFolders(orgCode);
    setFolderError('');
    setCreatingFolder(false);
    setNewFolder('');

  };

  const handleCreateAsset = async (app, num) => {
    switch (app) {
      case 'ecoscan':
        try {
          await handleCreateAA(
            name,
            selectedProjectID,
            closePage,
            getProjectAAs,
            setSelectedApp,
            userEmail,
            firstName,
            lastName
          );
          dispatch(replacePopupMsg({ message: `${name} has been created.`, success: true }));
          dispatch(triggerPopupMsgClear());
        } catch (error) {
          dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
          dispatch(triggerPopupMsgClear());
        }

        break;
      case 'ecosnap':
        // try {
          // if (!isConnected) {
          //   dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
          //   dispatch(triggerPopupMsgClear());
          //   const newStation = {
          //     stationName: `Untitled ${num} Photo(s)`,
          //     stationID: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          //     projectName: projects.filter((project) => project.projectID === selectedProjectID)[0].projectName,
          //     name: `${firstName} ${lastName}`,
          //     projectID: selectedProjectID,
          //     numDirections: num,
          //   };
          //   const action = {
          //     action: 'create-station',
          //     uploadProjectID: selectedProjectID,
          //     station: newStation,
          //   };
          //   const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
          //   actionArray.push(action);
          //   const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
          //   curData.assets[selectedProjectID] = {
          //     stations: [...curData.assets[selectedProjectID].stations, newStation],
          //     images: [...curData.assets[selectedProjectID].images],
          //   };
          //   await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
          //   await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
          //   await getProjectStations(selectedProjectID);
          // } else {
            const newStationID = await handleCreateStation(
              `Untitled ${num} Photo(s)`,
              selectedProjectID,
              closePage,
              getProjectStations,
              setSelectedApp,
              projects.filter((project) => project.projectID === selectedProjectID)[0].projectName,
              `${firstName} ${lastName}`,
              num
            );
            await updateStations(selectedProjectID)
            dispatch(replaceProjectID(selectedProjectID))
            dispatch(replaceStationID(newStationID))
            dispatch(replaceAppState(1))
            // dispatch(replacePopupMsg({ message: `${name} has been created.`, success: true }));
            // dispatch(triggerPopupMsgClear());
          // }
        // } catch (error) {
        //   console.log(error);
        //   dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
        //   dispatch(triggerPopupMsgClear());
        // }
        break;
      case 'ecodocs':
        try {
          await handleCreateDoc(name, selectedProjectID, closePage, getProjectDocs, setSelectedApp);
          dispatch(replacePopupMsg({ message: `${name} has been created.`, success: true }));
          dispatch(triggerPopupMsgClear());
        } catch (error) {
          dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
          dispatch(triggerPopupMsgClear());
        }
        break;
    }
    
    closePage();
  };

  const handleCreateOneOffStation = async () => {
    try {
      if (!isConnected) {
        dispatch(replacePopupMsg({ message: 'Changes saved locally', success: true }));
        dispatch(triggerPopupMsgClear());
        const newStation = {
          stationName: `Untitled One-off Photo`,
          stationID: [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          projectName: projects.filter((project) => project.projectID === selectedProjectID)[0].projectName,
          name: `${firstName} ${lastName}`,
          projectID: selectedProjectID,
          numDirections: 1,
          oneOff: true,
        };
        const action = {
          action: 'create-station',
          uploadProjectID: selectedProjectID,
          station: newStation,
        };
        const actionArray = JSON.parse(await AsyncStorage.getItem('offlineAction')) || [];
        actionArray.push(action);
        const curData = JSON.parse(await AsyncStorage.getItem('offlineData'));
        curData.assets[selectedProjectID] = {
          stations: [...curData.assets[selectedProjectID].stations, newStation],
          images: [...curData.assets[selectedProjectID].images],
        };
        await AsyncStorage.setItem('offlineAction', JSON.stringify(actionArray));
        await AsyncStorage.setItem('offlineData', JSON.stringify(curData));
        await getProjectStations(selectedProjectID);
      } else {
        const id = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
        // await fetch(`${Config.ECOSNAP_SERVER}/api/station/create`, {
        //   method: 'POST',
        //   headers: {
        //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify({
        //     stationName: `Untitled One-off Photo`,
        //     projectName: projects.filter((project) => project.projectID === selectedProjectID)[0].projectName,
        //     creator: `${firstName} ${lastName}`,
        //     projectID: selectedProjectID,
        //     stationID: id,
        //     numDirections: 1,
        //     oneOff: true,
        //   }),
        // });
        await addNewStationController({
          stationName: `Untitled One-off Photo`,
          projectName: projects.filter((project) => project.projectID === selectedProjectID)[0].projectName,
          creator: `${firstName} ${lastName}`,
          projectID: selectedProjectID,
          stationID: id,
          numDirections: 1,
          oneOff: true,
        })
        await updateStations(selectedProjectID)
        dispatch(replaceProjectID(selectedProjectID))
        dispatch(replaceStationID(id));
        closePage()
        dispatch(replaceAppState(1))

      }
    } catch (error) {
      console.log(error);
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }

  const handleSort = async (sort) => {
    try {
      const newList = filtered.filter(
        (project) =>
          (project.archived === undefined || !project.archived) &&
          permissions[`${project.projectID}_view`] === true &&
          permissions[`${project.projectID}_create`] === true
      );
      setSortState(sort);
      switch (sort) {
        case 'name':
          await newList.sort((a, b) => {
            if (a.projectName < b.projectName) {
              return -1;
            }
            if (a.projectName > b.projectName) {
              return 1;
            }
            return 0;
          });
          break;
        case 'client':
          await newList.sort((a, b) => {
            if (a.projectClient === undefined) a.projectClient = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (b.projectClient === undefined) b.projectClient = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';

            if (a.projectClient < b.projectClient) {
              if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
              if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
              return -1;
            }
            if (a.projectClient > b.projectClient) {
              if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
              if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
              return 1;
            }
            if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
            if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
            return 0;
          });
          break;
        case 'number':
          await newList.sort((a, b) => {
            if (a.projectNumber === undefined) a.projectNumber = 99999999999;
            if (b.projectNumber === undefined) b.projectNumber = 99999999999;
            if (a.projectNumber < b.projectNumber) {
              if (a.projectNumber === 99999999999) a.projectNumber = 'No Number';
              if (b.projectNumber === 99999999999) b.projectNumber = 'No Number';
              return -1;
            }
            if (a.projectNumber > b.projectNumber) {
              return 1;
            }
            return 0;
          });
          break;
        case 'folder':
          await newList.sort((a, b) => {
            if (a.folder === undefined) a.folder = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (b.folder === undefined) b.folder = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.folder < b.folder) {
              if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
              if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
              return -1;
            }
            if (a.folder > b.folder) {
              if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
              if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
              return 1;
            }
            if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
            if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
            return 0;
          });
          break;
        default:
          return;
      }
      let curValue = [];
      const newSorted = [];
      for (const idx in newList) {
        const sortMap = {
          number: 'projectNumber',
          client: 'projectClient',
          name: 'projectName',
          folder: 'folder',
        };
        const project = newList[idx];
        if (sort === 'name') {
          if (!curValue.length) {
            curValue.push(project);
          } else if (newList[idx - 1] && project[sortMap[sort]][0] === newList[idx - 1][sortMap[sort]][0]) {
            curValue.push(project);
          } else {
            newSorted.push(curValue);
            curValue = [project];
          }
        } else {
          if (!curValue.length) {
            curValue.push(project);
          } else if (newList[idx - 1] && project[sortMap[sort]] === newList[idx - 1][sortMap[sort]]) {
            curValue.push(project);
          } else {
            newSorted.push(curValue);
            curValue = [project];
          }
        }
      }
      if (curValue.length) {
        newSorted.push(curValue);
        curValue = [];
      }
      setSortedProjects(newSorted);
      await renderProjects(newSorted, sort);
    } catch (err) {
      console.error(err);
    }
  };




  const styles = StyleSheet.create({
    closeCreatePageBtn: {
      height: getResponsiveHeight(58),
      aspectRatio: 1,
      backgroundColor: '#3F3F3F',
      borderRadius: 9999,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: getResponsiveWidth(58),
    },
    createPageOption: {
      height: getResponsiveHeight(35),
      backgroundColor: '#3F3F3F',
      borderRadius: getResponsiveHeight(6),
      paddingHorizontal: getResponsiveWidth(20),
      paddingVertical: getResponsiveHeight(8),
      marginLeft: getResponsiveWidth(12),
    },
    caption: {
      color: '#f1f1f1',
      fontFamily: 'Lato',
      fontSize: getResponsiveHeight(16),
      fontWeight: 500,
    },
    inputBox: {
      borderColor: 'rgba(204, 204, 204, 0.6)',
      borderRadius: 9,
      backgroundColor: '#282828',
      paddingBottom: getResponsiveHeight(15),
      paddingTop: getResponsiveHeight(15),
      paddingLeft: getResponsiveWidth(24),
      borderWidth: 1.15,
    },
    slideUp: {
      backgroundColor: '#171717',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      zIndex: 100,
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
    header: {
      color: '#f1f1f1',
      fontSize: getResponsiveHeight(19.5),
      fontFamily: 'Poppins-SemiBold',
    },
    backButton: {
      backgroundColor: '#3f3f3f',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
    },

    closeButton: {
      backgroundColor: '#3f3f3f',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(14),
      height: getResponsiveHeight(52),
    },

    createButton: {
      backgroundColor: '#76b1cc',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    buttonText: {
      color: '#f1f1f1',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(16),
    },
    subtitle: {
      color: '#cccccc',
      fontFamily: 'Poppins-Regular',
      fontSize: getResponsiveHeight(13),
    },
    sortingDropdown: {
      borderRadius: 6,
      backgroundColor: '#0d0d0d',
      borderColor: '#696969',
      paddingHorizontal: getResponsiveHeight(16),
      borderWidth: 1,
    },
    dropdownFont: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Poppins-Regular',
      color: '#f1f1f1',
    },
    dropdownExpanded: {
      backgroundColor: '#0d0d0d',
      paddingHorizontal: getResponsiveWidth(16),
      borderLeftColor: '#696969',
      borderRightColor: '#696969',
      borderWidth: 1,
    },

    dropdownExpandedEnd: {
      backgroundColor: '#0d0d0d',
      paddingHorizontal: getResponsiveWidth(16),
      borderLeftColor: '#696969',
      borderRightColor: '#696969',
      borderBottomColor: '#696969',
      borderWidth: 1,
    },
    disabledButton: {
      backgroundColor: '#3f3f3f',
      borderRadius: 9999,
      paddingVertical: getResponsiveHeight(12),
      flexDirection: 'row',
      justifyContent: 'center',
      color: '#727272',
    },
    errorText: {
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(12),
      color: '#cf6679',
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
  });
      
      
    return {
      newName, setNewName,
      newProjNameError, setNewProjNameError,
      newFolder, setNewFolder,
      openDropdown, setOpenDropdown,
      newClient, setNewClient,
      newClientError, setNewClientError,
      sortState, setSortState,
      newNumber, setNewNumber,
      newProjNumError, setNewProjNumError,
      selectingAsset, setSelectingAsset,
      selectedProjectID, setSelectedProjectID,
      stations, setStations,
      creatingFolder, setCreatingFolder,
      showCreateProject, setShowCreateProject,
      showCreateAsset, setShowCreateAsset,
      showAppPage, setShowAppPage,
      folderError, setFolderError,
      projectSearch, setProjectSearch,
      selectedFolder, setSelectedFolder,
      sortedProjects, setSortedProjects,
      renderedProjects, setRenderedProjects,
      expantionMap, setExpantionMap,
      chooseFolderDropdown, setChooseFolderDropdown,
      searchFocusState, setSearchFocusState,
      searching, setSearching,
      name, setName,
      avoidanceOffset, setAvoidanceOffset,
      ecosnapPhotoNum, setEcosnapPhotoNum,
      showDataPage, setShowDataPage,




      buttonDimentions,
      fuseOptions,
      fuseProject,




      getPixelsFromRow,
      closePage,
      getProjectStations,
      renderProjects,




      handleToggleDropdown,
      handleProjectSearch,
      handleSelectedProject,
      handleProjectCreation,
      handleCreateFolder,
      handleSort,
      handleCreateAsset,
      handleCreateOneOffStation,




      styles
    }
  }
      
  export default useCreatePageHelpers;