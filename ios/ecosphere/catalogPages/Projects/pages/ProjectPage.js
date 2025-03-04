import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable, Image, } from 'react-native';
import { useGlobalState } from '../../../Context';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';
import * as Device from 'expo-device';


import EcoRow from '../../../assets/icons/EcoRow.svg';
import EcoArchive from '../../../assets/icons/EcoArchive.svg';
import EcoGrid from '../../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../../../assets/icons/EcoSearchBackArrow.svg';
import EcoClearAll from '../../../../assets/EcoClearAll.svg';
import EcoSnapDropDownArrow from '../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch } from 'react-redux';
import { replaceSelectedUnsortedItem, openUnsorted, blurSearch, editProjectSearch, focusSearch, openArchive, replaceExpantionMap, openCollapseMap, closeCollapseMap,  openUnsortedDataAction, closeUnsortedDataAction,} from '../../../slices/projectRenderSlice';
import SvgButton from '../../../../ecoUI/SvgButton';
import Search from '../../../../ecoUI/Search';
import TwoPhotoDisplay from '../../../../ecoUI/TwoPhotoDisplay';
import TabletProject from '../../../components/TabletProject';
import { replaceFiltered } from '../../../../slices/globalDataSlice';

const ProjectPage = ({ useProjectHelpers }) => {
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
    isTablet,
    images,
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
    collapseMap,
    unsortedData, 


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
      <View style={{
        paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
      }}>
        {/* <View style={{ ...gridArea(844, 9, [76, 1, 118, 8]) }}>
          {!searching &&
            <Text style={{ ...styles.headerText }}>Projects</Text>
          }
        </View> */}
        {!searching &&
          <View
            style={{
              flexDirection: 'row',
              zIndex: 5,
              marginTop: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(68),
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: '#F1F1F1',
              fontSize: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(20),
              fontFamily: 'Poppins-SemiBold',
            }}>
              Projects
            </Text>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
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
                style={{
                  marginLeft: isTablet
                    ? getResponsiveTabletWidth(24)
                    : getResponsiveWidth(20)
                }}
                onPress={() => {
                  replaceFiltered([]);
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
              value={projectSearch}
              onChangeText={handleProjectSearch}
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
              flexDirection: 'row',
              justifyContent: 'flex-end',
              zIndex: 5,
              marginTop: getResponsiveHeight(16),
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
          <View style={{
            zIndex: 5,
            marginTop: isTablet ? getResponsiveTabletHeight(40) : getResponsiveHeight(36),
          }}>
            <TouchableOpacity
              style={{
                paddingHorizontal: isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(16),
                paddingVertical: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10),
                borderRadius: 5,
                borderWidth: isTablet ? 1.4 : 1,
                borderColor: '#696969',
                backgroundColor: 'black',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#0d0d0d',
              }}
              onPress={() => handleToggleDropdown(true)}
            >
              <Text style={{ color: '#f1f1f1', fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13), fontFamily: 'Poppins-Regular' }}>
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
              <View>
                <EcoSnapDropDownArrow
                  height={getResponsiveHeight(7)}
                  width={getResponsiveWidth(14)}
                />
              </View>
            </TouchableOpacity>
          </View>
        }
        <View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            //stickyHeaderIndices={expantionMap.length ? [0] : null}
            style={{
              height: getResponsiveHeight(612),
              position: 'absolute',
              marginTop: isTablet ? getResponsiveTabletHeight(36) : !isTablet && searching ? getResponsiveHeight(16) : getResponsiveHeight(24),
              //top: !searching ? getResponsiveHeight(32) : getResponsiveHeight(20) 
            }}
          >
            {/* {expantionMap.length > 0 &&
              <View style={{
                flexDirection: 'row',
                
              }}>
                <Text
                  numberOfLines={1}
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: '#f1f1f1',
                    fontSize: isTablet
                      ? getResponsiveTabletHeight(17)
                      : getResponsiveHeight(16),
                    maxWidth: getResponsiveWidth(285),
                  }}
                >
                  {sortState === 'name' ? expantionMap.toUpperCase()[0] : expantionMap}
                </Text>

                <TouchableOpacity
                  onPress={() => {
                    dispatch(replaceExpantionMap(''));
                    replaceFiltered(projects);
                  }}
                >
                  <Text style={{ 
                    fontFamily: 'Poppins-SemiBold',
                    color: '#93DDFF',
                    fontSize: getResponsiveHeight(15),
                  }}>
                      View Less
                  </Text>
                </TouchableOpacity>
              </View>
            } */}
            <Pressable style={{
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <View>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                  <Text style={{
                    color: '#f1f1f1',
                    fontSize: isTablet
                      ? getResponsiveTabletHeight(17)
                      : getResponsiveHeight(16),
                    fontFamily: 'Poppins-SemiBold',
                  }}>
                    Unsorted Data
                  </Text>

                  <TouchableOpacity
                    onPress={() => {dispatch(openUnsorted());}}
                  >
                    <Text style={{
                      color: '#93DDFF',
                      fontSize: getResponsiveHeight(15),
                      fontFamily: 'Poppins-SemiBold',
                    }}>
                      View More
                    </Text>
                  </TouchableOpacity>
                </View>
                <ScrollView
                  showsHorizontalScrollIndicator={true}
                  horizontal={true}
                  indicatorStyle="white" 
                  style={{
                    marginTop: getResponsiveHeight(20),
                  }}
                >
                  <Pressable>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                      {unsortedData.map((data, idx) => {
                        let stationImageLinks = []
                        let docsImage = null
                        if (data.stationID) {
                          const stationImages = images.filter((image) => image.stationID === data.stationID);
                          stationImageLinks = stationImages.map((image) => image.imageLink);
                        } else { 
                          docsImage = projectDocs.find((doc) => doc.formID === data.formID).image;
                          docsImage = doc ? doc.image : null;
                        }
                        return (
                          <View 
                            key={idx}
                            style={{
                              position: 'relative',
                              marginRight: getResponsiveWidth(16),
                              width: getResponsiveWidth(77),
                            }}
                          >
                            {data.stationID ? (
                              data.numDirections > 1 ? (
                                stationImageLinks.length > 0 ? (
                                  <>
                                    <Image
                                      style={{
                                        height: getResponsiveHeight(31),
                                        width: getResponsiveWidth(58),
                                        position: 'absolute',
                                        bottom: -10,
                                        left: 0,
                                        borderRadius: 1,
                                      }}
                                      source={{ uri: stationImageLinks[1] }}
                                    />
                                    <Image
                                      style={{
                                        height: getResponsiveHeight(31),
                                        width: getResponsiveWidth(58),
                                        position: 'absolute',
                                        top: -10,
                                        left: 19,
                                        borderRadius: 1,
                                        shadowColor: '#000',
                                        shadowOffset: { width: -4, height: -4 },
                                        shadowOpacity: 0.35,
                                      }}
                                      source={{ uri: stationImageLinks[0] }}
                                    />
                                  </>
                                ) : (
                                  <>
                                    <View
                                      style={{
                                        height: getResponsiveHeight(31),
                                        width: getResponsiveWidth(58),
                                        position: 'absolute',
                                        bottom: -10,
                                        left: 0,
                                        borderRadius: 1,
                                        backgroundColor: '#afafaf',
                                      }}
                                    />
                                    <View
                                      style={{
                                        height: getResponsiveHeight(31),
                                        width: getResponsiveWidth(58),
                                        position: 'absolute',
                                        top: -10,
                                        left: 19,
                                        borderRadius: 1,
                                        shadowColor: '#000',
                                        shadowOffset: { width: -4, height: -4 },
                                        shadowOpacity: 0.35,
                                        backgroundColor: '#afafaf',
                                      }}
                                    />
                                  </>
                                )
                              ) : stationImageLinks.length > 0 ? (
                                <TouchableOpacity
                                  onPress={() => {
                                    dispatch(openUnsortedDataAction()); 
                                    dispatch(replaceSelectedUnsortedItem(data));
                                  }}
                                >
                                  <Image
                                    style={{
                                      height: getResponsiveHeight(41),
                                      width: getResponsiveWidth(77),
                                      borderRadius: 1,
                                      backgroundColor: '#afafaf',
                                    }}
                                    source={{ uri: stationImageLinks[0] }}
                                  />
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  style={{
                                    height: getResponsiveHeight(41),
                                    width: getResponsiveWidth(77),
                                    borderRadius: 1,
                                    backgroundColor: '#afafaf',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                  onPress={() => {
                                    dispatch(openUnsortedDataAction()); 
                                    dispatch(replaceSelectedUnsortedItem(data));
                                  }}
                                />
                              )
                            ) : ( 
                              docsImage ? (
                                <>
                                  <Image 
                                      style={{
                                      height: getResponsiveHeight(93),
                                      width: getResponsiveWidth(78),
                                    }}
                                    source={{ uri: docsImage }}
                                  />
                                </>
                              ) : (
                                <>
                                  <Image 
                                      style={{
                                      height: getResponsiveHeight(93),
                                      width: getResponsiveWidth(78),
                                      backgroundColor: '#afafaf',
                                    }}
                                  />
                                </>
                              )
                            )}
                          </View>
                        );
                      })}
                    </View>
                  </Pressable>
                </ScrollView>
              </View>
              <View style={{marginBottom: getResponsiveHeight(40)}}/>
              {
                Object.keys(renderedProjects).map((catagory, index) => {
                  const projectData = renderedProjects[catagory];
                  return (
                    <View
                      style={{
                        width: getResponsiveWidth(358),
                        marginTop: index === 0 ? 0 :
                          isTablet
                            ? getResponsiveTabletHeight(36)
                            : getResponsiveHeight(36),
                        //marginLeft: index % 2 === 0 & Device.deviceType===2 ? getResponsiveTabletWidth(0) : getResponsiveTabletWidth(20),
                      }}
                    >
                      {//projectData.length > 6 && !expantionMap.length ?
                      projectData.length > 6 && collapseMap ?
                        <View style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-SemiBold',
                              color: '#f1f1f1',
                              fontSize: isTablet
                                ? getResponsiveTabletHeight(17)
                                : getResponsiveHeight(16),
                              maxWidth: getResponsiveWidth(285),
                            }}
                          >
                            {catagory}
                          </Text>
                      
                          <TouchableOpacity
                            onPress={() => {
                              dispatch(replaceExpantionMap(catagory));
                              dispatch(closeCollapseMap());
                              replaceFiltered(projectData);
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
                          </TouchableOpacity>
                        </View>
                          :
                        //expantionMap.length > 0 && projectData.length > 6 ?
                        projectData.length > 6 && !collapseMap ?
                          <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}>
                            <Text
                              numberOfLines={1}
                              style={{
                                fontFamily: 'Poppins-SemiBold',
                                color: '#f1f1f1',
                                fontSize: isTablet
                                  ? getResponsiveTabletHeight(17)
                                  : getResponsiveHeight(16),
                                maxWidth: getResponsiveWidth(285),
                              }}
                            >
                              {/* {sortState === 'name' ? expantionMap.toUpperCase()[0] : expantionMap} */}
                              {catagory}
                            </Text>
            
                            <TouchableOpacity
                              onPress={() => {
                                dispatch(replaceExpantionMap(''));
                                dispatch(openCollapseMap());
                                replaceFiltered(projects);
                              }}
                            >
                              <Text style={{ 
                                fontFamily: 'Poppins-SemiBold',
                                color: '#93DDFF',
                                fontSize: getResponsiveHeight(15),
                              }}>
                                  View Less
                              </Text>
                            </TouchableOpacity>
                          </View>
                        : 
                        <Text
                          style={{
                            fontFamily: 'Poppins-SemiBold',
                            color: '#f1f1f1',
                            fontSize: isTablet
                              ? getResponsiveTabletHeight(17)
                              : getResponsiveHeight(16),
                            maxWidth: getResponsiveWidth(285),
                          }}
                        >
                          {catagory}
                        </Text>
                      }
                      <View
                        style={{
                          flexWrap: 'wrap',
                          flexDirection: 'row',
                          width: getResponsiveWidth(358),
                        }}
                      >
                        {
                          projectData.slice(0, !collapseMap ? filtered.length : 6).map((project, idx) => {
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
                                    idx={idx}
                                  />
                                }
                              </View>
                            )
                          })
                        }
                        {projectData.length > 6 && collapseMap &&
                          <LinearGradient
                            start={[0, 0]}
                            end={[0, 1.4]}
                            colors={['transparent', '#222222']}
                            style={{
                              position: 'absolute',
                              bottom: 10,
                              left: 0,
                              width: getResponsiveWidth(358),
                              height: getResponsiveHeight(36),
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          />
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
      </View>
    </>
  );
};


export default ProjectPage;
