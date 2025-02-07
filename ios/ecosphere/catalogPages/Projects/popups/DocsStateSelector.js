import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';

import EcoRow from '../../../assets/icons/EcoRow.svg';
import EcoGrid from '../../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../../../assets/icons/EcoSearchBackArrow.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoClearAll from '../../../../assets/EcoClearAll.svg';
import EcoArrowV2 from '../../../assets/icons/EcoArrowV2.svg';
import EcoBlueCheck from '../../../../assets/EcoBlueCheck.svg';
import StationList from '../lists/StationList';
import FormList from '../lists/FormList';
import SurveyList from '../lists/SurveyList';
import ResponseList from '../lists/ResponseList';
import { useDispatch } from 'react-redux';
import { blurSearch, editDocsSearch, focusSearch, replaceDocState } from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID } from '../../../../slices/globalDataSlice';
import SlideUp from '../../../../universalComponents/SlideUp';

const DocStateSelector = ({useProjectHelpers}) => {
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
    projectSurveys,
    setFilteredSurveys,
    setFilteredDocs,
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
    isTablet,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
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
    searchFocusState,
    docState,
    docSearch,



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
    handleDocSearch,
    handleToggleDocsStateDropdown,
    handleDocsSortingDropdown,
    handleFormSort,
    handleSurveySort,
    handleResponseSort,



    
    styles,
  } = useProjectHelpers;

  const dispatch = useDispatch();

  return (
    <>
      <SlideUp toggler={handleToggleDocsStateDropdown} zIndex={15} padding={true}>
        <View style={{
          marginTop: getResponsiveHeight(28),
        }}>
          <Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: getResponsiveHeight(28),
            }}
            onPress={() => {handleFormSort(); dispatch(replaceDocState("forms")); handleToggleDocsStateDropdown(false)}}
          >
            <Text style={{
              color: '#F1F1F1',
              fontFamily: docState === 'forms' ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(15),
            }}>
              Forms
            </Text>
            {docState === 'forms' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
          </Pressable>
          <Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: getResponsiveHeight(28),
            }}
            onPress={() => {handleSurveySort(); dispatch(replaceDocState("surveys")); handleToggleDocsStateDropdown(false)}}
          >
            <Text style={{
              color: '#F1F1F1',
              fontFamily: docState === 'surveys' ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(15),
            }}>
              Surveys
            </Text>
            {docState === 'surveys' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
          </Pressable>
          {permissions[`${projectID}_export`] &&
            <Pressable
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: getResponsiveHeight(48),
              }}
              onPress={() => {handleResponseSort(); dispatch(replaceDocState("responses")); handleToggleDocsStateDropdown(false)}}
            >
              <Text style={{
                color: '#F1F1F1',
                fontFamily: docState === 'responses' ? 'Poppins-SemiBold' : 'Poppins-Regular',
                fontSize: getResponsiveHeight(15),
              }}>
                Responses
              </Text>
              {docState === 'responses' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
            </Pressable>
          }
        </View>
      </SlideUp>
    </>
  )
};


export default DocStateSelector;
