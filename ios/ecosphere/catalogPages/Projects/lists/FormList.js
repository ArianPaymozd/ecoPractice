import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable, Image } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';
import OneOffStation from '../components/OneOffStation';
import EcoMore from '../../../assets/icons/EcoMore.svg';
import { useDispatch } from 'react-redux';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID, replaceDocUserState } from '../../../../slices/globalDataSlice';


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
    projectDocs,
    filteredDocs,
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
    getResponsiveHeight,
    userEmail,
    stationData,
    permissions,
    timeConverter,  
    docUserState,
    isTablet, 
    getResponsiveTabletWidth,
    getResponsiveTabletHeight,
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
    docSort,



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

  const dispatch = useDispatch();


  return filteredDocs.filter((form) => showAsset(form)
  && (
    ((form.shared === 0 || !form.shared) && form.userEmail === userEmail)
    || form.shared > 0
  )).map((doc, idx) => {
    return (
      <TouchableOpacity
        key={idx}
        onPress={() => {dispatch(replaceDocID(doc.formID)); dispatch(replaceDocUserState("creator")); dispatch(replaceAppState(2))}}
        style={{
          width: isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(358),
          height: isTablet ? getResponsiveTabletHeight(152) : getResponsiveHeight(150),
          backgroundColor: "rgba(90, 90, 90,0.62)",
          marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
          borderRadius: 5,
          padding: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16),
          flexDirection: 'row',
        }}
      >
        {!doc.image && <View 
          style={{
            width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(91),
            height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(111),
            backgroundColor: '#afafaf',
          }}
        />}
        {doc.image && <Image
          style={{
            width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(91),
            height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(111),
          }}
          source={{uri: doc.image}}
        />}
        <View
          style={{
            marginLeft: isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
            justifyContent: 'space-between',
          }}
        >
          <View>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: isTablet ? getResponsiveTabletWidth(212) : getResponsiveWidth(221),
            }}>
              <Text
                numberOfLines={2}
                style={{
                  fontFamily: 'Poppins-Medium',
                  color: '#f1f1f1',
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13.5),
                  maxWidth: isTablet ? getResponsiveTabletWidth(186) : getResponsiveWidth(197),
                }}
              >
                {doc.formName}
              </Text>
              
              {
                permissions[`${projectID}_edit`] && (
                  <TouchableOpacity
                    hitSlop={getResponsiveHeight(15)}
                    onPress={() => {
                      setIsModalVisible(true);
                      setModalProjectID(doc.formID);
                      setShowMainNav(false);
                    }}
                    style={{ 
                      ...styles.projectMoreBtn,
                      justifyContent: 'center', 
                    }}
                  >
                    <View>
                      <EcoMore 
                        height={getResponsiveTabletHeight(20)}
                        width={getResponsiveTabletWidth(20)}
                      />
                    </View>
                  </TouchableOpacity>
              )}
            </View>
            <Text
              numberOfLines={1}
              style={{
                fontFamily: 'Poppins-Medium',
                color: '#CCCCCC',
                fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(11),
                marginTop: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
                maxWidth: isTablet ? getResponsiveTabletWidth(207) : getResponsiveWidth(217),
              }}
            >
              Created by {doc.userName}
            </Text>
          </View>
          <Text
            style={{
              fontFamily: 'Poppins-Medium',
              color: '#f1f1f1',
              fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
            }}
          >
            Last Updated: {timeConverter(doc.lastModified).date}
          </Text>
        </View>
          {/* {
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
          )} */}
      </TouchableOpacity>
    );
  })
};


export default FormList;
