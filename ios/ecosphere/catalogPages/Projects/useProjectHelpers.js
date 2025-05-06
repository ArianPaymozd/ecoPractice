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
import { selectShowDCCalendar, selectShowDCDrag, selectSelectorMode, selectUnsortedMoveData, selectUnsortedSelectBlueFrame, selectShowUnsortedArchive, openUnsortedRename, closeUnsortedRename, UnsortedRename, selectShowUnsortedRename, replaceNewUnsortedName, selectNewUnsortedName, selectOpenUnsortedSlideUp, replaceSelectedProjectLocation, selectSelectedProjectLocation, selectOpenMoveUnsortedData, selectSelectedUnsortedItemData, replaceSelectedUnsortedItemData, selectSelectedUnsortedItem, selectOpenUnsortedData, selectShowUnsorted, selectDocSort, replaceSort, selectSortedForms, selectCollapseMap, selectSortedSurveys, selectSortedResponses, choseSort, replaceForms, closeDropdownAction, editDocsSearch, editProjectSearch, editStationSearch, openDropdownAction, replaceAAs, replaceProjects, replaceRenderedProjects, selectDocsSearch, selectDocState, selectExpantionMap, selectOpenDropdown, selectProjectSearch, selectRenderedProjects, selectSearchFocusState, selectShowArchive, selectSortedAAs, selectSortedProjects, selectSortState, selectStationSearch, selectStationState, selectOpenDocsStateDropdown, selectOpenDocsSortingDropdown, openDocsStateDropdownAction, closeDocsStateDropdownAction, openDocsSortingDropdownAction, closeDocsSortingDropdownAction, replaceResponses, selectUnsortedData, replaceUnsortedData, replaceSelectedUnsortedItem, } from '../../slices/projectRenderSlice';
import { replaceFiltered } from '../../../slices/globalDataSlice';
import { getStationsController } from '../../../ecosnap/LocalData/controllers/stationController';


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
    filteredDocs,
    filteredSurveys,
    getProjectDocs,
    getProjectStations,
  } = useGlobalState();

  const {
    appState,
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
    images,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();
      
  const dispatch = useDispatch();
      
      
      
  // STATE VALUES
  // const [openDropdown, setOpenDropdown] = useState(false);
  // const [sortState, setSortState] = useState('number');
  // const [sortedProjects, setSortedProjects] = useState([]);
  // const [sortedAAs, setSortedAAs] = useState([]);
  // const [renderedProjects, setRenderedProjects] = useState([]);
  // const [expantionMap, setExpantionMap] = useState('');
  // const [projectSearch, setProjectSearch] = useState('');
  // const [stationSearch, setStationSearch] = useState('');
  // const [docSearch, setDocsSearch] = useState('');
  // const [searchFocusState, setSearchFocusState] = useState(true);
  // const [showArchive, setShowArchive] = useState(false);
  // const [stationState, setStationState] = useState('stations');
  // const [docState, setDocState] = useState("forms")
	const openDropdown = useSelector(selectOpenDropdown);
  const sortState = useSelector(selectSortState);
  const sortedProjects = useSelector(selectSortedProjects);
  const sortedAAs = useSelector(selectSortedAAs)
  const renderedProjects = useSelector(selectRenderedProjects)
  const expantionMap = useSelector(selectExpantionMap)
  const projectSearch = useSelector(selectProjectSearch)
  const stationSearch = useSelector(selectStationSearch)
  const docSearch = useSelector(selectDocsSearch)
  const searchFocusState = useSelector(selectSearchFocusState)
  const showArchive = useSelector(selectShowArchive)
  const showUnsorted = useSelector(selectShowUnsorted)
  const stationState = useSelector(selectStationState)
  const docState = useSelector(selectDocState)
  const docsStateDropdown = useSelector(selectOpenDocsStateDropdown)
  const docsSortingDropdown = useSelector(selectOpenDocsSortingDropdown)
  const docSort = useSelector(selectDocSort)
  const sortedForms = useSelector(selectSortedForms)
  const sortedSurveys = useSelector(selectSortedSurveys)
  const sortedResponses = useSelector(selectSortedResponses)
  const collapseMap = useSelector(selectCollapseMap)
  const unsortedData = useSelector(selectUnsortedData)
  const openUnsortedData = useSelector(selectOpenUnsortedData)
  const selectedUnsortedItem = useSelector(selectSelectedUnsortedItem)
  const selectedUnsortedItemData = useSelector(selectSelectedUnsortedItemData)
  const openMoveUnsortedData = useSelector(selectOpenMoveUnsortedData)
  const selectedProjectLocation = useSelector(selectSelectedProjectLocation)
  const openUnsortedSlideUp = useSelector(selectOpenUnsortedSlideUp)
  const newUnsortedName = useSelector(selectNewUnsortedName)
  const showUnsortedRename = useSelector(selectShowUnsortedRename)
  const showUnsortedArchive = useSelector(selectShowUnsortedArchive)
  const unsortedSelectBlueFrame = useSelector(selectUnsortedSelectBlueFrame)
  const unsortedMoveData = useSelector(selectUnsortedMoveData)
  const selectorMode = useSelector(selectSelectorMode)
  const showDCDrag = useSelector(selectShowDCDrag)
  const showDCCalendar = useSelector(selectShowDCCalendar)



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

  const projectHeight = 
    listView ? getResponsiveHeight(121) : 
    isTablet ? getResponsiveTabletHeight(136) : 
    stationState === "single" && !listView ? getResponsiveHeight(202) :
    getResponsiveHeight(154);
  const projectWidth = listView ? getResponsiveHeight(365) : getResponsiveHeight(171);
  const projectVerticalMargin = listView ? getResponsiveHeight(10) : isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(20);
  
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects

  useEffect(() => {
    handleSort(sortState);
  }, [JSON.stringify(filtered), JSON.stringify(permissions)]);

  useEffect(() => {
    handleAASort();
  }, [JSON.stringify(filteredAAs)]);

  useEffect(() => {
    setFilteredStations(stationData);
    setProjectStations(stationData);
  }, [JSON.stringify(stationData)]);

  useEffect(() => {
    if (appState !== 0 || projectID.length) return
    const project = returnUnsorted();
    handleGetUnsortedData(project.projectID);

    setShowMainNav(true);

  }, [appState, projectID]);

	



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
  
  const returnUnsorted = () => {
    const project = projects.find((project) => project.projectName === "Unsorted");
    return project
  }

      
      
      
      
  // HANDLERS
  const handleSelectUnsortedItem = (data) => {

    dispatch(replaceSelectedUnsortedItem(data));
    
    let stationImages = null;
    let docImage = null;

    if (data.stationID) {
      stationImages = images.filter((image) => image.stationID === data.stationID);
      stationImages = stationImages.map((image) => image.imageLink);
      dispatch(replaceSelectedUnsortedItemData(stationImages))
    } else {
      docImage = projectDocs.find((doc) => doc.formID === data.formID);
      dispatch(replaceSelectedUnsortedItemData(docImage && docImage.image ? docImage.image : null))
    }
  }

  const handleGetUnsortedData = async (projectID) => {
    const {stations, images} = await getStationsController({projectID: projectID});
    console.log("stations", stations)
    const docs = await getProjectDocs(projectID);

    let combinedData = [...docs, ...stations];
    dispatch(replaceUnsortedData(combinedData));

  }

  const handleProjectSearch = (name) => {
    const result = fuseProject.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    dispatch(replaceFiltered(newFiltered));
    dispatch(editProjectSearch(name));
  };

  const handleStationSearch = (name) => {
    const result = fuseStation.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredStations(newFiltered);
    dispatch(editStationSearch(name));
  };


  const handleDocSearch = (name) => {
    if (!name.length) {
      setFilteredDocs(projectDocs.filter((project) => project.archived !== true));
      setFilteredSurveys(projectSurveys.filter((project) => project.archived !== true));
      dispatch(editDocsSearch(name));
      return;
    }
    const result = fuseDocs.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredDocs(newFiltered);
    setFilteredSurveys(projectSurveys.filter((project) => project.archived !== true && newFiltered.some(i => i.formID === project.formID)));
    dispatch(editDocsSearch(name));
  };

  const handleSurveySort = async () => {
    try {
      const newList = filteredSurveys.filter(
        (project) => 
          project.archived !== true
          && project.userEmail === userEmail
      )

      switch(docSort) {
        case 'dueDate':
          await newList.sort((a, b) => {
            if (!a.dueDate) a.dueDate = 0;
            if (!b.dueDate) b.dueDate = 0;
            if (a.dueDate < b.dueDate) {
              if (a.dueDate === 0) a.dueDate = 'Due date unavailable';
              if (b.dueDate === 0) b.dueDate = 'Due date unavailable';
              return -1;
            }
            if (a.dueDate > b.dueDate) {
              if (a.dueDate === 0) a.dueDate = 'Due date unavailable';
              if (b.dueDate === 0) b.dueDate = 'Due date unavailable';
              return 1;
            }
            return 0;
          });
          break;
        // case 'az':
        //   let nameA = ''
        //   let nameB = ''
        //   await newList.sort((a,b) => {
        //     filteredDocs.map((doc) => {
        //       if (doc.formID === a.formID) {
        //         if (!doc.formName) doc.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
        //         nameA = doc.formName;
        //       }
        //       if (doc.formID === b.formID) {
        //         if (!doc.formName) doc.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
        //         nameB = doc.formName;
        //       }
        //     })
        //     if (nameA.toLowerCase() < nameB.toLowerCase()) {
        //       if (nameA === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') nameA = 'Untitled Form';
        //       if (nameB === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') nameB = 'Untitled Form';
        //       return -1; //a ends up coming first
        //     }
        //     if (nameA.toLowerCase() > b.formName.toLowerCase()) {
        //       if (nameA === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') nameA = 'Untitled Form';
        //       if (nameB === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') nameB = 'Untitled Form';
        //       return 1; //b ends up coming first
        //     }
        //     if (nameA === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') nameA = 'Untitled Form';
        //     if (nameB === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') nameB = 'Untitled Form';
        //     return 0;
        //   });
        //   break;
        //   case 'za':
            filteredDocs.map((doc) => {
              if (doc.formID === a.formID) {
                a.formName = doc.formName;
              }
              if (doc.formID === b.formID) {
                b.formName = doc.formName;
              }
            })
            await newList.sort((a,b) => {
              if (!a.formName) a.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
              if (!b.formName) b.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
              if (a.formName.toLowerCase() < b.formName.toLowerCase()) {
                if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
                if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
                return 1;
              }  
              if (a.formName.toLowerCase() > b.formName.toLowerCase()) {
                if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
                if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
                return -1;
              }
              if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
              if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
              return 0;
            })
            break;
        default:
          return;
      }
      dispatch(replaceSurveys(newList));
      console.log(newList)
    } catch (err) {
      console.error(err);
    }
  }

  const handleResponseSort = async () => {
    try {
      const newList = filteredSurveys.filter((project) => showAsset(project) && project.completed === true)
      switch(docSort) {
        case 'dueDate':
          await newList.sort((a, b) => {
            if (!a.dueDate) a.dueDate = 0;
            if (!b.dueDate) b.dueDate = 0;
            if (a.dueDate < b.dueDate) {
              if (a.dueDate === 0) a.dueDate = 'Due date unavailable';
              if (b.dueDate === 0) b.dueDate = 'Due date unavailable';
              return -1;
            }
            if (a.dueDate > b.dueDate) {
              if (a.dueDate === 0) a.dueDate = 'Due date unavailable';
              if (b.dueDate === 0) b.dueDate = 'Due date unavailable';
              return 1;
            }
            return 0;
          });
          break;
        default:
          return;
      }
      dispatch(replaceResponses(newList));
    } catch (err) {
      console.error(err);
    }
  }

  const handleFormSort = async () => {
    try {
      const newList = filteredDocs.filter(
        (form) => 
          showAsset(form) && (
          ((form.shared === 0 || !form.shared) && form.userEmail === userEmail) || form.shared > 0
        )
      )
      switch (docSort) {
        case 'recent':
          await newList.sort((a,b) => {
            if (!a.lastModified) a.lastModified = 0;
            if (!b.lastModified) b.lastModified = 0;
            if (a.lastModified < b.lastModified) {
              if (a.lastModified === 0) a.lastModified = 'Date unavailable';
              if (b.lastModified === 0) b.lastModified = 'Date unavailable';
              return 1;
            }
            if (a.lastModified > b.lastModified) {
              if (a.lastModified === 0) a.lastModified = 'Date unavailable';
              if (b.lastModified === 0) b.lastModified = 'Date unavailable';
              return -1;
            }
            return 0;
          });
          break;
        case 'created':
          break;
        case 'az':
          await newList.sort((a,b) => {
            if (!a.formName) a.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.formName) b.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.formName.toLowerCase() < b.formName.toLowerCase()) {
              if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
              if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
              return -1; //a ends up coming first
            }
            if (a.formName.toLowerCase() > b.formName.toLowerCase()) {
              if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
              if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
              return 1; //b ends up coming first
            }
            if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
            if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
            return 0;
          });
          break;
        case 'za':
          await newList.sort((a,b) => {
            if (!a.formName) a.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.formName) b.formName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.formName.toLowerCase() < b.formName.toLowerCase()) {
              if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
              if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
              return 1;
            }  
            if (a.formName.toLowerCase() > b.formName.toLowerCase()) {
              if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
              if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
              return -1;
            }
            if (a.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.formName = 'Untitled Form';
            if (b.formName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.formName = 'Untitled Form';
            return 0;
          })
          break;
        default:
          return;
      }
      dispatch(replaceForms(newList));
      //console.log(sortedDocs)
    } catch (err) {
      console.error(err);
    }
  }

  const handleSort = async (sort) => {
    try {
      const newList = filtered.filter(
        (project) =>
          {
            return (project.archived === undefined || !project.archived) &&
            permissions[`${project.projectID}_view`] === true
          }
      );
      dispatch(replaceSort(sort));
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
      dispatch(replaceProjects(newList));
      const result = {};
      for (const idx in newList) {
        const project = newList[idx];
        const sortMap = {
          number: 'projectNumber',
          client: 'projectClient',
          name: 'projectName',
          folder: 'folder',
          favorite: 'favorite',
        };
  
        const label =
          sort === 'favorite' ?
            project.favorite ?
              'Favorites'
            : 'Non-Favorites'
          : sort === 'folder' ?
            project.folder ?
              project[sortMap[sort]] 
              : 'Unsorted'
          : project[sortMap[sort]];

        result[label] = result[label] ? [...result[label], project] : [project];
      }
      dispatch(replaceRenderedProjects(result));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAASort = async () => {
    try {
      const newList = filteredAAs.filter((project) => project.archived === undefined || !project.archived);
      await newList.sort((a, b) => {
        if (!a.date) a.date = '0';
        if (!b.date) b.date = '0';
        a.date = parseInt(a.date.replace(/-/g, ''))
        b.date = parseInt(b.date.replace(/-/g, ''))
        console.log("DATES", a.date, b.date)
        if (a.date < b.date) {
          if (a.date === 0) a.date = 'No Date';
          if (b.date === 0) b.date = 'No Date';
          return -1;
        }
        if (a.date > b.date) {
          return 1;
        }
        return 0;
      });
      dispatch(replaceAAs(newList));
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

  const handleToggleDocsStateDropdown = (status) => {
    if (status) {
      dispatch(openDocsStateDropdownAction());
    } else {
      dispatch(closeDocsStateDropdownAction());
    }
    setShowMainNav(!status);
  }

  const handleDocsSortingDropdown = (status) => {
    if (status) {
      dispatch(openDocsSortingDropdownAction());
    } else {
      dispatch(closeDocsSortingDropdownAction());
    }
    setShowMainNav(!status);
  }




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
      fontSize: getResponsiveHeight(22),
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
      color: '#171717',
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
      backgroundColor: '#171717',
    },
    appNameText: {
      color: '#cccccc',
      fontFamily: 'Poppins-SemiBold',
      fontSize: getResponsiveHeight(14),
    },
  });
      
      
  return {
    openDropdown,
    openUnsortedData,
    sortState,
    sortedAAs,
    sortedForms,
    sortedProjects,
    renderedProjects,
    projectSearch,
    stationSearch,
    expantionMap,
    searchFocusState,
    showArchive,
    stationState,
    docState,
    docSearch,
    docsStateDropdown,
    docsSortingDropdown,
    docSort,
    sortedSurveys,
    sortedResponses,
    collapseMap,
    unsortedData,
    showUnsorted,
    selectedUnsortedItem,
    selectedUnsortedItemData,
    openMoveUnsortedData,
    selectedProjectLocation,
    openUnsortedSlideUp,
    newUnsortedName,
    showUnsortedRename,
    showUnsortedArchive,
    unsortedSelectBlueFrame,
    unsortedMoveData,
    selectorMode,
    showDCDrag,
    showDCCalendar,


    fuseOptions,
    fuseProject,
    fuseStation,
    projectHeight,
    projectWidth,
    projectVerticalMargin,




    showAsset,



    returnUnsorted,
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
    handleGetUnsortedData,
    handleSelectUnsortedItem,



    
    styles,
  }
}
      
  export default useProjectHelpers;
