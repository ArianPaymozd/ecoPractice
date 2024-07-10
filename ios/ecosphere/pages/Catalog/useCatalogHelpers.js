import { useEffect, useState } from 'react';
import { useGlobalState } from '../../Context';
import { checkOrg, getPermissions, getProjects } from '../../helpers/fetchHelpers';
import { useUniversalState } from '../../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useInfoHelpers from '../../../useFetchHelpers.js';


const useCatalogHelpers = () => {

  // CONTEXT VALUES
  const { 
    getProjectStations, 
    getOrgFolders, 
    setHasRequest,
  } = useGlobalState();

  const { 
    setOrgCode, 
    setOrgs, 
    orgCode, 
    setProjects, 
    projects,
    setFiltered, 
    userEmail, 
    setLogo, 
    isConnected, 
    projectID,
    setPermissions,
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()
      
      
      
      
  // STATE VALUES
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('projects');
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    if (!isConnected && omnibarSelectionState !== 'projects') {
      setOmnibarSelectionState('projects');
    }
  }, [isConnected]);
  
  useEffect(() => {
    fillProjects();
  }, [orgCode]);

      
  // FUNCTIONS
  const fillProjects = async () => {
    if (isConnected) {
      await getOrgFolders(orgCode);
      const projectsArr = await getProjects(orgCode);
      setProjects(projectsArr);
      setFiltered(projectsArr);
      await fillPermissionInfo();
    } else {
      if (await AsyncStorage.getItem('offlineData')) {
        const projectsArr = JSON.parse(await AsyncStorage.getItem('offlineData')).projects;
        const offlinePermissions = JSON.parse(await AsyncStorage.getItem('offlineData')).permissions;
        setPermissions(offlinePermissions);
        setProjects(projectsArr);
        setFiltered(projectsArr);
      }
    }
  };
        
      
      
      
      
  // HANDLERS
  const handleRefresh = async () => {
    await fillOrgInfo();
    await fillRoleInfo();
    await fillProjects();
    if (projectID && projectID.length) {
      await getProjectStations(projectID);
    }
  };
      
      
  return {
    omnibarSelectionState, setOmnibarSelectionState,
    fillProjects,
    handleRefresh,
  }
}
    
export default useCatalogHelpers;