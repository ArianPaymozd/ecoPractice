import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../Context';
import { gridArea } from '../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../components/Project';
import { useUniversalState } from '../../../Context';

import EcoRow from '../../assets/icons/EcoRow.svg';
import EcoGrid from '../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../../assets/icons/EcoSearchBackArrow.svg';
import EcoMore from '../../assets/icons/EcoMore.svg';
import EcoBack from '../../assets/icons/EcoBack.svg';
import Picker from '../../../universalComponents/Picker';
import EcoClearAll from '../../../assets/EcoClearAll.svg';
import EcoSnapDropDownArrow from '../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { useDispatch, useSelector } from 'react-redux';
import { closeDropdownAction, openDropdownAction, selectOpenDropdown } from './projectRenderSlice';


const useProjectHelpers = () => {

  // CONTEXT VALUES
  const {
    setFilteredAAs,
    filteredAAs,
    filteredStations,
    setFilteredStations,
    projectStations,
    projectDocs,
    setFilteredDocs,
    setFilteredSurveys,
    projectSurveys,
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
    images
  } = useUniversalState();
      
  const dispatch = useDispatch();
      
      
      
  // STATE VALUES
  // const [openDropdown, setOpenDropdown] = useState(false);
  const [sortState, setSortState] = useState('number');
  const [aaSortState, setAASortState] = useState('date');
  const [sortedAAs, setSortedAAs] = useState([]);
  const [sortedProjects, setSortedProjects] = useState([]);
  const [renderedProjects, setRenderedProjects] = useState([]);
  const [projectSearch, setProjectSearch] = useState('');
  const [stationSearch, setStationSearch] = useState('');
  const [docSearch, setDocsSearch] = useState('');
  const [expantionMap, setExpantionMap] = useState('');
  const [searchFocusState, setSearchFocusState] = useState(true);
  const [showArchive, setShowArchive] = useState(false);
  const [stationState, setStationState] = useState('stations');
  const [docState, setDocState] = useState("forms")
  const openDropdown = useSelector(selectOpenDropdown);
      
  // REFS
      
      
      
      
  // CONSTANTS
  const fuseOptions = {
    keys: ['projectName', 'aaName', 'stationName', "formName"],
  };

  const fuseProject = new Fuse(
    projects.filter((project) => project.archived === undefined || !project.archived),
    fuseOptions
  );

  const fuseStation = new Fuse(
    projectStations.filter((project) => project.archived === undefined || !project.archived),
    fuseOptions
  );

  const fuseDocs = new Fuse(
    projectDocs.filter((project) => project.archived !== true),
    fuseOptions
  )

  const projectHeight = listView ? getResponsiveHeight(121) : getResponsiveHeight(154);
  const projectWidth = listView ? getResponsiveHeight(365) : getResponsiveHeight(171);
  const projectVerticalMargin = listView ? getResponsiveHeight(8) : getResponsiveHeight(10);
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    renderProjects(sortedProjects, sortState);
  }, [listView, JSON.stringify(expantionMap)]);

  useEffect(() => {
    handleSort(sortState);
  }, [JSON.stringify(filtered), JSON.stringify(permissions)]);

  useEffect(() => {
    handleAASort(aaSortState);
  }, [JSON.stringify(filteredAAs)]);

  useEffect(() => {
    setFilteredStations(stationData);
    setProjectStations(stationData);
  }, [JSON.stringify(stationData)]);
      
      
      
  useEffect(() => {
    console.log("OPEN DROPDOWN STORE", openDropdown)
  }, [openDropdown]);
      
  // FUNCTIONS
  const showAsset = (asset) => {
    let res = true
    if (asset.archived === true) {
      res = false
    }
    if (images.filter(i => i.stationID === asset.stationID).length === 0 && !permissions[`${projectID}_edit`]) {
      res = false
    }
    return res
  }
  
  const renderProjects = async (sortedProjects, sortState) => {
    let result = [];
    for (const idx in sortedProjects) {
      const sortMap = {
        number: 'projectNumber',
        client: 'projectClient',
        name: 'projectName',
        folder: 'folder',
        favorite: 'favorite',
      };
      const group = sortedProjects[idx];
      const expandable = [];
      const projectTotalVerticalMargin = projectVerticalMargin * 2;

      group.forEach((project, idx) => {
        expandable.push(
          <View
            key={project.projectID}
            style={{
              marginVertical: projectVerticalMargin,
              height: projectHeight,
              width: projectWidth,
            }}
          >
            <Project
              favorite={project.favorite}
              projObj={project}
              key={idx}
              projectName={project.projectName}
              projectID={project.projectID}
              showMore={true}
            />
          </View>
        );
      });
      const label =
        sortState === 'favorite' ?
          idx === "0" ?
            'Favorites'
          : 'Non-Favorites'
        : group[0][sortMap[sortState]];
      result.push(
        <View key={`group-${idx}`}>
          {!expantionMap.length ?
            <View
              key={`${idx}label`}
              style={{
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
                  maxWidth: expandable.length > 10 ? getResponsiveWidth(285) : getResponsiveWidth(358),
                }}
              >
                {sortState === 'name' ? label.toUpperCase()[0] : label}
              </Text>
              {expandable.length > 10 ?
                <TouchableOpacity
                  onPress={() => {
                    setExpantionMap(expantionMap === label ? '' : label);
                    if (sortState === "favorite") {
                      setFiltered(
                        expantionMap === label ? projects : (
                          filtered.filter((project) => project.favorite === (label === "Favorites" ? true : false))
                        )
                      );
                    }else {
                      setFiltered(
                        expantionMap === label ? projects : (
                          filtered.filter((project) => project[sortMap[sortState]] === label)
                        )
                      );
                    }
                  }}
                >
                  <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: getResponsiveHeight(14) }}>
                    {expantionMap === label ? 'View Less' : 'View All'}
                  </Text>
                </TouchableOpacity>
              : null}
            </View>
          : null}
        </View>
      );
      const expandedHeight =
        listView ?
          (projectHeight + projectTotalVerticalMargin) * expandable.length
        : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1);
      const collapsedHeight =
        listView ? (projectHeight + projectTotalVerticalMargin) * 10 : (projectHeight + projectTotalVerticalMargin) * 5;
      result.push(
          <View
            key={`expandable-${idx}`}
            style={{
              overflow: 'hidden',
              marginBottom: listView ? getResponsiveHeight(44) : getResponsiveHeight(44),
              height: expantionMap === label || expandable.length < 10 ? expandedHeight : collapsedHeight,
              flexWrap: 'wrap',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            {expandable}
        </View>
      );
    }
    setRenderedProjects(result);
  };
        
      
      
      
      
  // HANDLERS

  const handleProjectSearch = (name) => {
    const result = fuseProject.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFiltered(newFiltered);
    setProjectSearch(name);
  };

  const handleStationSearch = (name) => {
    const result = fuseStation.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredStations(newFiltered);
    setStationSearch(name);
  };


  const handleDocSearch = (name) => {
    if (!name.length) {
      setFilteredDocs(projectDocs.filter((project) => project.archived !== true));
      setFilteredSurveys(projectSurveys.filter((project) => project.archived !== true));
      setDocsSearch(name);
      return;
    }
    const result = fuseDocs.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredDocs(newFiltered);
    setFilteredSurveys(projectSurveys.filter((project) => project.archived !== true && newFiltered.some(i => i.formID === project.formID)));
    setDocsSearch(name);
  };

  


  const handleSort = async (sort) => {
    try {
      const newList = filtered.filter(
        (project) =>
          {
            return (project.archived === undefined || !project.archived) &&
            permissions[`${project.projectID}_view`] === true
          }
      );
      setSortState(sort);
      switch (sort) {
        case 'name':
          await newList.sort((a, b) => {
            if (!a.projectName) a.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.projectName) b.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.projectName.toLowerCase() < b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return -1;
            }
            if (a.projectName.toLowerCase() > b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return 1;
            }
            if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
            if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
            return 0;
          });
          break;
        case 'client':
          await newList.sort((a, b) => {
            if (!a.projectClient) a.projectClient = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.projectClient) b.projectClient = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';

            if (a.projectClient.toLowerCase() < b.projectClient.toLowerCase()) {
              if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
              if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
              return -1;
            }
            if (a.projectClient.toLowerCase() > b.projectClient.toLowerCase()) {
              if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
              if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
              return 1;
            }
            if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
            if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
            return 0;
          });
          break;
        case 'number':
          await newList.sort((a, b) => {
            if (!a.projectNumber) a.projectNumber = 99999999999;
            if (!b.projectNumber) b.projectNumber = 99999999999;
            if (a.projectNumber < b.projectNumber) {
              if (a.projectNumber === 99999999999) a.projectNumber = 'No Number';
              if (b.projectNumber === 99999999999) b.projectNumber = 'No Number';
              return -1;
            }
            if (a.projectNumber > b.projectNumber) {
              return 1;
            }
            return 0;
          });
          break;
        case 'folder':
          await newList.sort((a, b) => {
            if (!a.folder) a.folder = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.folder) b.folder = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.folder.toLowerCase() < b.folder.toLowerCase()) {
              if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
              if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
              return -1;
            }
            if (a.folder.toLowerCase() > b.folder.toLowerCase()) {
              if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
              if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
              return 1;
            }
            if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
            if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
            return 0;
          });
          break;
        case 'favorite':
          await newList.sort((a, b) => {
            if (!a.projectName) a.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.projectName) b.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.projectName.toLowerCase() < b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return -1;
            }
            if (a.projectName.toLowerCase() > b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return 1;
            }
            if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
            if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
            return 0;
          });
          break;
        default:
          return;
      }
      let curValue = [];
      let newSorted = [];
      const favorites = [];
      const nonFavorites = [];
      for (const idx in newList) {
        const sortMap = {
          number: 'projectNumber',
          client: 'projectClient',
          name: 'projectName',
          folder: 'folder',
        };
        const project = newList[idx];
        if (sort === 'favorite') {
          if (newList[idx].favorite === true) {
            favorites.push(newList[idx]);
          } else {
            nonFavorites.push(newList[idx]);
          }
          newSorted = [favorites, nonFavorites];
        } else {
          if (sort === 'name') {
            if (!curValue.length) {
              curValue.push(project);
            } else if (
              newList[idx - 1] &&
              project[sortMap[sort]][0].toLowerCase() === newList[idx - 1][sortMap[sort]][0].toLowerCase()
            ) {
              curValue.push(project);
            } else {
              newSorted.push(curValue);
              curValue = [project];
            }
          } else {
            if (!curValue.length) {
              curValue.push(project);
            } else if (newList[idx - 1] && project[sortMap[sort]] === newList[idx - 1][sortMap[sort]]) {
              curValue.push(project);
            } else {
              newSorted.push(curValue);
              curValue = [project];
            }
          }
        }
      }
      if (curValue.length) {
        newSorted.push(curValue);
        curValue = [];
      }
      setSortedProjects(newSorted);
      await renderProjects(newSorted, sort);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAASort = async (sort) => {
    try {
      const newList = filteredAAs.filter((project) => project.archived === undefined || !project.archived);
      setAASortState(sort);
      switch (sort) {
        case 'name':
          await newList.sort((a, b) => {
            if (!a.aaName) a.aaName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.aaName) b.aaName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.aaName.toLowerCase() < b.aaName.toLowerCase()) {
              if (a.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.aaName = 'No Name';
              if (b.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.aaName = 'No Name';
              return -1;
            }
            if (a.aaName.toLowerCase() > b.aaName.toLowerCase()) {
              if (a.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.aaName = 'No Name';
              if (b.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.aaName = 'No Name';
              return 1;
            }
            if (a.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.aaName = 'No Name';
            if (b.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.aaName = 'No Name';
              return 0;
          });
          break;
        case 'biologist':
          await newList.sort((a, b) => {
            if (!a.leadBiologist) a.leadBiologist = { name: 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' };
            if (!b.leadBiologist) b.leadBiologist = { name: 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' };

            if (a.leadBiologist.name.toLowerCase() < b.leadBiologist.name.toLowerCase()) {
              if (a.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.leadBiologist.name = 'No Lead Biologist';
              if (b.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.leadBiologist.name = 'No Lead Biologist';
              return -1;
            }
            if (a.leadBiologist.name.toLowerCase() > b.leadBiologist.name.toLowerCase()) {
              if (a.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.leadBiologist.name = 'No Lead Biologist';
              if (b.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.leadBiologist.name = 'No Lead Biologist';
              return 1;
            }
            if (a.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.leadBiologist.name = 'No Lead Biologist';
            if (b.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.leadBiologist.name = 'No Lead Biologist';
            return 0;
          });
          break;
        case 'date':
          await newList.sort((a, b) => {
            if (!a.date) a.date = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.date) b.date = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.date < b.date) {
              if (a.date === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.date = 'No Date';
              if (b.date === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.date = 'No Date';
              return -1;
            }
            if (a.date > b.date) {
              return 1;
            }
            return 0;
          });
          break;
        default:
          return;
      }
      setSortedAAs(newList);
      setFilteredAAs(newList);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleDropdown = (status) => {
    if (status) {
      dispatch(openDropdownAction());
    } else {
      dispatch(closeDropdownAction());
    }
    setShowMainNav(!status);
  };





  const styles = StyleSheet.create({
    project: {
      height: getResponsiveHeight(100),
      margin: getResponsiveHeight(10),
      marginTop: getResponsiveHeight(50),
      borderWidth: 1,
      padding: getResponsiveHeight(10),
    },
    headerText: {
      color: '#F1F1F1',
      fontSize: getResponsiveHeight(26),
      fontFamily: 'Poppins-SemiBold',
    },
    subheaderText: {
      color: '#cccccc',
      fontFamily: 'Poppins-Medium',
      fontSize: getResponsiveHeight(13),
    },
    header2: {
      color: '#F1F1F1',
      fontSize: getResponsiveHeight(18),
      fontFamily: 'Poppins-SemiBold',
    },
    appName: {
      color: '#1e1e1e',
      fontSize: getResponsiveHeight(16),
      fontFamily: 'Poppins-SemiBold',
    },
    assetButtonContainer: {
      display: 'flex',
      flexDirection: 'row',
    },
    searchBar: {
      backgroundColor: '#0D0D0D',
      flex: 1,
    },
    searchBarView: {
      borderRadius: 5,
      borderWidth: 1.35,
      paddingRight: getResponsiveWidth(16),
      backgroundColor: '#0D0D0D',
    },
    searchButtonPadding: {
      paddingHorizontal: getResponsiveWidth(16),
      height: getResponsiveHeight(40),
      flexDirection: 'row',
      alignItems: 'center',
    },
    page: {
      overflow: 'auto',
      flex: 1,
    },
    addAssetButton: {
      padding: getResponsiveHeight(9),
      backgroundColor: '#f6f6f6',
      borderRadius: 7,
    },
    mainNav: {
      position: 'relative',
      bottom: 0,
      left: 0,
      borderWidth: 1,
      flex: 0.1,
      backgroundColor: 'gray',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    sortingDropdown: {
      borderRadius: 6,
      backgroundColor: '#0d0d0d',
      borderColor: '#696969',
      paddingHorizontal: getResponsiveWidth(16),
    },
    projectEntry: {
      borderRadius: 7,
    },
    searchBarPlaceholderText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Lato-Regular',
      color: '#7c7c7c',
    },
    searchBarInputText: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Lato-Regular',
      color: '#f1f1f1',
    },
    dropdownFont: {
      fontSize: getResponsiveHeight(14),
      fontFamily: 'Poppins-Regular',
      color: '#f1f1f1',
    },
    dropdownExpanded: {
      backgroundColor: '#0d0d0d',
      paddingHorizontal: getResponsiveWidth(16),
      borderLeftColor: '#696969',
      borderRightColor: '#696969',
      borderWidth: 1,
    },

    dropdownExpandedEnd: {
      backgroundColor: '#0d0d0d',
      paddingHorizontal: getResponsiveWidth(16),
      borderLeftColor: '#696969',
      borderRightColor: '#696969',
      borderBottomColor: '#696969',
      borderWidth: 1,
    },
    backgroundC: {
      backgroundColor: '#1e1e1e',
    },
    appNameText: {
      color: '#cccccc',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(14),
    },
  });
      
      
  return {
    openDropdown,
    sortState, setSortState,
    aaSortState, setAASortState,
    sortedAAs, setSortedAAs,
    sortedProjects, setSortedProjects,
    renderedProjects, setRenderedProjects,
    projectSearch, setProjectSearch,
    stationSearch, setStationSearch,
    expantionMap, setExpantionMap,
    searchFocusState, setSearchFocusState,
    showArchive, setShowArchive,
    stationState, setStationState,
    docState, setDocState,
    docSearch, setDocsSearch,



    fuseOptions,
    fuseProject,
    fuseStation,
    projectHeight,
    projectWidth,
    projectVerticalMargin,




    showAsset,
    renderProjects,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,
    handleDocSearch,



    
    styles,
  }
}
      
  export default useProjectHelpers;
