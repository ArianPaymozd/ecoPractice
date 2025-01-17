import { Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../Context';
import { useGlobalState } from '../../../../../Context';
import { useEffect, useState } from 'react';
import Project from '../../../../../components/Project';
import Picker from '../../../../../../universalComponents/Picker';
import Config from '../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg, getProjects } from '../../../../../helpers/fetchHelpers';
import useInfoHelpers from '../../../../../../useFetchHelpers';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../../../../slices/globalValuesSlice';
import { replaceFiltered } from '../../../../../../slices/globalDataSlice';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;


const useCopyAssetHelpers = (toggler) => {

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
    permissions
  } = useUniversalState();

  const { 
    listView, 
    setListView, 
    modalProjectID, 
    projectStations, 
    setHasRequest 
  } = useGlobalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()
      
  const dispatch = useDispatch();
      
      
  // STATE VALUES
  const [projectSortState, setProjectSortState] = useState('number');
  const [sortedProjects, setSortedProjects] = useState([]);
  const [renderedProjects, setRenderedProjects] = useState([]);
  const [projectDropdown, setProjectDropdown] = useState(false);
  const [orgDropdown, setOrgDropdown] = useState(false);
  const [expantionMap, setExpantionMap] = useState('');
  const [mergeProjectID, setMergeProjectID] = useState(null);
  const [modalAsset, setModalAsset] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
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
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    handleSort('number');
    setModalAsset(projectStations.find((project) => project.stationID === modalProjectID));
  }, []);

  useEffect(() => {
    handleSort(projectSortState);
  }, [JSON.stringify(modalFiltered), selectedProject, listView]);
      
      
      
      
  // FUNCTIONS

  const renderProjects = async (sortedProjects, sortState, listViewVal = listView) => {
    let result = [];
    let expantions = {};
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
      const projectHeight = listViewVal ? getResponsiveHeight(116) : getResponsiveHeight(154);
      const projectWidth = listViewVal ? getResponsiveWidth(358) : getResponsiveWidth(171);
      const projectVerticalMargin = listViewVal ? getResponsiveHeight(8) : getResponsiveHeight(10);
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
                listViewVal ? 0
                : idx % 2 === 0 ? getResponsiveWidth(15)
                : 0,
              borderRadius: 7,
              borderWidth: selectedProject && selectedProject === project.projectID ? 2.5 : 0,
              borderColor: '#76B1CC',
            }}
            onPress={() => {
              setSelectedProject(project.projectID);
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
        listViewVal ?
          (projectHeight + projectTotalVerticalMargin) * expandable.length
        : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1);
      const collapsedHeight =
        listViewVal ?
          (projectHeight + projectTotalVerticalMargin) * 10
        : (projectHeight + projectTotalVerticalMargin) * 5;
      result.push(
        <View
          key={result.length}
          style={{
            overflow: 'hidden',
            marginBottom: listViewVal ? getResponsiveHeight(48) : getResponsiveHeight(44),
            height: expantionMap === label || expandable.length < 10 ? expandedHeight : collapsedHeight,
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent:
              expandable.length % 2 === 0 ? 'space-evenly'
              : listViewVal ? 'space-evenly'
              : 'flex-start',
          }}
        >
          {expandable}
        </View>
      );
    }
    setRenderedProjects(result);
  };
        
      
      
      
      
  // HANDLERS
  const handleSendRequest = async () => {
    const projectStations = await fetch(`${Config.ECOSNAP_SERVER}/api/station/get-stations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: selectedProject,
      }),
    });
    const {stations} = await projectStations.json();
    if (stations.some((station) => station.stationName === modalAsset.stationName)) {
      dispatch(replacePopupMsg({ message: 'An asset with this name already exists in the project', success: false }));
      dispatch(triggerPopupMsgClear());
      return;
    }
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/create-request`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newProjectID: selectedProject,
        newAssetID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
        projectID: projectID,
        assetID: modalAsset.stationID,
        assetName: modalAsset.stationName,
        projectName: modalProjects.find((i) => i.projectID === selectedProject).projectName,
        destination: 'project',
        userName: `${firstName} ${lastName}`,
        userEmail: userEmail,
        originalOrgCode: orgCode,
        originalOrgName: orgs.find((org) => org.orgCode === orgCode).orgName,
        newOrgCode: modalOrgCode,
        newOrgName: orgs.find((org) => org.orgCode === modalOrgCode).orgName,
      }),
    });
    if (data.ok) {
      toggler(false);
      dispatch(replacePopupMsg({ message: 'Copy request sent', success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: 'Copy request failed to send', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleOrgSwitch = async (orgCode) => {
    setModalOrgCode(orgCode);
    const projectsArr = await getProjects(orgCode);
    setModalProjects(projectsArr[0].projObj);
    setModalFiltered(projectsArr[0].projObj);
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
      renderProjects(newSorted, sort);
    } catch (err) {
      console.error(err);
    }
  };

      
      
    return {
      projectSortState, setProjectSortState,
      sortedProjects, setSortedProjects,
      renderedProjects, setRenderedProjects,
      projectDropdown, setProjectDropdown,
      orgDropdown, setOrgDropdown,
      expantionMap, setExpantionMap,
      mergeProjectID, setMergeProjectID,
      modalAsset, setModalAsset,
      selectedProject, setSelectedProject,
      modalProjects, setModalProjects,
      modalFiltered, setModalFiltered,
      modalOrgCode, setModalOrgCode,
      searching, setSearching,




      projectSortData,



      renderProjects,




      handleSendRequest,
      handleOrgSwitch,
      handleSort,
    }
  }
      
  export default useCopyAssetHelpers;