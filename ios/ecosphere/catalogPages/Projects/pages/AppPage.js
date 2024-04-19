import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import Modal from '../../../components/Modal';
import AppPageItem from '../../../components/AppPageItem';
import { useUniversalState } from '../../../../Context';

import EcoMore from '../../../assets/icons/EcoMore.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';

const AppPage = ({useProjectHelpers}) => {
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
    setFiltered,
    deviceWidth,
    deviceHeight,
    projectID,
    setProjectID,
    setBuffering,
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



    
    styles,
  } = useProjectHelpers;

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 500, ...styles.backgroundC }}>
      <View
        style={{
          ...gridArea(844, 9, [87, 1, 108, 8]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setProjectID('');
          }}
          style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-start' }}
        >
          <EcoBack />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setIsModalVisible(!isModalVisible);
            setModalProjectID(projectID);
            setShowMainNav(false);
          }}
          style={{ width: 50, height: 50, justifyContent: 'center', alignItems: 'flex-end' }}
        >
          <EcoMore />
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [140, 1, 173, 8]) }}>
        {projectID.length > 0 && filtered.length > 0 &&
          <Text numberOfLines={1} style={{ ...styles.header2, width: 358 }}>
            {filtered.filter((project) => project.projectID === projectID)[0].projectName}
          </Text>
        }
      </View>
      <View style={{ ...gridArea(844, 9, [213, 1, 331, 8]), flexDirection: 'row', justifyContent: 'space-between' }}>
        <AppPageItem locked={true} app='ecoscan' appName='ecoScan' assetObj={filteredAAs} appColor='#A9C7E1' />
        <AppPageItem
          locked={orgs.filter((org) => org.orgCode === orgCode)[0].assigned.ecoSnap !== true}
          app='ecosnap'
          appName='ecoSnap'
          assetObj={filteredStations}
          appColor='#BFACE4'
        />
      </View>
      <View
        style={{
          ...gridArea(844, 9, [355, 1, 473, 8]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 24,
        }}
      >
        <AppPageItem
          locked={orgs.filter((org) => org.orgCode === orgCode)[0].assigned.ecoDocs !== true}
          app='ecodocs'
          appName='ecoDocs'
          assetObj={filteredAAs}
          appColor='#DCC38C'
        />
      </View>
    </View>
  );
};


export default AppPage;
