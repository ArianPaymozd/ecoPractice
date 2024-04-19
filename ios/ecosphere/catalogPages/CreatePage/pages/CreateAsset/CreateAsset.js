import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';

import AddProjAssets from '../../../../components/AddProjAssets';
import { gridArea } from '../../../../../layoutHelpers';
import { LinearGradient } from 'expo-linear-gradient';

import { useGlobalState } from '../../../../Context';
import { useUniversalState } from '../../../../../Context';

import AppPage from './pages/AppPage';
import ProjectPage from './pages/ProjectPage';

const CreateAsset = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    showAddAssetState,
    folders,
    filteredAAs,
    listView,
    setListView,
  } = useGlobalState();

  const {
    orgs,
    projects,
    orgCode,
    setFiltered,
    getResponsiveHeight,
    getResponsiveWidth,
    isConnected,
    deviceWidth,
  } = useUniversalState();

  const {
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




    styles
  } = useCreatePageHelpers



  return (
    <>
      {selectedProjectID.length === 0 && selectingAsset &&
        <ProjectPage useCreatePageHelpers={useCreatePageHelpers} />
      }
      {showAppPage &&
        <AppPage useCreatePageHelpers={useCreatePageHelpers} />
      }
      {showAddAssetState.length > 0 &&
        <Pressable
          onPress={() => setShowAddAssetState('')}
          style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 101 }}
        />
      }
      {showAddAssetState === 'ecosnap' &&
        <AddProjAssets app='ecosnap' toggleHandler={closePage} projectID={selectedProjectID} />
      }
      {showAddAssetState === 'ecoscan' &&
        <AddProjAssets app='ecoscan' toggleHandler={closePage} projectID={selectedProjectID} />
      }
    </>
  );
};

export default CreateAsset;
