import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';

import AAPage from './AAPage';
import StationPage from './StationPage';
import DocPage from './DocPage';
import DocStateSelector from '../popups/DocsStateSelector';
import DocsSorting from '../popups/DocsSorting';
import Picker from '../../../../universalComponents/Picker';

const AssetPage = ({useProjectHelpers}) => {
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
  } = useUniversalState();

  const {
    openDropdown, setOpenDropdown,
    sortState, setSortState,
    aaSortState, setAASortState,
    sortedAAs, setSortedAAs,
    sortedProjects, setSortedProjects,
    renderedProjects, setRenderedProjects,
    projectSearch, setProjectSearch,
    stationSearch, setStationSearch,
    expantionMap, setExpantionMap,
    searchFocusState, setSearchFocusState,
    docsStateDropdown,
    docsSortingDropdown,



    fuseOptions,
    fuseProject,
    fuseStation,
    projectHeight,
    projectWidth,
    projectVerticalMargin,




    renderProjects,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,
    handleToggleDocsStateDropdown,
    handleDocsSortingDropdown,


    
    styles,
  } = useProjectHelpers;


  return (
    <>
      {selectedApp === 'ecoscan' && 
        <AAPage useProjectHelpers={useProjectHelpers} />
      }
      {selectedApp === 'ecosnap' &&
        <StationPage useProjectHelpers={useProjectHelpers} />
      }
      {
        selectedApp === 'ecodocs' &&
          <DocPage useProjectHelpers={useProjectHelpers} />
      }
      {
        docsStateDropdown &&
          <DocStateSelector useProjectHelpers={useProjectHelpers}/>
      }
      {
        docsSortingDropdown &&
          <DocsSorting useProjectHelpers={useProjectHelpers}/>
      }
    </>
  )
};


export default AssetPage;
