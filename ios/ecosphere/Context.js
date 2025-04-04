import React, { useContext, useEffect, useState } from 'react';
import { checkOrg, getAAs, getDocs, getFolders, getProjects, updateLastOrg } from './helpers/fetchHelpers';
import { Dimensions } from 'react-native';
import { useUniversalState } from '../Context';
import Config from '../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useInfoHelpers from '../useFetchHelpers';
import * as Device from "expo-device"
import { replaceOrgJoined } from '../slices/orgDataSlice';
import { useDispatch } from 'react-redux';
import { replacePermissions } from '../slices/permissionsSlice';
import { replaceFiltered, replaceForms, replaceProjectName, replaceProjects, replaceSurveys } from '../slices/globalDataSlice';
import { useUserControlers } from './LocalData/controllers/userController';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const {
    projectID,
    orgJoined,
    userEmail,
    orgCode,
    orgs,
    projects,
    updateStations,
    forms,
    surveys,
    isConnected,
    inviteOrgCode,
  } = useUniversalState();
  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()

  const {
    updateLastOrgHelper
  } = useUserControlers()

  const dispatch = useDispatch();

  const [pageState, setPageState] = useState(0);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [listView, setListView] = useState(Device.deviceType !== 2);
  const [authState, setAuthState] = useState('');
  const [assigned, setAssigned] = useState([]);
  const [showCreatePage, setShowCreatePage] = useState(false);
  const [projectAAs, setProjectAAs] = useState([]);
  const [filteredAAs, setFilteredAAs] = useState([]);
  const [folders, setFolders] = useState([]);
  const [projectStations, setProjectStations] = useState([]);
  const [filteredStations, setFilteredStations] = useState([]);
  const [projectDocs, setProjectDocs] = useState([]);
  const [projectSurveys, setProjectSurveys] = useState([]);
  const [filteredSurveys, setFilteredSurveys] = useState([]);
  const [filteredDocs, setFilteredDocs] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [showAddAssetState, setShowAddAssetState] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalProjectID, setModalProjectID] = useState('');
  const [hasRequest, setHasRequest] = useState(false);
  const [accountDisabled, setAccountDisabled] = useState(false);
  const [searching, setSearching] = useState(false);
  const [populateCreatePage, setPopulateCreatePage] = useState(false);
  const [showMainNav, setShowMainNav] = useState(true);
  const [showLicensePage, setShowLicensePage] = useState(false);
  const [showStripe, setShowStripe] = useState(false);
  const [lastOmnibarState, setLastOmnibarState] = useState('projects');
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('projects');

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;

  const getProjectAAs = async (projectID) => {
    const aas = await getAAs(projectID);
    setProjectAAs(aas.length ? aas[0].projObj : []);
    setFilteredAAs(aas.length ? aas[0].projObj : []);
  };

  const getProjectStations = async (projectID) => {
    const {stations} = await updateStations(projectID);
    const newList = [...stations];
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
    setProjectStations(stations.length ? newList : []);
    setFilteredStations(stations.length ? newList : []);

    if (stations.length) {
      return newList;
    }
  };

  const getProjectDocs = async (passedProjectID = projectID) => {
    const docs = await getDocs(orgCode);
    const projectDocs = docs.filter((doc) => doc.projectID === passedProjectID && doc.orgCode === orgCode);
    const data = await fetch(`${Config.ECODOCS_SERVER}/api/surveys/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          projectID: passedProjectID,
        }
      ),
    });
    const surveysJson = await data.json()
    setProjectDocs(projectDocs);
    setProjectSurveys(surveysJson)
    dispatch(replaceSurveys(surveysJson));
    dispatch(replaceForms(docs));
    setFilteredDocs(projectDocs);
    setFilteredSurveys(surveysJson);

    return projectDocs;
  };

  const getOrgFolders = async (orgCode) => {
    const folders = await getFolders(orgCode);
    setFolders(folders.length ? folders : []);
  };

  useEffect(() => {
    if (!projectID.length) return;
    const projectName = projects.filter((project) => project.projectID === projectID)[0].projectName;
    dispatch(replaceProjectName(projectName));
  }, [projectID]);

  useEffect(() => {
    if (orgs.length && orgCode.length) {
      const org = orgs.filter((org) => org.orgCode === orgCode)[0];
      org && org.assigned && setAssigned(org.assigned);
    }
  }, [orgCode, JSON.stringify(orgs)]);


  useEffect(() => {
    if (forms && forms.length && projectID) {
      const newProjectDocs = forms.filter((doc) => doc.projectID === projectID);
      setProjectDocs(newProjectDocs);
      setFilteredDocs(newProjectDocs);
    }
    if (surveys && surveys.length && projectID) {
      const newProjectDocs = surveys.filter((doc) => doc.projectID === projectID);
      setProjectSurveys(newProjectDocs);
      setFilteredSurveys(newProjectDocs);
    }
  }, [JSON.stringify(forms), JSON.stringify(surveys)]);

  const handleOrgJoined = async () => {

    await updateLastOrgHelper(userEmail, inviteOrgCode);
    await updateLastOrg(userEmail, inviteOrgCode);
    await fillOrgInfo();
    await fillRoleInfo(inviteOrgCode);
    if (isConnected) {
      await getOrgFolders(inviteOrgCode);
      const projectsArr = await getProjects(inviteOrgCode);
      dispatch(replaceProjects(projectsArr));
      dispatch(replaceFiltered(projectsArr));
      await fillPermissionInfo();
    } else {
      if (await AsyncStorage.getItem('offlineData')) {
        const projectsArr = JSON.parse(await AsyncStorage.getItem('offlineData')).projects;
        const offlinePermissions = JSON.parse(await AsyncStorage.getItem('offlineData')).permissions;
        dispatch(replacePermissions(offlinePermissions));
        dispatch(replaceProjects(projectsArr));
        dispatch(replaceFiltered(projectsArr));
      }
    }
    dispatch(replaceOrgJoined(false));
  }

  useEffect(() => {
    if (orgJoined) {
      handleOrgJoined();
    }
  }, [orgJoined]);

  return (
    <GlobalContext.Provider
      value={{
        authState,
        password,
        confirmPassword,
        pageState,
        showCreatePage,
        projectAAs,
        projectStations,
        projectDocs,
        selectedApp,
        filteredAAs,
        filteredStations,
        filteredDocs,
        deviceHeight,
        deviceWidth,
        showAddAssetState,
        isModalVisible,
        modalProjectID,
        hasRequest,
        accountDisabled,
        folders,
        searching,
        populateCreatePage,
        showMainNav,
        listView,
        assigned,
        showLicensePage,
        showStripe,
        projectSurveys, 
        filteredSurveys,
        lastOmnibarState,
        omnibarSelectionState,
        setOmnibarSelectionState,
        setLastOmnibarState,
        setFilteredSurveys,
        setProjectSurveys,
        setShowStripe,
        setShowLicensePage,
        setAssigned,
        setListView,
        setShowMainNav,
        setPopulateCreatePage,
        setSearching,
        getOrgFolders,
        setFolders,
        setHasRequest,
        setAccountDisabled,
        setModalProjectID,
        setIsModalVisible,
        setShowAddAssetState,
        setFilteredDocs,
        setFilteredAAs,
        setFilteredStations,
        setSelectedApp,
        setProjectAAs,
        setProjectStations,
        setProjectDocs,
        setShowCreatePage,
        setAuthState,
        setConfirmPassword,
        setPassword,
        setPageState,
        getProjectAAs,
        getProjectStations,
        getProjectDocs,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
