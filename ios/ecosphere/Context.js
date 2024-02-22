import React, { useContext, useEffect, useRef, useState } from 'react';
import { checkOrg, getAAs, getDocs, getFolders, getStations } from './helpers/fetchHelpers';
import { Dimensions } from 'react-native';
import { useUniversalState } from '../Context';

const GlobalContext = React.createContext();

export function useGlobalState() {
  return useContext(GlobalContext);
}

export function ContextProvider({ children }) {
  const { setProjectName, projectID, orgJoined, setOrgJoined, setLogo, userEmail } = useUniversalState();
  const [pageState, setPageState] = useState(0);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [listView, setListView] = useState(true);
  const [authState, setAuthState] = useState('');
  const [orgCode, setOrgCode] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgTier, setOrgTier] = useState(0);
  const [orgs, setOrgs] = useState([]);
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [assigned, setAssigned] = useState([]);
  const [showCreatePage, setShowCreatePage] = useState(false);
  const [projectAAs, setProjectAAs] = useState([]);
  const [filteredAAs, setFilteredAAs] = useState([]);
  const [folders, setFolders] = useState([]);
  const [projectStations, setProjectStations] = useState([]);
  const [filteredStations, setFilteredStations] = useState([]);
  const [projectDocs, setProjectDocs] = useState([]);
  const [filteredDocs, setFilteredDocs] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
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

  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;

  const getProjectAAs = async (projectID) => {
    const aas = await getAAs(projectID);
    setProjectAAs(aas.length ? aas[0].projObj : []);
    setFilteredAAs(aas.length ? aas[0].projObj : []);
  };

  const getProjectStations = async (projectID) => {
    const stations = await getStations(projectID);
    const newList = stations[0].projObj;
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
  };

  const getProjectDocs = async (projectID) => {
    const docs = await getDocs(projectID);
    setProjectDocs(docs.length ? docs : []);
    setFilteredDocs(docs.length ? docs : []);
  };

  const getOrgFolders = async (orgCode) => {
    const folders = await getFolders(orgCode);
    setFolders(folders.length ? folders[0].folders : []);
  };
  useEffect(() => {
    if (!projectID.length) return;
    const projectName = projects.filter((project) => project.projectID === projectID)[0].projectName;
    setProjectName(projectName);
  }, [projectID]);

  useEffect(() => {
    if (orgs.length && orgCode.length) {
      const org = orgs.filter((org) => org.orgCode === orgCode)[0];
      org && org.assigned && setAssigned(org.assigned);
    }
  }, [orgCode, JSON.stringify(orgs)]);
  
  useEffect(() => {
    if (orgJoined) {
      setOrgJoined(false);
      checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
    }
  }, [orgJoined])

  return (
    <GlobalContext.Provider
      value={{
        authState,
        password,
        confirmPassword,
        pageState,
        projects,
        filtered,
        showCreatePage,
        projectAAs,
        projectStations,
        projectDocs,
        selectedApp,
        orgCode,
        orgName,
        orgTier,
        orgs,
        firstName,
        lastName,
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
        setFirstName,
        setLastName,
        setOrgs,
        setOrgTier,
        setOrgName,
        setOrgCode,
        setSelectedApp,
        setProjectAAs,
        setProjectStations,
        setProjectDocs,
        setShowCreatePage,
        setFiltered,
        setProjects,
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
