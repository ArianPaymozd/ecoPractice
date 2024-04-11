import React, { useCallback, useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { Dimensions, Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { checkOrg, getProjects } from '../helpers/fetchHelpers';
import Fuse from 'fuse.js';
import Projects from '../catalogPages/Projects';
import OrgSettings from '../catalogPages/OrgSettings';
import Alerts from '../catalogPages/Alerts';
import CreatePage from '../catalogPages/CreatePage';
import Settings from '../catalogPages/Settings';
import MainNav from '../components/MainNav';
import { gridArea } from '../../layoutHelpers';
import { useUniversalState } from '../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RefreshContainer from '../../RefreshContainer';

const Catalog = (props) => {
  const {
    setProjects,
    setFiltered,
    getProjectAAs,
    getProjectStations,
    orgCode,
    projectAAs,
    projectStations,
    orgs,
    showMainNav,
    setOrgCode,
    setOrgs,
    setFilteredAAs,
    showCreatePage,
    getOrgFolders,
    setHasRequest,
    searching,
  } = useGlobalState();
  const { userEmail, setProjectID, setLogo, isConnected, updateStations, projectID } = useUniversalState();

  const [refreshing, setRefreshing] = useState(false);
  const [showText, setShowText] = useState(false);
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('projects');

  useEffect(() => {
    if (!isConnected && omnibarSelectionState !== 'projects') {
      setOmnibarSelectionState('projects');
    }
  }, [isConnected]);

  const fillProjects = async () => {
    if (isConnected) {
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      const projectsArr = await getProjects(orgCode);
      setProjects(projectsArr[0].projObj);
      setFiltered(projectsArr[0].projObj);
    } else {
      const projectsArr = JSON.parse(await AsyncStorage.getItem('offlineData')).projects
      setProjects(projectsArr);
      setFiltered(projectsArr);
    }
  };

  const handleRefresh = async () => {
    if (isConnected) {
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode)
    }
    await fillProjects();
    if (projectID && projectID.length) {
      await updateStations();
    }
  }

  const onRefresh = useCallback(async () => {
    handleRefresh()
  }, [userEmail]);
  const fuseOptions = {
    // isCaseSensitive: false,
    // includeScore: false,
    // shouldSort: true,
    // includeMatches: false,
    // findAllMatches: false,
    // minMatchCharLength: 1,
    // location: 0,
    // threshold: 0.6,
    // distance: 100,
    // useExtendedSearch: false,
    // ignoreLocation: false,
    // ignoreFieldNorm: false,
    // fieldNormWeight: 1,
    keys: ['projectName', 'aaName', 'stationName'],
  };

  const fuseAA = new Fuse(projectAAs, fuseOptions);
  const fuseStation = new Fuse(projectStations, fuseOptions);

  const handleSelectedProject = async (projectID, idx) => {
    setProjectID(projectID);
    try {
      await getProjectStations(projectID);
    } catch (error) {
      console.log(error);
    }
    try {
      await getProjectAAs(projectID);
    } catch (error) {
      console.log(error);
    }
    // try {
    //   await getProjectDocs(projectID)
    // } catch (error) {
    //   console.log(error)
    // }
  };


  const handleAASearch = (name) => {
    const result = fuseAA.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredAAs(name.length ? newFiltered : projectAAs);
    setAASearch(name);
  };

  // const handleStationSearch = (name) => {
  //   const result = fuseStation.search(name)
  //   const newFiltered = []
  //   for (const item of result) {
  //     newFiltered.push(item.item)
  //   }
  //   setFilteredStations(name.length ? newFiltered : projectStations)
  //   setStationSearch(name)
  // }
  // const AnimatedText = animated(Text)

  // const renderFavorites = () => {
  //   const chunkSize = 2;

  //   const chunks = [];
  //   const favorites = filtered.filter(proj => proj.favorite)

  //   return favorites.map((project, idx) => {
  //     let rowStart = (Math.floor(idx / 2) * 7) + Math.floor(idx / 2)
  //     const colStart = idx % 2 === 0 ? 1 : 5
  //     let rowEnd = (Math.floor(idx / 2) * 7 + 7) + Math.floor(idx / 2)
  //     const colEnd = idx % 2 === 0 ? 4 : 8
  //     return (
  //         <View style={{...gridArea(40, 9, [rowStart + 3, colStart, rowEnd + 3, colEnd])}}>
  //           <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
  //         </View>
  //     )
  //   })
  // }

  const renderPage = () => {
    switch (omnibarSelectionState) {
      case 'projects':
        return <Projects setOmnibarSelectionState={setOmnibarSelectionState} />;
      case 'org':
        return <OrgSettings />;
      case 'alerts':
        return <Alerts />;
      case 'settings':
        return <Settings />;
    }
  };

  useEffect(() => {
    fillProjects();
    getOrgFolders(orgCode);
  }, [orgCode]);

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;
  return (
    <RefreshContainer onRefresh={handleRefresh}>
        <View style={{ height: deviceHeight, width: deviceWidth }}>
          {renderPage()}
          {showCreatePage ?
            <CreatePage />
          : null}
          {showMainNav ?
            <MainNav setOmnibarSelectionState={setOmnibarSelectionState} omnibarSelectionState={omnibarSelectionState} />
          : null}
        </View>
    </RefreshContainer>
  );
};

export default Catalog;
