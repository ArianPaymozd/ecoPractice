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

import AAList from '../lists/AAList';

const AAPage = ({useProjectHelpers}) => {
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
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: 'gray',
        zIndex: 500,
      }}
    >
      <View style={{ ...gridArea(844, 9, [104, 1, 140, 8]), zIndex: 100 }}></View>
      <View style={{ ...gridArea(844, 9, [286, 1, 740, 8]) }}>
        <ScrollView>
          <Pressable>
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-evenly' }}>
              <AAList useProjectHelpers={useProjectHelpers} />
            </View>
          </Pressable>
        </ScrollView>
      </View>
      <Button title='Back' onPress={() => setSelectedApp('')} />
    </View>
  )
};


export default AAPage;
