import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';
import OneOffStation from '../components/OneOffStation';
import EcoMore from '../../../assets/icons/EcoMore.svg';


const FormList = ({useProjectHelpers}) => {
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
    setShowAddAssetState, 
    projectDocs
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
    getResponsiveHeight,
    userEmail,
    stationData,
    permissions,
    timeConverter,  
    setAppState,
    setDocID,
    docUserState,
    setDocUserState,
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
    showAsset,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,



    
    styles,
  } = useProjectHelpers;


  return projectDocs.filter((project) => showAsset(project)).map((doc, idx) => {
    return (
      <TouchableOpacity
        key={idx}
        onPress={() => {setDocID(doc.formID); setDocUserState("creator"); setAppState(2)}}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(150),
          backgroundColor: "rgba(90, 90, 90,0.62)",
          marginBottom: getResponsiveHeight(12),
          borderRadius: 7,
          padding: getResponsiveHeight(16),
          flexDirection: 'row',
        }}
      >
        <View 
          style={{
            width: getResponsiveWidth(91),
            height: getResponsiveHeight(111),
            backgroundColor: '#F1F1F1',
          }}
        />
        <View
          style={{
            marginLeft: getResponsiveWidth(16),
          }}
        >
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              color: '#f1f1f1',
              fontSize: getResponsiveHeight(15),
            }}
          >
            {doc.formName}
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-Medium',
              color: '#CCCCCC',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(8),
            }}
          >
            Created by {doc.userName}
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              color: '#f1f1f1',
              fontSize: getResponsiveHeight(12),
              marginTop: getResponsiveHeight(50),
            }}
          >
            Last Updated: {timeConverter(doc.lastModified / 1000).date}
          </Text>
        </View>
          {
            permissions[`${projectID}_edit`] && (
              <TouchableOpacity
                onPress={() => {
                  setIsModalVisible(true);
                  setModalProjectID(doc.formID);
                  setShowMainNav(false);
                }}
                style={{ ...styles.projectMoreBtn, width: getResponsiveWidth(30), height: getResponsiveHeight(25), justifyContent: 'center' }}
              >
                <EcoMore />
              </TouchableOpacity>
          )}
      </TouchableOpacity>
    );
  })
};


export default FormList;
