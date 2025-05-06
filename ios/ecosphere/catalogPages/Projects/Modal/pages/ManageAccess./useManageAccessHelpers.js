import { useEffect, useState } from 'react';
import { useGlobalState } from '../../../../../Context';
import { gridArea } from '../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../Context';
import { Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../assets/icons/EcoSearch.svg';
import EcoManageSettings from '../../../../../assets/icons/EcoManageSettings.svg';
import EcoRemove from '../../../../../assets/icons/EcoRemove.svg';
import EcoGiveAccess from '../../../../../assets/icons/EcoGiveAccess.svg';
import Fuse from 'fuse.js';
import Config from '../../../../../../Config';
import { getProjects } from '../../../../../helpers/fetchHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import useInfoHelpers from '../../../../../../useFetchHelpers';
import { addUserToProjectController, getProjectUsersController, updateProjectUserController } from '../../../../../LocalData/controllers/permissionsControllers';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;


const useManageAccessHelpers = () => {

  // CONTEXT VALUES
  const { 
    modalProjectID
  } = useGlobalState();
  const { 
    orgs, 
    orgCode, 
    getResponsiveHeight, 
    getResponsiveWidth, 
    projects, 
    roles,
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()

      
      
      
      
  // STATE VALUES
  const [assigned, setAssigned] = useState([]);
  const [selectedMember, setSelectedMember] = useState({});
  const [showMemberControl, setShowMemberControl] = useState(false);
  const [deleting, setDeleting] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    fillUsers()
  }, []);
      
      
      
      
  // FUNCTIONS

  const fillUsers = async () => {
    // const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/get-users`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     projectID: modalProjectID,
    //   }),
    // });
    // const dataJson = await data.json();
    const dataJson = await getProjectUsersController({
      projectID: modalProjectID,
    })
    const assignedUsers = dataJson.map((i) => {
      const role = roles.find((j) => j.email === i.email);
      return {
        ...i,
        role: role.role,
      }
    });
    setAssigned(assignedUsers);
    if (selectedMember) {
      setSelectedMember(assignedUsers.find((i) => i.email === selectedMember.email));
    }
  }
        
      
      
      
      
  // HANDLERS

  const handleUpdatePermissions = async (email, key, status) => {
    // await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/update-user`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     key: key,
    //     value: status,
    //     email: email,
    //     projectID: modalProjectID,
    //   }),
    // });
    await updateProjectUserController({
      key: key,
      value: status,
      email: email,
      projectID: modalProjectID,
    })
    await fillPermissionInfo();
    await fillUsers();
  };


  const handleAdd = async (email, name) => {
    // const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/add-user`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     email: email,
    //     name: name,
    //     projectID: modalProjectID,
    //   }),
    // });
    await addUserToProjectController({
      email: email,
      name: name,
      projectID: modalProjectID,
    })
    await fillUsers();
  };

      
      
    return {
      assigned, setAssigned,
      selectedMember, setSelectedMember,
      showMemberControl, setShowMemberControl,
      deleting, setDeleting,




      handleUpdatePermissions,
      handleAdd,
    }
  }
      
  export default useManageAccessHelpers;