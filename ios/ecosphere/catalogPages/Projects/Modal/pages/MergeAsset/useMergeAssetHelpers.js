import { Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../Context';
import { useGlobalState } from '../../../../../Context';
import { useEffect, useState } from 'react';
import Project from '../../../../../components/Project';
import Picker from '../../../../../../universalComponents/Picker';
import SubProject from '../../../../../components/SubProject';
import Config from '../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg, getProjects } from '../../../../../helpers/fetchHelpers';
import useInfoHelpers from '../../../../../../useFetchHelpers';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, startBuffering, stopBuffering, triggerPopupMsgClear } from '../../../../../../slices/globalValuesSlice';
import { replaceFiltered } from '../../../../../../slices/globalDataSlice';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;


const useMergeAssetHelpers = (toggler) => {

  // CONTEXT VALUES
  const {
    userEmail,
    getResponsiveWidth,
    getResponsiveHeight,
    orgs,
    orgCode,
    projects,
    projectID,
    firstName,
    lastName,
    filtered,
    permissions,
    images, 
    timeConverter,
  } = useUniversalState();

  const {
    listView,
    setListView,
    modalProjectID,
    projectStations,
    filteredStations,
    setFilteredStations,
    getProjectStations,
    setHasRequest,
  } = useGlobalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()
      

  const dispatch = useDispatch();
      
      
      
  // STATE VALUES
  const [projectSortState, setProjectSortState] = useState('number');
  const [stationSortState, setStationSortState] = useState('name up');
  const [sortedProjects, setSortedProjects] = useState([]);
  const [sortedStations, setSortedStations] = useState([]);
  const [renderedProjects, setRenderedProjects] = useState([]);
  const [projectDropdown, setProjectDropdown] = useState(false);
  const [stationDropdown, setStationDropdown] = useState(false);
  const [orgDropdown, setOrgDropdown] = useState(false);
  const [expantionMap, setExpantionMap] = useState('');
  const [mergeProjectID, setMergeProjectID] = useState(null);
  const [modalAsset, setModalAsset] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [modalProjects, setModalProjects] = useState(projects);
  const [modalFiltered, setModalFiltered] = useState(filtered);
  const [modalOrgCode, setModalOrgCode] = useState(orgCode);
  const [searching, setSearching] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const projectSortData = [
    { label: 'Project Name', value: 'name' },
    { label: 'Project Client', value: 'client' },
    { label: 'Project Number', value: 'number' },
    { label: 'Folder', value: 'folder' },
    { label: 'Favorite', value: 'favorite' },
  ];

  const stationSortData = [
    { label: 'Station Name (Ascending)', value: 'name up' },
    { label: 'Station Name (Descending)', value: 'name down' },
  ];
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    handleSort('number');
    setModalAsset(projectStations.find((project) => project.stationID === modalProjectID));
  }, []);

  useEffect(() => {
    handleStationSort(stationSortState);
  }, [JSON.stringify(filteredStations), listView]);

  useEffect(() => {
    handleSort(projectSortState);
  }, [JSON.stringify(modalFiltered), listView]);
      
      
      
      
  // FUNCTIONS 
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
      const projectHeight = listView ? getResponsiveHeight(116) : getResponsiveHeight(154);
      const projectWidth = listView ? getResponsiveWidth(358) : getResponsiveWidth(171);
      const projectVerticalMargin = listView ? getResponsiveHeight(8) : getResponsiveHeight(10);
      const projectTotalVerticalMargin = projectVerticalMargin * 2;

      group.forEach((project, idx) => {
        expandable.push(
          <TouchableOpacity
            key={project.projectID}
            style={{
              marginVertical: projectVerticalMargin,
              height: projectHeight,
              width: projectWidth,
              marginRight:
                listView ? 0
                : idx % 2 === 0 ? getResponsiveWidth(15)
                : 0,
            }}
            onPress={() => {
              handleSelectedProject(project.projectID);
            }}
          >
            <View style={{ position: 'relative', zIndex: -1, pointerEvents: 'none' }}>
              <Project
                favorite={project.favorite}
                projObj={project}
                key={idx}
                projectName={project.projectName}
                projectID={project.projectID}
                showMore={false}
              />
            </View>
          </TouchableOpacity>
        );
      });
      const label =
        sortState === 'favorite' ?
          group[0][sortMap[sortState]] === true ?
            'Favorites'
          : 'Non-Favorites'
        : group[0][sortMap[sortState]];
      result.push(
        <>
          {!expantionMap.length ?
            <View
              key={`${idx}label`}
              style={{
                marginBottom: getResponsiveHeight(12),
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
                    dispatch(replaceFiltered(
                      expantionMap === label ? projects : (
                        modalFiltered.filter((project) => project[sortMap[sortState]] === label)
                      )
                    ));
                  }}
                >
                  <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: getResponsiveHeight(15) }}>
                    {expantionMap === label ? 'View Less' : 'View All'}
                  </Text>
                </TouchableOpacity>
              : null}
            </View>
          : null}
        </>
      );
      const expandedHeight =
        listView ?
          (projectHeight + projectTotalVerticalMargin) * expandable.length
        : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1);
      const collapsedHeight =
        listView ?
          (projectHeight + projectTotalVerticalMargin) * 10
        : (projectHeight + projectTotalVerticalMargin) * 5;
      result.push(
        <View
          key={result.length}
          style={{
            overflow: 'hidden',
            marginBottom: listView ? getResponsiveHeight(48) : getResponsiveHeight(44),
            height: expantionMap === label || expandable.length < 10 ? expandedHeight : collapsedHeight,
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent:
              expandable.length % 2 === 0 ? 'space-evenly'
              : listView ? 'space-evenly'
              : 'flex-start',
          }}
        >
          {expandable}
        </View>
      );
    }
    setRenderedProjects(result);
  };
  const renderStations = () => {
    return sortedStations
      .filter((project) => 
        (project.archived === undefined 
        || !project.archived) 
        &&  permissions[`${project.projectID}_view`]
        && modalAsset.numDirections === project.numDirections
        && project.oneOff !== true
      )
      .map((station, idx) => {
        let displayDate = '';
        const stationImages = images.filter((image) => image.stationID === station.stationID);
        const dates = stationImages.map((image) => image.date);
        let earliest = Infinity;
        for (const date of dates) {
          //const curDate = parseInt(date.replace(/-/g, ''));
          const curDate = date
          if (curDate < earliest) {
            earliest = curDate;
            displayDate = date;
          }
        }
        const projectHeight = listView ? getResponsiveHeight(116) : getResponsiveHeight(154);
        const projectWidth = listView ? getResponsiveWidth(358) : getResponsiveWidth(171);
        const projectVerticalMargin = listView ? getResponsiveHeight(8) : getResponsiveHeight(10);
        return (
          <Pressable
            onPress={() => setSelectedAsset(station)}
            key={idx}
            style={{
              borderRadius: 7,
              borderWidth: selectedAsset && selectedAsset.stationID === station.stationID ? 2.5 : 0,
              borderColor: '#76B1CC',
              marginVertical: projectVerticalMargin,
              height: projectHeight,
              width: projectWidth,
              marginRight:
                listView ? 0
                : idx % 2 === 0 ? getResponsiveWidth(15)
                : 0,
            }}
          >
            <View style={{ position: 'relative', zIndex: -1, pointerEvents: 'none' }}>
              <SubProject
                showMore={false}
                key={idx}
                subProjectID={station.stationID}
                idx={idx}
                subProjectName={station.stationName}
                projectName={
                  modalProjects.length && mergeProjectID ?
                    modalProjects.filter((project) => project.projectID === mergeProjectID)[0].projectName
                  : ''
                }
                info={`(${station.stationLat}), (${
                  station.stationLng
                })`}
                date={displayDate}
                creator={station.name}
                app='ecosnap'
              />
            </View>
          </Pressable>
        );
      });
  };
  
  // HANDLERS  
  const handleSendRequest = async () => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/create-request`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newProjectID: mergeProjectID,
        newAssetID: selectedAsset.stationID,
        projectID: projectID,
        assetID: modalAsset.stationID,
        assetName: modalAsset.stationName,
        newAssetName: selectedAsset.stationName,
        projectName: modalProjects.find((project) => project.projectID === mergeProjectID).projectName,
        destination: 'asset',
        userName: `${firstName} ${lastName}`,
        userEmail: userEmail,
        originalOrgCode: orgCode,
        originalOrgName: orgs.find((org) => org.orgCode === orgCode).orgName,
        newOrgCode: modalOrgCode,
        newOrgName: orgs.find((org) => org.orgCode === modalOrgCode).orgName,
      }),
    });
    if (data.ok) {
      await fillOrgInfo()
      await fillPermissionInfo()
      await fillRoleInfo()
      toggler(false);
      handleSelectedProject(projectID, false);
      dispatch(replacePopupMsg({ message: 'Merge request sent', success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: 'Merge request failed to send', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleOrgSwitch = async (orgCode) => {
    setModalOrgCode(orgCode);
    const projectsArr = await getProjects(orgCode);
    setModalProjects(projectsArr[0].projObj);
    setModalFiltered(projectsArr[0].projObj);
  };

  const handleSelectedProject = async (projectID, buffer = true) => {
    if (buffer) dispatch(startBuffering());
    setSearching(false);
    setMergeProjectID(projectID);
    await getProjectStations(projectID);
    if (buffer) dispatch(stopBuffering());
  };

  const handleBack = () => {
    if (mergeProjectID) {
      setMergeProjectID(null);
    } else {
      toggler(false);
      handleSelectedProject(projectID, false);
    }
  };

  const handleSort = async (sort) => {
    try {
      const newList =
        modalFiltered.length ?
          modalFiltered.filter(
            (project) =>
              (project.archived === undefined || !project.archived) &&
              permissions[`${project.projectID}_merge`]
          )
        : [];
      setProjectSortState(sort);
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
      setModalFiltered(newList);
      await renderProjects(newSorted, sort);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStationSort = async (sort) => {
    try {
      const newList = filteredStations.filter((project) => project.archived === undefined || !project.archived);
      setStationSortState(sort);
      switch (sort) {
        case 'name up':
          await newList.sort((a, b) => {
            if (!a.stationName) a.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.stationName) b.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.stationName.toLowerCase() < b.stationName.toLowerCase()) {
              if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
              if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
              return -1;
            }
            if (a.stationName.toLowerCase() > b.stationName.toLowerCase()) {
              if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
              if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
              return 1;
            }
            if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
            if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
            return 0;
          });
          break;
        case 'name down':
          await newList.sort((a, b) => {
            if (!a.stationName) a.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.stationName) b.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.stationName.toLowerCase() > b.stationName.toLowerCase()) {
              if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
              if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
              return -1;
            }
            if (a.stationName.toLowerCase() < b.stationName.toLowerCase()) {
              if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
              if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
              return 1;
            }
            if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
            if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
            return 0;
          });
          break;
        default:
          return;
      }
      setSortedStations(newList);
      setFilteredStations(newList);
    } catch (err) {
      console.error(err);
    }
  };
      
      
    return {
      projectSortState, setProjectSortState,
      stationSortState, setStationSortState,
      sortedProjects, setSortedProjects,
      sortedStations, setSortedStations,
      renderedProjects, setRenderedProjects,
      projectDropdown, setProjectDropdown,
      stationDropdown, setStationDropdown,
      orgDropdown, setOrgDropdown,
      expantionMap, setExpantionMap,
      mergeProjectID, setMergeProjectID,
      modalAsset, setModalAsset,
      selectedAsset, setSelectedAsset,
      modalProjects, setModalProjects,
      modalFiltered, setModalFiltered,
      modalOrgCode, setModalOrgCode,
      searching, setSearching,




      projectSortData,
      stationSortData,




      renderProjects,
      renderStations,




      handleSendRequest,
      handleOrgSwitch,
      handleSelectedProject,
      handleBack,
      handleSort,
      handleStationSort,
    }
  }
      
  export default useMergeAssetHelpers;