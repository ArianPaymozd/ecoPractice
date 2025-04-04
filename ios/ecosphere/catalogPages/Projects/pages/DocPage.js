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
import StationList from '../lists/StationList';
import FormList from '../lists/FormList';
import SurveyList from '../lists/SurveyList';
import ResponseList from '../lists/ResponseList';
import { useDispatch } from 'react-redux';
import { blurSearch, editDocsSearch, focusSearch, replaceDocState } from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID } from '../../../../slices/globalDataSlice';
import Picker from '../../../../universalComponents/Picker';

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
    sortedForms,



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
    <View style={{ 
      position: 'absolute',
      top: 0,
      left: 0,
      width: deviceWidth,
      height: deviceHeight,
      zIndex: 7, 
      backgroundColor: '#1e1e1e'
    }}>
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
              <SvgButton 
                onPress={() => setSelectedApp('')}
                hitSlop={getResponsiveHeight(15)}
              >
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
                    {filtered.find((project) => project.projectID === projectID) &&
                      filtered.filter((project) => project.projectID === projectID)[0].projectName
                    }
                  </Text>
                }
              </View>
            <View style={{ alignItems: 'center', flexDirection: 'row' }}>
              <SvgButton
                hitSlop={getResponsiveHeight(15)}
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
            <View style={{ marginTop: getResponsiveHeight(16) }}>
              <Text numberOfLines={1} style={{ ...styles.header2, width: getResponsiveWidth(358) }}>
                {filtered.find((project) => project.projectID === projectID) &&
                  filtered.filter((project) => project.projectID === projectID)[0].projectName
                }
              </Text>
            </View>
          }
          {permissions[`${projectID}_create`] &&
            <View style={{ marginTop: isTablet ? getResponsiveTabletHeight(48) : getResponsiveHeight(8)  }}>
              <TouchableOpacity
              hitSlop={{ top: 10, bottom: 10 }}
                onPress={() => {
                  dispatch(replaceDocID(''));
                  dispatch(replaceAppState(2));
                }}
              >
                <Text style={{ 
                  fontFamily: 'Poppins-SemiBold', 
                  color: '#93ddff', 
                  fontSize: isTablet ? getResponsiveTabletHeight(16.5) : getResponsiveHeight(14)
                }}>
                  New Form +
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
          //justifyContent: 'space-between',
          justifyContent: 'space-evenly',
          flexDirection: 'row',
        }}
      >
        {/* <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress = {() => handleToggleDocsStateDropdown(true)}
        >
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
              fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(17),
              marginRight: isTablet ? getResponsiveTabletWidth(8) : getResponsiveWidth(10),
            }}
          >
            {docState.charAt(0).toUpperCase() + docState.slice(1)}
          </Text>
          <EcoBack 
            width={isTablet ? getResponsiveTabletWidth(8) : getResponsiveWidth(8)}
            height={isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(14)}
            transform={[{ rotate: '270deg' }]}
            strokeWidth={2} 
          />
        </TouchableOpacity>
        <TouchableOpacity           
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress = {() => handleDocsSortingDropdown(true)}
        >
          <Text style={{
            fontFamily: 'Poppins-Medium',
            color: '#cccccc',
            fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(14),
            marginRight: isTablet ? getResponsiveTabletWidth(8) : getResponsiveWidth(8),
          }}>
            {docSort === 'recent' ? 'Most Recent' : 
            docSort === 'created' ? 'Date Created' : 
            docSort === 'az' ? 'Alphabetical (A-Z)' :
            docSort === 'dueDate' ? 'Due Date' :
            'Alphabetical (Z-A)'}
          </Text>
          <EcoArrowV2 />
        </TouchableOpacity>    */}
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10 }}
          style={{
            borderBottomWidth: docState === "forms" ? 1.75 : 0,
            borderColor: '#F1F1F1',
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(5),
            paddingBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(4),
          }}
          onPress={() => dispatch(replaceDocState("forms"))}
        >
          <Text
            style={{
              fontFamily: docState === "forms" ? 'Poppins-SemiBold' : 'Poppins-Regular',
              color: docState === "forms" ? '#F1F1F1' : '#CCCCCC',
              fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15),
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
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(5),
            paddingBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(4),
          }}
          onPress={() => dispatch(replaceDocState("surveys"))}
        >
          <Text
            style={{
              fontFamily: docState === "surveys" ? 'Poppins-SemiBold' : 'Poppins-Regular',
              color: docState === "surveys" ? '#F1F1F1' : '#CCCCCC',
              fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15),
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
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(5),
              paddingBottom: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(4),
            }}
            onPress={() => dispatch(replaceDocState("responses"))}
          >
            <Text
              style={{
                fontFamily: docState === "responses" ? 'Poppins-SemiBold' : 'Poppins-Regular',
                color: docState === "responses" ? '#F1F1F1' : '#CCCCCC',
                fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15),
              }}
            >
              Responses
            </Text>
          </TouchableOpacity>
        }
      </View>
      {/* <View 
        style={{
          borderBottomColor: 'rgba(204,204,204,0.55)',
          borderBottomWidth: 0.5,
          marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
        }}
      />      */}
      </View>
    }
      <View style={{ 
        marginTop: isTablet ? getResponsiveTabletHeight(36) : !searching ? getResponsiveHeight(20) : getResponsiveHeight(168),  
        paddingHorizontal: isTablet ? getResponsiveTabletHeight(24) : getResponsiveWidth(16),
      }}>
        <ScrollView style={{ 
          height: isTablet ? getResponsiveTabletHeight(698) : !searching ? getResponsiveHeight(500) : getResponsiveHeight(deviceHeight),
          width: isTablet ? getResponsiveTabletWidth(720) : getResponsiveWidth(358),
        }}>
          <Pressable>
            <View style={{ 
              flexWrap: 'wrap', 
              flexDirection: 'row', 
              justifyContent: 'space-between' 
            }}>
              {
                docState === "forms" && <FormList useProjectHelpers={useProjectHelpers} />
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
        <View style={{
          position: 'absolute',
          top: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(68),
          left: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
          width: isTablet ? getResponsiveTabletWidth(720) : getResponsiveWidth(358),
        }}>
          <View
            style={{
              //...gridArea(844, 9, [68, 1, 112, 8]),
              ...styles.searchBarView,
              borderColor: searchFocusState ? '#3886C7' : '#696969',
              flexDirection: 'row',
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
              placeholder='Search form'
              placeholderTextColor={styles.searchBarPlaceholderText.color}
              placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
              style={{ ...styles.searchBar, ...styles.searchBarInputText }}
              value={docSearch}
              onChangeText={handleDocSearch}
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
        </View>
      }
      {searching &&
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 7,
            position: 'absolute',
            top: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(132),
            right: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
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
