import { useEffect, useState } from 'react';
import { useGlobalState } from '../../Context';
import { checkOrg, getPermissions, getProjects } from '../../helpers/fetchHelpers';
import { useUniversalState } from '../../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';


const useCatalogHelpers = () => {

  // CONTEXT VALUES
  const { 
    getProjectStations, 
    getOrgFolders, 
    setHasRequest,
    setPermissions,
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
    getOrgFolders(orgCode);
  }, [orgCode]);
      
      
      
      
  // FUNCTIONS
  const fillProjects = async () => {
    if (isConnected) {
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      const projectsArr = await getProjects(orgCode);
      const permissions = await getPermissions(userEmail);
      setPermissions(permissions);
      setProjects(projectsArr[0].projObj);
      setFiltered(projectsArr[0].projObj);
    } else {
      const projectsArr = JSON.parse(await AsyncStorage.getItem('offlineData')).projects;
      setProjects(projectsArr);
      setFiltered(projectsArr);
    }
  };
        
      
      
      
      
  // HANDLERS
  const handleRefresh = async () => {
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