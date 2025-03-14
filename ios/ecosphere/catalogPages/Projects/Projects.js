import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../Context';
import { gridArea } from '../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../components/Project';
import SubProject from '../../components/SubProject';
import Modal from './Modal/Modal';
import { useUniversalState } from '../../../Context';

import EcoRow from '../../assets/icons/EcoRow.svg';
import EcoGrid from '../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../../assets/icons/EcoSearchBackArrow.svg';
import EcoMore from '../../assets/icons/EcoMore.svg';
import EcoBack from '../../assets/icons/EcoBack.svg';
import Picker from '../../../universalComponents/Picker';
import EcoClearAll from '../../../assets/EcoClearAll.svg';
import EcoSnapDropDownArrow from '../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import useProjectHelpers from './useProjectHelpers';
import AppPage from './pages/AppPage';
import AssetPage from './pages/AssetPage';
import ProjectPage from './pages/ProjectPage';
import ArchivePage from './pages/ArchivePage/ArchivePage';
import UnsortedPreview from './pages/UnsortedDataPage/UnsortedPreview';
import UnsortedDataPage from './pages/UnsortedDataPage/UnsortedDataPage';
import Drawer from '../../../ecoUI/Drawer';

const Projects = ({useCatalogHelpers}) => {
  const {
    setFilteredAAs,
    filteredAAs,
    filteredStations,
    setFilteredStations,
    projectStations,
    setShowCreatePage,
    selectedApp,
    setSelectedApp,
    searching,
    setSearching,
    isModalVisible,
    setIsModalVisible,
    setModalProjectID,
    setPopulateCreatePage,
    setShowMainNav,
    listView,
    setListView,
    setProjectStations,
  } = useGlobalState();
  const {
    orgs,
    orgCode,
    projects,
    filtered,
    deviceWidth,
    deviceHeight,
    projectID,
    getResponsiveWidth,
    userEmail,
    stationData,
    isTablet, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight,
    getResponsiveHeight,
  } = useUniversalState();

  const helpers = useProjectHelpers();

  const {
    openDropdown,
    sortState,
    aaSortState, setAASortState,
    sortedAAs, setSortedAAs,
    sortedProjects, setSortedProjects,
    renderedProjects, setRenderedProjects,
    projectSearch, setProjectSearch,
    stationSearch, setStationSearch,
    expantionMap, setExpantionMap,
    searchFocusState, setSearchFocusState,
    showArchive,
    showUnsorted,
    openUnsortedData,



    fuseOptions,
    fuseProject,
    fuseStation,
    projectHeight,
    projectWidth,
    projectVerticalMargin,




    renderProjects,
    returnUnsorted,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,



    
    styles,
  } = helpers;



  return (
    <>
      <View style={{ ...styles.page, height: deviceHeight, width: deviceWidth, position: 'relative' }}>
        <ProjectPage useProjectHelpers={helpers} />
        {projectID.length > 0 && selectedApp.length === 0 && projectID !== returnUnsorted().projectID &&
          <AppPage useProjectHelpers={helpers} />
        }
        {projectID.length > 0 && selectedApp.length > 0 &&
          <AssetPage useProjectHelpers={helpers} />
        }
        {showArchive &&
          <ArchivePage useProjectHelpers={helpers} useCatalogHelpers={useCatalogHelpers} />
        }
        {
          showUnsorted &&
          <UnsortedDataPage useProjectHelpers={helpers} useCatalogHelpers={useCatalogHelpers} />
        }
        {
          openUnsortedData &&
          <UnsortedPreview useProjectHelpers={helpers} useCatalogHelpers={useCatalogHelpers} />
        }
      </View>

      {openDropdown &&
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
      }
      {isModalVisible && 
        <Modal useCatalogHelpers={useCatalogHelpers} />
      }
    </>
  );
};


export default Projects;
