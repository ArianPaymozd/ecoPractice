import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';
import * as Device from 'expo-device';
// import ProjectCard from '../../../../ecoUI/Project';



import EcoRow from '../../../assets/icons/EcoRow.svg';
import EcoArchive from '../../../assets/icons/EcoArchive.svg';
import EcoGrid from '../../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../../../assets/icons/EcoSearchBackArrow.svg';
import EcoClearAll from '../../../../assets/EcoClearAll.svg';
import EcoSnapDropDownArrow from '../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { useDispatch } from 'react-redux';
import { blurSearch, editProjectSearch, focusSearch, openArchive, replaceExpantionMap } from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import Search from '../../../../ecoUI/Search';
import TabletProject from '../../../components/TabletProject';
import { replaceFiltered } from '../../../../slices/globalDataSlice';

const ProjectPage = ({useProjectHelpers}) => {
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
    getResponsiveHeight, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    userEmail,
    stationData,
    isConnected,
    userRole,
    isTablet
  } = useUniversalState();

  const {
    openDropdown,
    sortState, setSortState,
    aaSortState, setAASortState,
    sortedAAs, setSortedAAs,
    projectSearch,
    stationSearch, setStationSearch,
    expantionMap,
    searchFocusState,
    showArchive,
    sortedProjects,
    renderedProjects,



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

  const dispatch = useDispatch();

  return (
    <>
      <View style={{ ...gridArea(844, 9, [76, 1, 118, 8]) }}>
        {!searching &&
          <Text style={{ ...styles.headerText }}>Projects</Text>
        }
      </View>
      {!searching &&
        <View
          style={{ ...gridArea(844, 9, [78, 7, 118, 8]), flexDirection: 'row', justifyContent: 'flex-end', zIndex: 5 }}
        >
          {isConnected && userRole.role < 2 && <TouchableOpacity
          hitSlop={getResponsiveHeight(10)}
            onPress={() => {
              dispatch(openArchive())
              setShowMainNav(false)
            }}
          >
            <View>
              <EcoArchive
                height={getResponsiveHeight(21)}
                width={getResponsiveWidth(19)}
              />
            </View>
          </TouchableOpacity>}
          {!isTablet && <SvgButton 
            hitSlop={getResponsiveHeight(10)}
            style={{ marginLeft: getResponsiveWidth(20) }}
            onPress={() => setListView((prev) => !prev)}
          >
              {!listView &&
                <EcoRow
                  height={getResponsiveHeight(21)}
                  width={getResponsiveHeight(21)}
                />
              }
              {listView &&
                <EcoGrid 
                  height={getResponsiveHeight(21)}
                  width={getResponsiveHeight(21)}
                />
              }
          </SvgButton>}
          <SvgButton
            hitSlop={getResponsiveHeight(10)}
            style={{ marginLeft: isTablet
              ? getResponsiveTabletWidth(24)
              : getResponsiveWidth(20) }}
            onPress={() => {
              dispatch(replaceFiltered([]));
              dispatch(editProjectSearch(''));
              setSearching(true);
              setShowMainNav(false);
            }}
          >
              <EcoSearch
                height={getResponsiveHeight(21)}
                width={getResponsiveHeight(21)}
              />
          </SvgButton>
        </View>
      }
      {searching && projectID.length === 0 &&
        <View style={{
          marginTop: getResponsiveHeight(60),
        }}>
          <Search 
            backHandler={() => {
              dispatch(replaceFiltered(projects));
              dispatch(editProjectSearch(''));
              setSearching(false);
              setShowMainNav(true);
            }}
            subtext={'Search Project'}
            clearHandler={() => {
              handleProjectSearch('');
            }}
            searching={searching}
            autofocus={true}
            searchValue={projectSearch}
            searchOnChange={handleProjectSearch}
          />
        </View>
        // <View
        //   style={{
        //     ...gridArea(844, 9, [68, 1, 112, 8]),
        //     ...styles.searchBarView,
        //     borderColor: searchFocusState ? '#3886C7' : '#696969',
        //     flexDirection: 'row',
        //     alignItems: 'center',
        //   }}
        // >
        //   <Pressable
        //     onPress={() => {
        //       setFiltered(projects);
        //       dispatch(editProjectSearch(''));
        //       setSearching(false);
        //       setShowMainNav(true);
        //     }}
        //     style={{ ...styles.searchButtonPadding }}
        //   >
        //     <EcoSearchBackArrow />
        //   </Pressable>
        //   <TextInput
        //     autoFocus={true}
        //     onBlur={() => dispatch(blurSearch)}
        //     onFocus={() => dispatch(focusSearch)}
        //     placeholder='Search Project'
        //     placeholderTextColor={styles.searchBarPlaceholderText.color}
        //     placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
        //     style={{ ...styles.searchBar, ...styles.searchBarInputText }}
        //     value={projectSearch}
        //     onChangeText={handleProjectSearch}
        //   />
        //   <Pressable
        //     onPress={() => {
        //       handleProjectSearch('');
        //     }}
        //     style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
        //   >
        //     <EcoClearAll />
        //   </Pressable>
        // </View>
      }
      {searching && !isTablet &&
        <View
          style={{
            ...gridArea(844, 9, [138, 7, 155, 8]),
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 5,
          }}
        >
          <SvgButton 
            onPress={() => setListView((prev) => !prev)}
            hitSlop={getResponsiveHeight(10)}
          >
              {!listView &&
                <EcoRow />
              }
              {listView &&
                <EcoGrid />
              }
          </SvgButton>
        </View>
      }
      {!searching &&
        <View style={{ ...gridArea(844, 9, [154, 1, 200, 8]), zIndex: 5 }}>
          <TouchableOpacity
            style={{
              paddingHorizontal: getResponsiveWidth(16),
              paddingVertical: getResponsiveHeight(10),
              borderRadius: 6,
              borderWidth: 1,
              borderColor: '#696969',
              backgroundColor: 'black',
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#0d0d0d',
            }}
            onPress={() => handleToggleDropdown(true)}
          >
            <Text style={{ color: '#f1f1f1', fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular' }}>
              {
                [
                  { label: 'Project Name', value: 'name' },
                  { label: 'Project Client', value: 'client' },
                  { label: 'Project Number (Numeric Order)', value: 'number' },
                  { label: 'Folder', value: 'folder' },
                  { label: 'Favorite', value: 'favorite' },
                ].filter((item) => item.value === sortState)[0].label
              }
            </Text>
            <View style={{ marginLeft: getResponsiveWidth(22) }}>
              <EcoSnapDropDownArrow
                height={getResponsiveHeight(7)}
                width={getResponsiveWidth(14)}
              />
            </View>
          </TouchableOpacity>
        </View>
      }
      <View style={{ ...gridArea(844, 9, [!searching ? 50 : 110, 1, !searching ? 618 : 844, 8]) }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={expantionMap.length ? [0] : null}
          style={{ height: getResponsiveHeight(612), position: 'absolute', marginTop: getResponsiveHeight(40), top: !searching ? getResponsiveHeight(140) : getResponsiveHeight(20) }}
        >
          {expantionMap.length > 0 &&
            <View>
              <View
                style={{
                  backgroundColor: '#1e1e1e',
                  marginBottom: getResponsiveHeight(8),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{
                    fontFamily: 'Poppins-Medium',
                    fontSize: getResponsiveHeight(16),
                    color: '#f1f1f1',
                    maxWidth: getResponsiveWidth(285),
                  }}
                >
                  {sortState === 'name' ? expantionMap.toUpperCase()[0] : expantionMap}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    dispatch(replaceExpantionMap(''));
                    dispatch(replaceFiltered(projects));
                  }}
                >
                  <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: getResponsiveHeight(14) }}>View Less</Text>
                </TouchableOpacity>
              </View>
            </View>
          }
          <Pressable>
            {
              Object.keys(renderedProjects).map((catagory, index) => {
                const projectData = renderedProjects[catagory];
                return (
                  <View
                    style={{
                      width: getResponsiveWidth(358),
                      marginTop: index === 0 ? 0 : 
                      isTablet 
                      ? getResponsiveTabletHeight(28)
                      : projectVerticalMargin * 2,
                    }}
                  >
                    {!expantionMap.length && <View 
                      style={{
                        width: "100%",
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: 'Poppins-SemiBold',
                          color: '#f1f1f1',
                          fontSize: isTablet
                          ? getResponsiveTabletHeight(17)
                          : getResponsiveHeight(16),
                        }}
                      >
                        {catagory}
                      </Text>
                      {projectData.length > 10 && <TouchableOpacity
                        onPress={() => {
                          dispatch(replaceExpantionMap(catagory));
                          dispatch(replaceFiltered(projectData));
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: 'Poppins-SemiBold',
                            color: '#93DDFF',
                            fontSize: getResponsiveHeight(15),
                          }}
                        >
                          View All
                        </Text>
                      </TouchableOpacity>}
                    </View>}
                    <View
                      style={{
                        flexWrap: 'wrap',
                        flexDirection: 'row',
                        width: getResponsiveWidth(358),
                      }}
                    >
                      {
                        projectData.slice(0, expantionMap.length ? filtered.length : 10).map((project, idx) => {
                          return (
                            <View
                              style={{
                                height: isTablet
                                ? getResponsiveTabletHeight(136)
                                : projectHeight,
                                width: projectWidth,
                                marginVertical: projectVerticalMargin,
                                marginRight: !listView && idx % 2 === 0 ? getResponsiveWidth(14) : 0,
                              }}
                            >
                              {!isTablet 
                                ? <Project
                                  favorite={project.favorite}
                                  projObj={project}
                                  key={idx}
                                  projectName={project.projectName}
                                  projectID={project.projectID}
                                  showMore={true}
                                /> 
                                : <TabletProject
                                  favorite={project.favorite}
                                  projObj={project}
                                  key={idx}
                                  projectName={project.projectName}
                                  projectID={project.projectID}
                                  showMore={true}
                                />
                              }
                            </View>
                          )
                        })
                      }
                    </View>
                  </View>
                )
              })
            }
          </Pressable>
          <View style={{ height: getResponsiveHeight(109) }} />
        </ScrollView>
      </View>
    </>
  );
};


export default ProjectPage;
