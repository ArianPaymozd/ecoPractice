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
import { blurSearch, editDocsSearch, focusSearch, replaceDocState, replaceDocSort } from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID } from '../../../../slices/globalDataSlice';
import SlideUp from '../../../../universalComponents/SlideUp';

const DocsSorting = ({useProjectHelpers}) => {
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
      <SlideUp toggler={handleDocsSortingDropdown} zIndex={15} padding={true}>
        <View style={{
          marginTop: getResponsiveHeight(28),
        }}>
					<Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: getResponsiveHeight(32),
            }}
            onPress={() => {handleFormSort(); dispatch(replaceDocSort("recent")); handleDocsSortingDropdown(false)}}
          >
            <Text style={{
              color: '#F1F1F1',
              fontFamily: docSort === 'recent' ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(15),
            }}>
              Most Recent
            </Text>
            {docSort === 'recent' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
          </Pressable>
					{docState === 'forms' &&
						<Pressable
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								marginBottom: getResponsiveHeight(32),
							}}
							onPress={() => {handleFormSort(); dispatch(replaceDocSort("created")); handleDocsSortingDropdown(false)}}
						>
							<Text style={{
								color: '#F1F1F1',
								fontFamily: docSort === 'created' ? 'Poppins-SemiBold' : 'Poppins-Regular',
								fontSize: getResponsiveHeight(15),
							}}>
								Date Created
							</Text>
							{docSort === 'created' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
						</Pressable>
					}
					{docState === 'surveys' && 
						<Pressable
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								marginBottom: getResponsiveHeight(32),
							}}
							onPress={() => {handleFormSort(); dispatch(replaceDocSort("dueDate")); handleDocsSortingDropdown(false)}}
						>
							<Text style={{
								color: '#F1F1F1',
								fontFamily: docSort === 'dueDate' ? 'Poppins-SemiBold' : 'Poppins-Regular',
								fontSize: getResponsiveHeight(15),
							}}>
								Due Date
							</Text>
							{docSort === 'dueDate' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
						</Pressable>
					}
					<Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: getResponsiveHeight(32),
            }}
            onPress={() => {
              dispatch(replaceDocSort("az")); 
              handleDocsSortingDropdown(false);
              docState === 'forms' ? handleFormSort() : docState === 'surveys' ? handleSurveySort() : handleResponseSort();
            }}
          >
            <Text style={{
              color: '#F1F1F1',
              fontFamily: docSort === 'az' ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(15),
            }}>
							Alphabetical (A-Z)
            </Text>
            {docSort === 'az' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
          </Pressable>
					<Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: getResponsiveHeight(48),
            }}
            onPress={() => {handleFormSort(); dispatch(replaceDocSort("za")); handleDocsSortingDropdown(false)}}
          >
            <Text style={{
              color: '#F1F1F1',
              fontFamily: docSort === 'za' ? 'Poppins-SemiBold' : 'Poppins-Regular',
              fontSize: getResponsiveHeight(15),
            }}>
              Alphabetical (Z-A)
            </Text>
            {docSort === 'za' && <EcoBlueCheck height={getResponsiveHeight(12)} width={getResponsiveWidth(17)}/>}
          </Pressable>
        </View>
      </SlideUp>
    </>
  )
};


export default DocsSorting;
