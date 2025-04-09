import { useEffect, useState } from 'react';
import { useGlobalState } from '../../Context';
import { checkOrg, getPermissions, getProjects } from '../../helpers/fetchHelpers';
import { useUniversalState } from '../../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useInfoHelpers from '../../../useFetchHelpers.js';
import { replacePermissions } from '../../../slices/permissionsSlice.js';
import { replaceFiltered, replaceProjects } from '../../../slices/globalDataSlice.js';
import { useDispatch } from 'react-redux';
import { replaceProjectsModel } from '../../LocalData/sphereSlice.js';


const useCatalogHelpers = () => {

  // CONTEXT VALUES
  const { 
    getProjectStations, 
    getOrgFolders, 
    setHasRequest,
    omnibarSelectionState,
    setOmnibarSelectionState,
  } = useGlobalState();

  const { 
    orgCode, 
    projects,
    userEmail, 
    isConnected, 
    projectID,
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()
      
  const dispatch = useDispatch();
      
      
      
  // STATE VALUES
      
  
      
      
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
    // if (isConnected) {
      await getOrgFolders(orgCode);
      const projectsArr = await getProjects(orgCode);
      dispatch(replaceProjects(projectsArr));
      dispatch(replaceFiltered(projectsArr));
      await fillPermissionInfo();
    // } else {
    //   if (await AsyncStorage.getItem('offlineData')) {
    //     const projectsArr = JSON.parse(await AsyncStorage.getItem('offlineData')).projects;
    //     const offlinePermissions = JSON.parse(await AsyncStorage.getItem('offlineData')).permissions;
    //     dispatch(replacePermissions(offlinePermissions));
    //     dispatch(replaceProjects(projectsArr));
    //     dispatch(replaceFiltered(projectsArr));
    //   }
    // }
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