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
import StationList from '../lists/StationList';
import FormList from '../lists/FormList';
import SurveyList from '../lists/SurveyList';
import ResponseList from '../lists/ResponseList';
import { useDispatch } from 'react-redux';
import { blurSearch, editDocsSearch, focusSearch, replaceDocState } from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID } from '../../../../slices/globalDataSlice';

const DocPage = ({useProjectHelpers}) => {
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



    
    styles,
  } = useProjectHelpers;

  const dispatch = useDispatch();

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 7, backgroundColor: '#1e1e1e' }}>
      {!searching &&
        <View style={{ 
          marginTop: getResponsiveHeight(88),
          paddingHorizontal: getResponsiveWidth(16),
         }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <SvgButton 
              onPress={() => setSelectedApp('')}
              hitSlop={getResponsiveHeight(15)}
            >
              <EcoBack />
            </SvgButton>
            <View style={{ alignItems: 'center', flexDirection: 'row' }}>
              {/* <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
                {!listView &&
                  <EcoRow />
                }
                {listView &&
                  <EcoGrid />
                }
              </TouchableOpacity> */}
              <SvgButton
                hitSlop={getResponsiveHeight(15)}
                style={{ marginLeft: getResponsiveWidth(20) }}
                onPress={() => {
                  setSearching(true), setShowMainNav(false);
                }}
              >
                <EcoSearch />
              </SvgButton>
            </View>
          </View>
          {/* <View style={{ marginTop: getResponsiveHeight(30) }}>
            <Text style={{ ...styles.header2 }}>Documents</Text>
          </View> */}
          <View style={{ marginTop: getResponsiveHeight(24) }}>
            <Text numberOfLines={1} style={{ ...styles.header2, width: getResponsiveWidth(358) }}>
              {/* {selectedApp.length >= 4 &&
                selectedApp.slice(0, 3) + selectedApp.charAt(3).toUpperCase() + selectedApp.slice(4)
              }
              {selectedApp.length < 4 && 
                selectedApp
              }
              {' '}-{' '} */}
              {filtered.find((project) => project.projectID === projectID) &&
                filtered.filter((project) => project.projectID === projectID)[0].projectName
              }
            </Text>
          </View>
          {permissions[`${projectID}_create`] &&
            <View style={{ marginTop: getResponsiveHeight(8) }}>
              <TouchableOpacity
              hitSlop={{ top: 10, bottom: 10 }}
                onPress={() => {
                  dispatch(replaceDocID(''));
                  dispatch(replaceAppState(2));
                }}
              >
                <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: getResponsiveHeight(14) }}>
                  New Document +
                </Text>
              </TouchableOpacity>
            </View>
          }
        </View>
      }
      <Text
        style={{
          fontSize: getResponsiveHeight(12.5),
          fontFamily: 'Poppins-Regular',
          color: '#EDEDED',
          marginTop: getResponsiveHeight(24),
          marginLeft: getResponsiveWidth(16),
        }}
      >
        Manage access rights by accessing project details.
      </Text>
      <View
        style={{
          marginTop: getResponsiveHeight(32),
          alignItems: 'center',
          justifyContent: 'space-evenly',
          flexDirection: 'row',
        }}
      >
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            borderBottomWidth: docState === "forms" ? 1.75 : 0,
            borderColor: '#F1F1F1',
            paddingHorizontal: getResponsiveWidth(8),
            paddingBottom: getResponsiveHeight(4),
          }}
          onPress={() => dispatch(replaceDocState("forms"))}
        >
          <Text
            style={{
              fontFamily: docState === "forms" ? 'Poppins-Bold' : 'Poppins-Regular',
              color: docState === "forms" ? '#F1F1F1' : '#CCCCCC',
              fontSize: getResponsiveHeight(14),
            }}
          >
            Forms
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            borderBottomWidth: docState === "surveys" ? 1.75 : 0,
            borderColor: '#F1F1F1',
            paddingHorizontal: getResponsiveWidth(8),
            paddingBottom: getResponsiveHeight(4),
          }}
          onPress={() => dispatch(replaceDocState("surveys"))}
        >
          <Text
            style={{
              fontFamily: docState === "surveys" ? 'Poppins-Bold' : 'Poppins-Regular',
              color: docState === "surveys" ? '#F1F1F1' : '#CCCCCC',
              fontSize: getResponsiveHeight(14),
            }}
          >
            Surveys
          </Text>
        </TouchableOpacity>
        {permissions[`${projectID}_export`] && 
          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10 }}
            style={{
              borderBottomWidth: docState === "responses" ? 1.75 : 0,
              borderColor: '#F1F1F1',
              paddingHorizontal: getResponsiveWidth(8),
              paddingBottom: getResponsiveHeight(4),
            }}
            onPress={() => dispatch(replaceDocState("responses"))}
          >
            <Text
              style={{
                fontFamily: docState === "responses" ? 'Poppins-Bold' : 'Poppins-Regular',
                color: docState === "responses" ? '#F1F1F1' : '#CCCCCC',
                fontSize: getResponsiveHeight(14),
              }}
            >
              Responses
            </Text>
          </TouchableOpacity>
        }
      </View>
      <View style={{ marginTop: getResponsiveHeight(28), paddingHorizontal: getResponsiveWidth(16) }}>
        <ScrollView style={{ height: getResponsiveHeight(420) }}>
          <Pressable>
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between' }}>
              {
                docState === "forms" && <FormList useProjectHelpers={useProjectHelpers}/>
              }
              {
                docState === "surveys" && <SurveyList useProjectHelpers={useProjectHelpers}/>
              }
              {
                docState === "responses" && <ResponseList useProjectHelpers={useProjectHelpers}/>
              }
            </View>
          </Pressable>
          <View style={{ height: getResponsiveHeight(!searching ? 109 : 0) }} />
        </ScrollView>
      </View>
      {searching &&
        <View
          style={{
            ...gridArea(844, 9, [68, 1, 112, 8]),
            ...styles.searchBarView,
            borderColor: searchFocusState ? '#3886C7' : '#696969',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Pressable
            onPress={() => {
              setFilteredDocs(projectDocs);
              setFilteredSurveys(projectSurveys);
              dispatch(editDocsSearch(''));
              setSearching(false);
              setShowMainNav(true);
            }}
            style={{ ...styles.searchButtonPadding }}
          >
            <EcoSearchBackArrow />
          </Pressable>
          <TextInput
            autoFocus={true}
            onBlur={() => dispatch(blurSearch)}
            onFocus={() => dispatch(focusSearch)}
            placeholder='Search Station'
            placeholderTextColor={styles.searchBarPlaceholderText.color}
            placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
            style={{ ...styles.searchBar, ...styles.searchBarInputText }}
            value={docSearch}
            onChangeText={handleDocSearch}
          />
          <Pressable
            onPress={() => {
              handleStationSearch('');
            }}
            style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
          >
            <EcoClearAll />
          </Pressable>
        </View>
      }
      {searching &&
        <View
          style={{
            ...gridArea(844, 9, [138, 7, 155, 8]),
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 7,
          }}
        >
          <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
            {!listView &&
              <EcoRow />
            }
            {listView &&
              <EcoGrid />
            }
          </TouchableOpacity>
        </View>
      }
    </View>
  )
};


export default DocPage;
