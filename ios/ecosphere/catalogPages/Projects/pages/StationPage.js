import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useId, useState } from 'react';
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
import { useDispatch } from 'react-redux';
import { blurSearch, editStationSearch, focusSearch, replaceStationState } from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import { startBuffering } from '../../../../slices/globalValuesSlice';

const StationPage = ({useProjectHelpers}) => {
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
    stationSearch,
    expantionMap, setExpantionMap,
    searchFocusState, setSearchFocusState,
    stationState,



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

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 7, backgroundColor: '#1e1e1e' }}>
      {!searching &&
        <View style={{ 
          marginTop: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(72),
          paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
         }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <SvgButton onPress={() => setSelectedApp('')}>
                <EcoBack />
              </SvgButton>
              {isTablet &&
                <Text 
                numberOfLines={1} 
                style={{
                  fontFamily: 'Poppins-SemiBold',
                  color: '#F1F1F1',
                  fontSize: getResponsiveTabletHeight(20),
                  marginLeft: getResponsiveTabletWidth(24),
                  width: getResponsiveTabletWidth(640),
                }}>
                  {filtered.find((project) => project.projectID === projectID).projectName}
                </Text>
              }
            </View>
            <View style={{ alignItems: 'center', flexDirection: 'row' }}>
              <SvgButton hitSlop={getResponsiveHeight(10)} onPress={() => setListView((prev) => !prev)}>
                {!isTablet &&
                  <>
                    {!listView &&
                      <EcoRow />
                    }
                    {listView &&
                      <EcoGrid />
                    }
                  </>
                }   
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(10)}
                style={{ marginLeft: isTablet ? 0 : getResponsiveWidth(20) }}
                onPress={() => {
                  setSearching(true), setShowMainNav(false);
                }}
              >
                <EcoSearch />
              </SvgButton>
            </View>
          </View>
          {!isTablet &&
            <View style={{ marginTop: getResponsiveHeight(30) }}>
              <Text style={{ ...styles.header2 }}>
                {filtered.find((project) => project.projectID === projectID).projectName}
              </Text>
            </View>
          }
          {permissions[`${projectID}_create`] &&
            <View style={{ 
              marginTop: isTablet ? getResponsiveTabletHeight(48) : getResponsiveHeight(8) 
            }}>
              <TouchableOpacity
                hitSlop={{ top: 10, bottom: 10 }}
                onPress={() => {
                  dispatch(startBuffering());
                  setPopulateCreatePage(true);
                  setShowAddAssetState(selectedApp);
                  setShowCreatePage(true);
                }}
              >
                <Text style={{ 
                  fontFamily: 'Poppins-SemiBold', 
                  color: '#93ddff', 
                  fontSize: isTablet ? getResponsiveTabletHeight(16.5) : getResponsiveHeight(14) 
                }}>
                  New Photo Station +
                </Text>
              </TouchableOpacity>
            </View>
          }
      <Text
        style={{
          fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(13),
          fontFamily: 'Poppins-Regular',
          color: '#EDEDED',
          marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(24),
        }}
      >
        Manage access rights by accessing project details.
      </Text>
      <View
        style={{
          marginTop: isTablet ? getResponsiveTabletHeight(72) : getResponsiveHeight(40),
          alignItems: 'center',
          justifyContent: 'space-evenly',
          flexDirection: 'row',
        }}
      >
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            borderBottomWidth: stationState === "stations" ? 1.75 : 0,
            borderColor: '#F1F1F1',
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(5),
            paddingBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(4),
          }}
          onPress={() => dispatch(replaceStationState("stations"))}
        >
          <Text
            style={{
              fontFamily: stationState === "stations" ? "Poppins-SemiBold" : 'Poppins-Medium',
              color: stationState === "stations" ? "#F1F1F1" : '#CCCCCC',
              fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15),
            }}
          >
            Photo Stations
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            borderBottomWidth: stationState === "single" ? 1.75 : 0,
            borderColor: '#F1F1F1',
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(5),
            paddingBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(4),
          }}
          onPress={() => dispatch(replaceStationState("single"))}
        >
          <Text
            style={{
              fontFamily: stationState === "single" ? "Poppins-SemiBold" : 'Poppins-Medium',
              color: stationState === "single" ? "#F1F1F1" : '#CCCCCC',
              fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15),
            }}
          >
            One-Offs
          </Text>
        </TouchableOpacity>
      </View>
        </View>
      }
      <View style={{ 
        marginTop: isTablet ? getResponsiveTabletHeight(36) : !searching ? getResponsiveHeight(20) : getResponsiveHeight(168), 
        paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
      }}>
        <ScrollView style={{ 
          height: isTablet ? getResponsiveTabletHeight(698) : !searching ? getResponsiveHeight(420) : getResponsiveHeight(deviceHeight - 168),
          width: isTablet ? getResponsiveTabletWidth(720) : getResponsiveWidth(358),
        }}>
          <Pressable>
            <View style={{ 
              flexWrap: 'wrap', 
              flexDirection: 'row', 
              justifyContent: 'flex-start' 
            }}>
              <StationList useProjectHelpers={useProjectHelpers} />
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
              dispatch(editStationSearch(''));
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
            placeholder='Search station'
            placeholderTextColor={styles.searchBarPlaceholderText.color}
            placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
            style={{ ...styles.searchBar, ...styles.searchBarInputText }}
            value={stationSearch}
            onChangeText={handleStationSearch}
            keyboardAppearance="dark"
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
            ...gridArea(844, 9, [128, 7, 155, 8]),
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 7,
          }}
        >
          <SvgButton onPress={() => setListView((prev) => !prev)}>
            {!listView &&
              <EcoRow />
            }
            {listView &&
              <EcoGrid />
            }
          </SvgButton>
        </View>
      }
    </View>
  )
};


export default StationPage;
