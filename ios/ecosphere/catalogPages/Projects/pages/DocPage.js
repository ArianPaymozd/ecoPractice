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
    permissions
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
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 7, backgroundColor: '#1e1e1e' }}>
      {!searching &&
        <View style={{ 
          marginTop: getResponsiveHeight(88),
          paddingHorizontal: getResponsiveWidth(16),
         }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => setSelectedApp('')}>
              <EcoBack />
            </TouchableOpacity>
            <View style={{ alignItems: 'center', flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
                {!listView &&
                  <EcoRow />
                }
                {listView &&
                  <EcoGrid />
                }
              </TouchableOpacity>
              <TouchableOpacity
                style={{ marginLeft: getResponsiveWidth(20) }}
                onPress={() => {
                  setSearching(true), setShowMainNav(false);
                }}
              >
                <EcoSearch />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ marginTop: getResponsiveHeight(30) }}>
            <Text style={{ ...styles.header2 }}>Documents</Text>
          </View>
          <View style={{ marginTop: getResponsiveHeight(8) }}>
            <Text numberOfLines={1} style={{ ...styles.appNameText, width: getResponsiveWidth(358) }}>
              {selectedApp.length >= 4 &&
                selectedApp.slice(0, 3) + selectedApp.charAt(3).toUpperCase() + selectedApp.slice(4)
              }
              {selectedApp.length < 4 && 
                selectedApp
              }
              {' '}-{' '}
              {filtered.find((project) => project.projectID === projectID) &&
                filtered.filter((project) => project.projectID === projectID)[0].projectName
              }
            </Text>
          </View>
          {permissions[`${projectID}_create`] &&
            <View style={{ marginTop: getResponsiveHeight(36) }}>
              <TouchableOpacity
                onPress={() => {
                  setBuffering(true);
                  setPopulateCreatePage(true);
                  setShowAddAssetState(selectedApp);
                  setShowCreatePage(true);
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
          fontSize: getResponsiveHeight(13),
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
        }}
      >

      </View>
      <View style={{ ...gridArea(844, 9, [!searching ? 286 : 170, 1, 844, 8]) }}>
        <ScrollView style={{ height: getResponsiveHeight(626) }}>
          <Pressable>
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between' }}>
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
              setFilteredStations(projectStations);
              setStationSearch('');
              setSearching(false);
              setShowMainNav(true);
            }}
            style={{ ...styles.searchButtonPadding }}
          >
            <EcoSearchBackArrow />
          </Pressable>
          <TextInput
            autoFocus={true}
            onBlur={() => setSearchFocusState(false)}
            onFocus={() => setSearchFocusState(true)}
            placeholder='Search Station'
            placeholderTextColor={styles.searchBarPlaceholderText.color}
            placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
            style={{ ...styles.searchBar, ...styles.searchBarInputText }}
            value={stationSearch}
            onChangeText={handleStationSearch}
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
