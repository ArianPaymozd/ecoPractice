import React, { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { Dimensions, View } from 'react-native';
import { checkOrg, getProjects } from '../helpers/fetchHelpers';
import Projects from '../catalogPages/Projects';
import OrgSettings from '../catalogPages/OrgSettings';
import Alerts from '../catalogPages/Alerts';
import CreatePage from '../catalogPages/CreatePage';
import Settings from '../catalogPages/Settings';
import MainNav from '../components/MainNav';
import { useUniversalState } from '../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RefreshContainer from '../../RefreshContainer';

const Catalog = () => {
  const {
    getProjectStations,
    showMainNav,
    showCreatePage,
    getOrgFolders,
    setHasRequest,
  } = useGlobalState();
  const {
    setOrgCode,
    setOrgs,
    orgCode,
    setProjects,
    setFiltered,
    userEmail, 
    setLogo, 
    isConnected, 
    projectID 
  } = useUniversalState();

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
      await getProjectStations(projectID)
    }
  }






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
