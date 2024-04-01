
import AsyncStorage from '@react-native-async-storage/async-storage';
import { falsyAAObject, falsyObject } from './falsyObjects';
import {
  checkOrg,
  createAA,
  createAAObject,
  createDoc,
  createOrgInvite,
  createProject,
  createStation,
  createStationObject,
  getProjects,
} from './fetchHelpers';

export const fillProjects = async (
  isConnected,
  setLogo,
  setProjects,
  setFiltered,
  setProjectID,
  orgCode,
  handleSelectedProject,
  userEmail,
  setOrgCode,
  setOrgs,
  orgs,
  select = false
) => {
  if (isConnected) {
    await checkOrg(setLogo, userEmail, setOrgCode, setOrgs);
    const projectsArr = await getProjects(orgCode);
    setProjects(projectsArr[0].projObj);
    setFiltered(projectsArr[0].projObj);
    select && projectsArr[0].projObj.length && setProjectID(projectsArr[0].projObj[0].projectID);
    if (select) {
      handleSelectedProject(projectsArr[0].projObj.length ? projectsArr[0].projObj[0].projectID : 'sd', 0);
    }
  } else {
    const projectsArr = JSON.parse(await AsyncStorage.getItem('offlineData')).projects
    setProjects(projectsArr);
    setFiltered(projectsArr);
    select && projectsArr.length && setProjectID(projectsArr[0].projectID);
    if (select) {
      handleSelectedProject(projectsArr.length ? projectsArr[0].projectID : 'sd', 0);
    }
  }
};

export const handleSearch = (search, setFiltered, filtered, projects) => {
  if (search.length <= 0) {
    setFiltered(projects);
  } else {
    const newFiltered = filtered.filter((name) => name.startsWith(search));
    setFiltered(newFiltered);
  }
};

export const handleCreateProject = async (
  newProjectName,
  setShowCreatePage,
  setProjects,
  setFiltered,
  setProjectID,
  orgCode,
  newClient,
  newNumber,
  folder
) => {
  falsyObject.projectName = newProjectName;
  falsyObject.folder = folder;
  falsyObject.projectID = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
  falsyObject.orgCode = orgCode;
  falsyObject.projectClient = newClient;
  falsyObject.projectNumber = newNumber;

  try {
    // await createAAObject(falsyObject.projectID);
    await createStationObject(falsyObject.projectID);
    await createProject(falsyObject, orgCode);
    const projects = await getProjects(orgCode);
    // setShowCreatePage(false);
    setProjects(projects[0].projObj);
    setFiltered(projects[0].projObj);

    if (projects[0].projObj.length <= 1) {
      setProjectID(projects[0].projObj[0].projectID);
    }
  } catch (error) {
    console.log('An error occurred in one of the async/await calls.');
  }
};

const createDate = async () => {};

export const handleCreateAA = async (
  aaName,
  projectID,
  setShowCreatePage,
  getProjectAAs,
  setSelectedApp,
  bilogistEmail,
  biologistFirstName,
  bilogistLastName
) => {
  const dateA = new Date();
  const year = dateA.getFullYear();
  const month = dateA.getMonth();
  const day = dateA.getDate();
  falsyAAObject.date = `${year}-${month + 1 < 10 ? 0 : ''}${month + 1}-${day < 10 ? 0 : ''}${day}`;
  falsyAAObject.aaID = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
  falsyAAObject.aaName = aaName;
  console.log(falsyAAObject.aaName, 'ADSASDASDDAS NAME');
  falsyAAObject.biologists = [{ userEmail: bilogistEmail, name: `${biologistFirstName} ${bilogistLastName}` }];
  falsyAAObject.leadBiologist = { userEmail: bilogistEmail, name: `${biologistFirstName} ${bilogistLastName}` };
  await createAA(falsyAAObject, projectID);
  setShowCreatePage('');
  getProjectAAs(projectID);
  setSelectedApp('ecosphere');
};

export const handleCreateStation = async (
  stationName,
  projectID,
  setShowCreatePage,
  getProjectStations,
  setSelectedApp,
  projectName,
  creator
) => {
  const ID = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
  await createStation(projectID, ID, stationName, projectName, creator);
  //setShowCreatePage("");
  getProjectStations(projectID);
  setSelectedApp('ecosnap');
};

export const handleCreateDoc = async (docName, projectID, setShowCreatePage, getProjectDocs, setSelectedApp) => {
  await createDoc(projectID, docName);
  setShowCreatePage('');
  getProjectDocs(projectID);
  setSelectedApp('ecosphere');
};

export const handleSendInvite = async (recipientEmail, orgCode) => {
  await createOrgInvite(recipientEmail, orgCode);
};
