import { useEffect, useState } from 'react';
import {
  Button,
  Dimensions,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import EcoSnapDropDownArrow from '../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';

import AddProjAssets from '../components/AddProjAssets';
import Project from '../components/Project';
import Picker from '../../Picker';
import Fuse from 'fuse.js';

import { handleCreateProject } from '../helpers/catalogHelpers';
import { gridArea } from '../../layoutHelpers';
import { createFolder, getAAs, getStations } from '../helpers/fetchHelpers';
import { LinearGradient } from 'expo-linear-gradient';

import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';

import EcoCloseX from '../assets/icons/EcoCloseX.svg';
import EcoNewProject from '../assets/icons/EcoNewProject.svg';
import EcoNewFolder from '../assets/icons/EcoNewFolder.svg';
import EcoNewAsset from '../assets/icons/EcoNewAsset.svg';
import EcoBack from '../assets/icons/EcoBack.svg';
import EcoGrid from '../assets/icons/EcoGrid.svg';
import EcoSearch from '../assets/icons/EcoSearch.svg';
import EcoRow from '../assets/icons/EcoRow.svg';
import AppPageItem from '../components/AppPageItem';
import EcoWarning from '../assets/icons/EcoWarning.svg';
import EcoDropDownArrow from '../assets/icons/EcoDropDownArrow.svg';
import EcoSearchBackArrow from '../assets/icons/EcoSearchBackArrow.svg';
import EcoClearAll from '../../assets/EcoClearAll.svg';

const CreatePage = () => {
  const {
    setProjects,
    setFiltered,
    showCreatePage,
    setShowCreatePage,
    orgCode,
    setShowAddAssetState,
    showAddAssetState,
    selectedApp,
    filtered,
    getOrgFolders,
    projects,
    populateCreatePage,
    setPopulateCreatePage,
    folders,
    filteredAAs,
    filteredStations,
    listView,
    setListView,
    setShowMainNav,
    orgs
  } = useGlobalState();

  const { projectID, setProjectID, setBuffering, setPopupMsgState, setClearPopupState } = useUniversalState();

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
  const [folderError, setFolderError] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [AAs, setAAs] = useState([]);
  const [openFolderDropdown, setOpenFolderDropdown] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [sortedProjects, setSortedProjects] = useState([]);
  const [renderedProjects, setRenderedProjects] = useState([]);
  const [expantionMap, setExpantionMap] = useState({});
  const [chooseFolderDropdown, setChooseFolderDropdown] = useState(false);
  const [searchFocusState, setSearchFocusState] = useState(true);
  const [searching, setSearching] = useState(false);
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
    keys: ['projectName', 'aaName', 'stationName'],
  };

  const fuseProject = new Fuse(projects, fuseOptions);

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
    setFiltered(newFiltered);
    setProjectSearch(name);
  };

  useEffect(() => {
    if (projectID.length && populateCreatePage) {
      handleSelectedProject(projectID);
    }
    if (selectedApp.length && populateCreatePage) {
      setShowAddAssetState(selectedApp);
      console.log("asdadasdadadasdas")
    }
  }, [projectID]);

  useEffect(() => {
    getOrgFolders(orgCode);
  }, []);

  const closePage = () => {
    setPopulateCreatePage(false);
    setCreatingFolder(false);
    setShowAddAssetState('');
    setSelectedProjectID('');
    setShowCreatePage(false);
  };

  const deviceHeight = Dimensions.get('window').height;
  const deviceWidth = Dimensions.get('window').width;

  const getProjectAAs = async (projectID) => {
    const aas = await getAAs(projectID);
    setAAs(aas.length ? aas[0].projObj : []);
  };

  const getProjectStations = async (projectID) => {
    const stations = await getStations(projectID);
    setStations(stations.length ? stations[0].projObj : []);
  };

  const handleSelectedProject = async (projectID) => {
    setBuffering(true);
    setSelectedProjectID(projectID);
    await getProjectAAs(projectID);
    await getProjectStations(projectID);
    setBuffering(false);
    // await getProjectDocs(projectID)
  };

  const handleProjectCreation = async () => {
    let errorFound = false;

    if (!newName.length || newName[0] === ' ') {
      setNewProjNameError('Please enter a valid project name.');
      errorFound = true;
    }
    if (projects.some((project) => project.projectName === newName)) {
      setNewProjNameError('A project with this name already exists. Please enter another project name.');
      errorFound = true;
    }
    if (!newClient.length || newClient[0] === ' ') {
      setNewClientError('Please enter a valid client name.');
      errorFound = true;
    }
    if (!newNumber.length || newNumber[0] === ' ') {
      setNewProjNumError('Please enter a valid project number.');
      errorFound = true;
    }
    if (projects.some((project) => project.projectNumber === newNumber)) {
      setNewProjNumError('A project with this number already exists. Please enter another project number.');
      errorFound = true;
    }

    if (errorFound) {
      return;
    }

    try {
      await handleCreateProject(
        newName,
        setShowCreatePage,
        setProjects,
        setFiltered,
        setProjectID,
        orgCode,
        newClient,
        newNumber,
        selectedFolder
      );
      closePage();
      setPopupMsgState({ message: `${newName} has been created.`, success: true });
      setClearPopupState(true);
    } catch (err) {
      console.log('An error occurred in one of the async/await calls.');
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolder.length || newFolder[0] === ' ') {
      setFolderError('Please enter a valid folder name.');
      return;
    }
    if (folders.includes(newFolder)) {
      setFolderError('A folder with this name already exists. Please enter another folder name.');
      return;
    }
    await createFolder(orgCode, newFolder, setPopupMsgState, setClearPopupState);
    await getOrgFolders(orgCode);
    setFolderError('');
    setCreatingFolder(false);
  };

  const handleSort = async (sort) => {
    try {
      const newList = filtered;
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
      setFiltered(newList);
      await renderProjects(newSorted, sort);
    } catch (err) {
      console.error(err);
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
      const projectHeight = listView ? 121 : 154;
      const projectWidth = listView ? deviceWidth * 0.92 : deviceWidth / 2 - 28;
      const projectVerticalMargin = listView ? 8 : 10;
      const projectTotalVerticalMargin = projectVerticalMargin * 2;

      group.forEach((project, idx) => {
        expandable.push(
          <TouchableOpacity
            onPress={() => {
              handleSelectedProject(project.projectID);
              console.log('SADASDADAD');
            }}
            key={project.projectID}
            style={{
              marginVertical: projectVerticalMargin,
              height: projectHeight,
              width: projectWidth,
              marginHorizontal: 5,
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
            marginTop: searching ? 0 : 32,
            marginBottom: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: 16,
              color: '#f1f1f1',
              maxWidth: expandable.length > 10 ? 265 : 358,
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
                setFiltered(
                  expantionMap[label] ? projects : filtered.filter((project) => project[sortMap[sortState]] === label)
                );
              }}
            >
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: 14 }}>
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
            marginBottom: listView ? 48 : 44,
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

  useEffect(() => {
    handleSort(sortState);
  }, [JSON.stringify(filtered)]);
  useEffect(() => {
    renderProjects(sortedProjects, sortState);
  }, [listView, JSON.stringify(expantionMap), JSON.stringify(sortedProjects)]);

  const getPixelsFromRow = (rows) => {
    const oneRow = deviceHeight / 844;
    return Math.round(oneRow * rows);
  };

  return (
    <>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 101, }}
      >
        <Pressable
        onPress={() => closePage()}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }}></Pressable>
        <View style={{ ...gridArea(844, 9, [530, 0, 844, 9]), flexDirection: 'column', alignItems: 'center' }}>
          <View>
            {!creatingFolder && !showAddAssetState.length && !selectedProjectID.length ?
              <>
                {/* <Button title="New Asset" onPress={() => {setSelectingAsset(true)}} /> */}
                <TouchableOpacity onPress={() => setSelectingAsset(true)}>
                  <View style={{ height: 37, flexDirection: 'row', marginBottom: 19 }}>
                    <View style={{ width: 52, alignItems: 'center' }}>
                      <View style={{ width: 37, height: '100%', ...styles.closeCreatePageBtn }}>
                        <EcoNewAsset height={20} />
                      </View>
                    </View>
                    <View style={styles.createPageOption}>
                      <Text style={{ ...styles.caption }}>New Asset</Text>
                    </View>
                  </View>
                </TouchableOpacity>
                {/* <Button title="New Folder" onPress={() => setCreatingFolder(true)} /> */}
                <TouchableOpacity onPress={() => setCreatingFolder(true)}>
                  <View style={{ height: 37, flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <View style={{ width: 52, alignItems: 'center' }}>
                      <View style={{ width: 37, height: '100%', ...styles.closeCreatePageBtn }}>
                        <EcoNewFolder />
                      </View>
                    </View>
                    <View style={styles.createPageOption}>
                      <Text style={{ ...styles.caption }}>New Folder</Text>
                    </View>
                  </View>
                </TouchableOpacity>
                {/* <Button title="New Project" onPress={() => setShowAddAssetState("ecosphere")} /> */}
                <TouchableOpacity onPress={() => setShowAddAssetState('ecosphere')}>
                  <View style={{ height: 52, flexDirection: 'row', alignItems: 'center', marginBottom: 19 }}>
                    <View style={{}}>
                      <View style={{ width: 52, height: '100%', ...styles.closeCreatePageBtn }}>
                        <EcoNewProject />
                      </View>
                    </View>
                    <View style={styles.createPageOption}>
                      <Text style={{ ...styles.caption }}>New Project</Text>
                    </View>
                  </View>
                </TouchableOpacity>
                {/* <Button title="Close" onPress={() => setShowCreatePage(false)} /> */}
                <TouchableOpacity onPress={() => closePage()}>
                  {/* <Text style={{color: "white", fontSize: 20, height: 54}}>x</Text> */}
                  <View style={{ height: 58, flexDirection: 'row', justifyContent: 'center' }}>
                    <View style={{ width: 58, height: '100%', ...styles.closeCreatePageBtn }}>
                      <EcoCloseX />
                    </View>
                  </View>
                </TouchableOpacity>
              </>
            : null}
          </View>
        </View>
        {(showAddAssetState === '') & creatingFolder ?
          <View style={{ ...gridArea(844, 9, [521, 0, 844, 9]), ...styles.slideUp }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 28 }}>
                <TouchableOpacity
                  onPress={() => {
                    closePage();
                  }}
                >
                  <EcoCloseX />
                </TouchableOpacity>
                <View style={{ marginLeft: 20 }}>
                  <Text style={{ ...styles.header }}>New Folder</Text>
                </View>
              </View>
              <View style={{ marginTop: 36 }}>
                <Text style={{ ...styles.inputText }}>Folder Name *</Text>
                <View style={{ marginTop: 12 }}>
                  <TextInput
                    placeholder='Folder Name'
                    style={{
                      ...styles.inputBox,
                      ...styles.inputText,
                      borderColor: folderError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.6)',
                    }}
                    value={newFolder}
                    onChangeText={setNewFolder}
                    placeholderTextColor={styles.placeholderInputText.color}
                    placeholderStyle={styles.placeholderInputText.fontFamily}
                  />
                </View>
                <View style={{ flexDirection: 'row', marginTop: 8, height: 16, flexWrap: 'wrap' }}>
                  {folderError.length ?
                    <>
                      <EcoWarning />
                      <Text style={{ ...styles.errorText, marginLeft: 8, width: '93%' }}>{folderError}</Text>
                    </>
                  : null}
                </View>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 44 }}>
                <TouchableOpacity
                  style={{ ...styles.backButton, width: deviceWidth / 2 - 24 }}
                  onPress={() => {
                    setCreatingFolder(false);
                    setFolderError('');
                  }}
                >
                  <Text style={{ ...styles.buttonText }}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ ...styles.createButton, width: deviceWidth / 2 - 24 }}
                  onPress={() => handleCreateFolder()}
                >
                  <Text style={{ ...styles.buttonText }}>Create Folder</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        : null}

        {showAddAssetState === 'ecosphere' ?
          <View style={{ ...gridArea(844, 9, [125, 0, 844, 9]), ...styles.slideUp }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 28 }}>
                <TouchableOpacity
                  onPress={() => {
                    closePage();
                  }}
                >
                  <EcoCloseX />
                </TouchableOpacity>
                <View style={{ marginLeft: 20 }}>
                  <Text style={{ ...styles.header }}>New Project</Text>
                </View>
              </View>
              <View style={{ marginTop: 36 }}>
                <Text style={{ ...styles.inputText }}>Project Name *</Text>
                <View style={{ marginTop: 12 }}>
                  <TextInput
                    placeholder='Project Name'
                    style={{
                      ...styles.inputBox,
                      ...styles.inputText,
                      borderColor: newProjNameError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.6)',
                    }}
                    value={newName}
                    onChangeText={setNewName}
                    placeholderTextColor={styles.placeholderInputText.color}
                    placeholderStyle={styles.placeholderInputText.fontFamily}
                  />
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16, flexWrap: 'wrap' }}>
                {newProjNameError.length ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8, width: '93%' }}>{newProjNameError}</Text>
                  </>
                : null}
              </View>
              <View style={{ marginTop: 24 }}>
                <Text style={{ ...styles.inputText }}>Client Name *</Text>
                <View style={{ marginTop: 12 }}>
                  <TextInput
                    placeholder='Client Name'
                    style={{
                      ...styles.inputBox,
                      ...styles.inputText,
                      borderColor: newClientError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.6)',
                    }}
                    value={newClient}
                    onChangeText={setNewClient}
                    placeholderTextColor={styles.placeholderInputText.color}
                    placeholderStyle={styles.placeholderInputText.fontFamily}
                  />
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16, flexWrap: 'wrap' }}>
                {newClientError.length ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8, width: '93%' }}>{newClientError}</Text>
                  </>
                : null}
              </View>
              <View style={{ marginTop: 24 }}>
                <Text style={{ ...styles.inputText }}>Project Number *</Text>
                <View style={{ marginTop: 12 }}>
                  <TextInput
                    placeholder='Project Number'
                    keyboardType='number-pad'
                    style={{
                      ...styles.inputBox,
                      ...styles.inputText,
                      borderColor: newProjNumError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.6)',
                    }}
                    value={newNumber}
                    onChangeText={setNewNumber}
                    placeholderTextColor={styles.placeholderInputText.color}
                    placeholderStyle={styles.placeholderInputText.fontFamily}
                  />
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 8, height: 16, flexWrap: 'wrap' }}>
                {newProjNumError.length ?
                  <>
                    <EcoWarning />
                    <Text style={{ ...styles.errorText, marginLeft: 8, width: '93%' }}>{newProjNumError}</Text>
                  </>
                : null}
              </View>
              <View style={{ marginTop: 24 }}>
                <Text style={{ ...styles.inputText }}>Folder Location (Optional)</Text>
                <View style={{ marginTop: 12 }}>
                  <TouchableOpacity
                    style={{
                      ...styles.inputBox,
                      ...styles.inputText,
                      height: 54,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                    onPress={() => setChooseFolderDropdown(true)}
                  >
                    <Text style={{ ...styles.inputText }}>
                      {selectedFolder.length ? selectedFolder : 'Choose folder'}
                    </Text>
                    <EcoDropDownArrow style={{ marginRight: 16 }} />
                  </TouchableOpacity>
                  {/* <DropDownPicker
                  style={{ ...styles.inputBox, ...styles.inputText }}
                  placeholder='Select a folder'
                  textStyle={{ ...styles.dropdownFont }}
                  open={openFolderDropdown}
                  value={selectedFolder}
                  items={folders.map((folder) => {
                    return { label: folder, value: folder, containerStyle: { ...styles.dropdownExpanded } };
                  })}
                  setOpen={setOpenFolderDropdown}
                  // setValue={setSortState}
                  onSelectItem={(item) => setSelectedFolder(item.value)}
                  theme='DARK'
                /> */}
                </View>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 52 }}>
                <TouchableOpacity
                  style={{ ...styles.backButton, width: deviceWidth / 2 - 24 }}
                  onPress={() => {
                    setShowAddAssetState('');
                    setSelectedFolder('');
                  }}
                >
                  <Text style={{ ...styles.buttonText }}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ ...styles.createButton, width: deviceWidth / 2 - 24 }}
                  onPress={() => handleProjectCreation()}
                >
                  <Text style={{ ...styles.buttonText }}>Create Project</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        : null}

        {chooseFolderDropdown ?
          <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), ...styles.slideUp }}>
            <Picker
              selected={selectedFolder}
              set={setSelectedFolder}
              items={folders.map((folder) => {
                return { label: folder, value: folder };
              })}
              toggler={setChooseFolderDropdown}
              name='Change Photo Station'
            />
          </View>
        : null}

        {selectedProjectID && selectingAsset && !showAddAssetState.length ?
          <View style={{ ...gridArea(844, 9, [64, 0, 844, 9]), ...styles.slideUp, zIndex: 2 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 32, marginLeft: '4%' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedProjectID('');
                  }}
                >
                  <EcoBack />
                </TouchableOpacity>
                <Text style={{ ...styles.header, marginLeft: 20 }}>Select an app</Text>
              </View>
            </View>

            <Text style={{ ...styles.subtitle, marginTop: 8, marginLeft: 33 + deviceWidth * 0.04 }}>
              Select an app to add an asset to.
            </Text>
            <View
              style={{ ...gridArea(844, 9, [130, 1, 240, 8]), flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <AppPageItem
                showArrow={false}
                showPlus={false}
                app='ecoscan'
                appName='ecoScan'
                assetObj={filteredAAs}
                appColor='#A9C7E1'
                locked={true}
              />
              <AppPageItem
                showArrow={false}
                showPlus={false}
                locked={orgs.filter((org) => org.orgCode === orgCode)[0].assigned.ecoSnap !== true}
                app='ecosnap'
                appName='ecoSnap'
                assetObj={stations}
                appColor='#BFACE4'
              />
            </View>
            <View
              style={{
                ...gridArea(844, 9, [250, 1, 473, 8]),
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 24,
              }}
            >
              <AppPageItem
                showArrow={false}
                showPlus={false}
                app='ecodocs'
                appName='ecoDocs'
                assetObj={filteredAAs}
                appColor='#DCC38C'
                locked={true}
              />
            </View>

            <LinearGradient
              start={[0, 0]}
              end={[0, 1]}
              colors={['transparent', '#222222']}
              style={{ ...gridArea(844, 9, [732, 0, 844, 9]) }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  ...gridArea(844, 9, [0, 1, 844, 8]),
                  paddingTop: 24,
                  paddingBottom: 36,
                }}
              >
                <TouchableOpacity
                  style={{
                    ...styles.closeButton,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: deviceWidth - 32,
                  }}
                  onPress={() => {
                    closePage();
                  }}
                >
                  <Text style={{ ...styles.buttonText }}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        : null}
        {selectedProjectID.length && showAddAssetState.length ?
          <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
            {showAddAssetState === 'ecosnap' ?
              <AddProjAssets app='ecosnap' toggleHandler={closePage} projectID={selectedProjectID} />
            : null}

            {showAddAssetState === 'ecoscan' ?
              <AddProjAssets app='ecoscan' toggleHandler={closePage} projectID={selectedProjectID} />
            : null}
          </View>
        : null}
      </KeyboardAvoidingView>
      {!selectedProjectID.length && selectingAsset ?
        <View
          style={[
            searching ?
              { ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e', zIndex: 200 }
            : { ...gridArea(844, 9, [64, 0, 844, 9]), ...styles.slideUp, zIndex: 200 },
          ]}
        >
          <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
            {!searching ?
              <>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 32 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectingAsset(false);
                      }}
                    >
                      <EcoBack />
                    </TouchableOpacity>

                    <Text style={{ ...styles.header, marginLeft: 20 }}>New Asset</Text>
                  </View>

                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {true ?
                      <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
                        {!listView ?
                          <EcoRow />
                        : <EcoGrid />}
                      </TouchableOpacity>
                    : null}

                    <TouchableOpacity
                      style={{ marginLeft: 20 }}
                      onPress={() => {
                        setFiltered([]);
                        setProjectSearch('');
                        setSearching(true);
                      }}
                    >
                      <EcoSearch />
                    </TouchableOpacity>
                  </View>
                </View>

                <Text style={{ ...styles.subtitle, marginTop: 8, marginLeft: 33 }}>
                  Select a project to add an asset to.
                </Text>

                <View style={{ ...gridArea(844, 9, [130, 0, 176, 9]), zIndex: 100 }}>
                  <TouchableOpacity
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      borderRadius: 6,
                      borderWidth: 1,
                      borderColor: '#696969',
                      backgroundColor: 'black',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: '#0d0d0d',
                    }}
                    onPress={() => handleToggleDropdown(true)}
                  >
                    <Text style={{ color: '#f1f1f1', fontSize: 13, fontFamily: 'Poppins-Regular' }}>
                      {
                        [
                          { label: 'Project Name', value: 'name' },
                          { label: 'Project Client', value: 'client' },
                          { label: 'Project Number (Numeric Order)', value: 'number' },
                          { label: 'Folder', value: 'folder' },
                          { label: 'Favorite', value: 'favorite' },
                        ].filter((item) => item.value === sortState)[0].label
                      }
                    </Text>
                    <View style={{ marginLeft: 22 }}>
                      <EcoSnapDropDownArrow />
                    </View>
                  </TouchableOpacity>
                </View>
              </>
            : null}

            <ScrollView style={{ height: 10, marginTop: searching ? getPixelsFromRow(165) : 80 }}>
              <Pressable>
                {renderedProjects}
                <View style={{ height: getPixelsFromRow(112) }}></View>
              </Pressable>
            </ScrollView>
          </View>
          {searching ?
            <View
              style={{
                ...gridArea(844, 9, [68, 1, 112, 8]),
                ...styles.searchBarView,
                borderColor: searchFocusState ? '#3886C7' : '#696969',
                flexDirection: 'row',
                alignItems: 'center',
                zIndex: 10,
              }}
            >
              <Pressable
                onPress={() => {
                  setFiltered(projects);
                  setProjectSearch('');
                  setSearching(false);
                }}
                style={{ ...styles.searchButtonPadding }}
              >
                <EcoSearchBackArrow />
              </Pressable>
              <TextInput
                autoFocus={true}
                onBlur={() => setSearchFocusState(false)}
                onFocus={() => setSearchFocusState(true)}
                placeholder='Search Project'
                placeholderTextColor={styles.searchBarPlaceholderText.color}
                placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
                style={{ ...styles.searchBar, ...styles.searchBarInputText }}
                value={projectSearch}
                onChangeText={handleProjectSearch}
              />
              <Pressable
                onPress={() => {
                  handleProjectSearch('');
                }}
                style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
              >
                <EcoClearAll />
              </Pressable>
            </View>
          : null}
          {searching ?
            <View
              style={{
                ...gridArea(844, 9, [138, 7, 155, 8]),
                flexDirection: 'row',
                justifyContent: 'flex-end',
                zIndex: 10,
              }}
            >
              <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
                {!listView ?
                  <EcoRow />
                : <EcoGrid />}
              </TouchableOpacity>
            </View>
          : null}
          <LinearGradient
            start={[0, 0]}
            end={[0, 1]}
            colors={['transparent', '#222222']}
            style={{ ...gridArea(844, 9, [732, 0, 844, 9]) }}
          >
            <View
              style={{
                flexDirection: 'row',
                ...gridArea(844, 9, [0, 1, 844, 8]),
                paddingTop: 24,
                paddingBottom: 36,
              }}
            >
              <TouchableOpacity
                style={{
                  ...styles.closeButton,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: deviceWidth - 32,
                }}
                onPress={() => {
                  closePage();
                }}
              >
                <Text style={{ ...styles.buttonText }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      : null}

      {openDropdown ?
        <Picker
          toggler={handleToggleDropdown}
          set={handleSort}
          selected={sortState}
          name='Sorting - Projects'
          items={[
            { label: 'Project Name', value: 'name' },
            { label: 'Project Client', value: 'client' },
            { label: 'Project Number (Numeric Order)', value: 'number' },
            { label: 'Folder', value: 'folder' },
            { label: 'Favorite', value: 'favorite' },
          ]}
        />
      : null}
    </>
  );
};

const styles = StyleSheet.create({
  closeCreatePageBtn: {
    height: '100%',
    aspectRatio: 1,
    backgroundColor: '#3F3F3F',
    borderRadius: 9999,
    borderWidth: '1px',
    justifyContent: 'center',
    alignItems: 'center',
    width: 58,
  },
  createPageOption: {
    height: 35,
    backgroundColor: '#3F3F3F',
    borderRadius: 6,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginLeft: 12,
  },
  caption: {
    color: '#f1f1f1',
    fontFamily: 'Lato',
    fontSize: 16,
    fontWeight: 500,
  },
  inputBox: {
    borderColor: 'rgba(204, 204, 204, 0.6)',
    borderRadius: 9,
    backgroundColor: '#2a2a2a',
    paddingBottom: 15,
    paddingTop: 15,
    paddingLeft: 24,
    borderWidth: 1,
  },
  slideUp: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    zIndex: 100,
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
  header: {
    color: '#f1f1f1',
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
  },
  backButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 9999,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  closeButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 9999,
    paddingVertical: 14,
    height: 52,
  },

  createButton: {
    backgroundColor: '#76b1cc',
    borderRadius: 9999,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  subtitle: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
  },
  sortingDropdown: {
    borderRadius: 6,
    backgroundColor: '#0d0d0d',
    borderColor: '#696969',
    paddingHorizontal: 16,
    borderWidth: 1,
  },
  dropdownFont: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#f1f1f1',
  },
  dropdownExpanded: {
    backgroundColor: '#0d0d0d',
    paddingHorizontal: 16,
    borderLeftColor: '#696969',
    borderRightColor: '#696969',
    borderWidth: 1,
  },

  dropdownExpandedEnd: {
    backgroundColor: '#0d0d0d',
    paddingHorizontal: 16,
    borderLeftColor: '#696969',
    borderRightColor: '#696969',
    borderBottomColor: '#696969',
    borderWidth: 1,
  },
  disabledButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 9999,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    color: '#727272',
  },
  darkGradient: {},
  errorText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    color: '#cf6679',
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
});

export default CreatePage;
