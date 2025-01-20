import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';
import OneOffStation from '../components/OneOffStation';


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
    deviceWidth,
    deviceHeight,
    projectID,
    getResponsiveWidth,
    userEmail,
    stationData,
    images,
    isTablet, 
    getResponsiveTabletWidth,
    getResponsiveTabletHeight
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
    stationState, setStationState,



    fuseOptions,
    fuseProject,
    fuseStation,
    projectHeight,
    projectWidth,
    projectVerticalMargin,




    showAsset,
    renderProjects,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,



    
    styles,
  } = useProjectHelpers;


  return filteredStations
    .filter((project) => showAsset(project) && stationState === "stations" ? project.oneOff !== true : project.oneOff === true)
    .map((station, idx) => {
      let displayDate = '';
      const stationImages = images.filter((image) => image.stationID === station.stationID);
      const dates = stationImages.map((image) => image.date);
      let earliest = Infinity;
      for (const date of dates) {
        const curDate = parseInt(date.replace(/-/g, ''));
        if (curDate < earliest) {
          earliest = curDate;
          displayDate = date;
        }
      }
      return (
        <View key={idx} 
          style={{ 
            marginBottom: projectVerticalMargin, 
            height: projectHeight, 
            width: projectWidth, 
            marginLeft: idx % 2 === 0 && isTablet ? 0 : isTablet ? getResponsiveTabletWidth(120) : idx % 2 === 0 && !listView ? 0 : !listView ? getResponsiveWidth(16) : 0,
          }}>
          {stationState === "stations" && <SubProject
            showMore={true}
            key={idx}
            subProjectID={station.stationID}
            idx={idx}
            subProjectName={station.stationName}
            projectName={projects.filter((project) => project.projectID === projectID)[0].projectName}
            info={`(${station.stationLat}), (${station.stationLng})`}
            date={displayDate}
            creator={station.name}
            app='ecosnap'
          />}
          {stationState === "single" && <OneOffStation
            showMore={true}
            key={idx}
            subProjectID={station.stationID}
            idx={idx}
            subProjectName={station.stationName}
            projectName={projects.filter((project) => project.projectID === projectID)[0].projectName}
            info={`(${station.stationLat}), (${station.stationLng})`}
            date={displayDate}
            creator={station.name}
            app='ecosnap'
          />}
        </View>
      );
    });
};


export default StationList;
