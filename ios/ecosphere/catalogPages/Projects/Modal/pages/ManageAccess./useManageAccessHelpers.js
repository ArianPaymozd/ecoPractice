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
    setProjects, 
    projects 
  } = useUniversalState();

      
      
      
      
  // STATE VALUES
  const [assigned, setAssigned] = useState([]);
  const [unassigned, setUnassigned] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searching, setSearching] = useState(false);
  const [search, setSearch] = useState('');
  const [searchFocusState, setSearchFocusState] = useState(false);
  const [selectedMember, setSelectedMember] = useState({});
  const [showMemberControl, setShowMemberControl] = useState(false);
  const [deleting, setDeleting] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const fuseOptions = {
    keys: ['email', 'name'],
  };

  const fuseMembers = new Fuse(unassigned, fuseOptions);
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    const newUnassigned = [];
    const users = orgs.find((org) => org.orgCode === orgCode).userList;
    const projectUsers = projects.find((project) => project.projectID === modalProjectID).users;
    for (const user of users) {
      if (!projectUsers.some((i) => i.email === user.email)) {
        newUnassigned.push(user);
      }
    }
    fuseMembers.setCollection(newUnassigned);
    setFiltered(newUnassigned);
    setUnassigned(newUnassigned);
    setAssigned(projectUsers);
    if (selectedMember) {
      setSelectedMember(projectUsers.find((i) => i.email === selectedMember.email));
    }
  }, [JSON.stringify(projects.find((project) => project.projectID === modalProjectID).users)]);
      
      
      
      
  // FUNCTIONS
        
      
      
      
      
  // HANDLERS
  const handleMemberSearch = (name) => {
    const result = fuseMembers.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFiltered(newFiltered);
    setSearch(name);
  };

  const handleUpdatePermissions = async (email, key, status) => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/update-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        key: key,
        value: status,
        email: email,
        projectID: modalProjectID,
      }),
    });
    const projects = await getProjects(orgCode);
    projects[0].projObj && setProjects(projects[0].projObj);
  };

  const handleRemove = async (email) => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/remove-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: selectedMember.email,
        projectID: modalProjectID,
      }),
    });
    const projects = await getProjects(orgCode);
    projects[0].projObj && setProjects(projects[0].projObj);
    setDeleting(false);
    setSelectedMember({});
  };

  const handleAdd = async (email, name) => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/add-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        name: name,
        projectID: modalProjectID,
      }),
    });
    const projects = await getProjects(orgCode);
    projects[0].projObj && setProjects(projects[0].projObj);
  };

      
      
    return {
      assigned, setAssigned,
      unassigned, setUnassigned,
      filtered, setFiltered,
      searching, setSearching,
      search, setSearch,
      searchFocusState, setSearchFocusState,
      selectedMember, setSelectedMember,
      showMemberControl, setShowMemberControl,
      deleting, setDeleting,




      fuseOptions,
      fuseMembers,




      handleMemberSearch,
      handleUpdatePermissions,
      handleRemove,
      handleAdd,
    }
  }
      
  export default useManageAccessHelpers;