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


const StationList = ({useProjectHelpers}) => {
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


  return filteredStations
    .filter((project) => project.archived === undefined || !project.archived)
    .map((station, idx) => {
      let displayDate = '';
      if (station.stationData) {
        const dates = Object.keys(station.stationData);
        let earliest = Infinity;
        for (const date of dates) {
          const curDate = parseInt(date.replace(/-/g, ''));
          if (curDate < earliest) {
            earliest = curDate;
            displayDate = date;
          }
        }
      }
      return (
        <View key={idx} style={{ marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth }}>
          <SubProject
            showMore={true}
            key={idx}
            subProjectID={station.stationID}
            idx={idx}
            subProjectName={station.stationName}
            projectName={projects.filter((project) => project.projectID === projectID)[0].projectName}
            info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${
              station.coordinates.length ? station.coordinates[1] : ''
            })`}
            date={displayDate}
            creator={station.name}
            app='ecosnap'
          />
        </View>
      );
    });
};


export default StationList;
