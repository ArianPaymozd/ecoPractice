import { createPredefinedPathsOnAWs } from "./awsHelpers";
import { falsyAAObject, falsyObject } from "./falsyObjects";
import { checkOrg, createAA, createAAObject, createDoc, createOrgInvite, createProject, createStation, createStationObject, getProjects } from "./fetchHelpers";

export const fillProjects = async (setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs, select=false,) => {
  await checkOrg(userEmail, setOrgCode, setOrgs)
    const projectsArr = await getProjects(orgCode)
    setProjects(projectsArr[0].projObj);
    setFiltered(projectsArr[0].projObj);
    setLicense(orgs.filter(org => org.orgCode === orgCode)[0].assigned)
    select && projectsArr[0].projObj.length && setProjectID(projectsArr[0].projObj[0].projectID)
    if (select) {handleSelectedProject(projectsArr[0].projObj.length ? projectsArr[0].projObj[0].projectID : "sd", 0)}
  }

export const handleSearch = (search, setFiltered, filtered, projects) => {
    if (search.length <= 0) {
      setFiltered(projects);
    } else {
      const newFiltered = filtered.filter((name) => name.startsWith(search));
      setFiltered(newFiltered);
    }
  };

export const handleCreateProject = async (newProjectName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode, newClient, newNumber) => {
    falsyObject.projectName = newProjectName
    falsyObject.projectID = [...Array(64)]
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join('');
    falsyObject.orgCode = orgCode
    falsyObject.client = newClient
    falsyObject.projectNumber = newNumber
      await createProject(falsyObject, orgCode)
      await createAAObject(falsyObject.projectID)
      await createStationObject(falsyObject.projectID)
      const projects = await getProjects(orgCode)
      console.log(projects, orgCode)
      // setShowCreatePage(false);
      setProjects(projects[0].projObj);
      setFiltered(projects[0].projObj);
      if (projects[0].projObj.length <= 1) {
        setProjectID(projects[0].projObj[0].projectID)
      }
  };

const createDate = async () => {
  
}

export const handleCreateAA = async (aaName, projectID, setShowCreatePage, getProjectAAs, setSelectedApp) => {
  const dateA = new Date()
  const year = dateA.getFullYear();
  const month = dateA.getMonth();
  const day = dateA.getDate();
    falsyAAObject.date = `${year}-${month + 1 < 10 ? 0 : ""}${month + 1}-${day < 10 ? 0 : ""}${day}`;
    falsyAAObject.aaID = [...Array(64)]
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join('');
    falsyAAObject.aaName = aaName
    const aaID = await createAA(falsyAAObject, projectID)
    createPredefinedPathsOnAWs(projectID, aaID);
    setShowCreatePage(null);
    getProjectAAs(projectID)
    setSelectedApp('ecosphere')
}

export const handleCreateStation = async (stationName, projectID, setShowCreatePage, getProjectStations, setSelectedApp, projectName) => {
    const ID = [...Array(64)]
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join('');
    await createStation(projectID, ID,  stationName, projectName)
    setShowCreatePage(null);
    getProjectStations(projectID)
    setSelectedApp('ecosphere')
}


export const handleCreateDoc = async (docName, projectID, setShowCreatePage, getProjectDocs, setSelectedApp) => {
  await createDoc(projectID, docName)
  setShowCreatePage(null);
  getProjectDocs(projectID)
  setSelectedApp('ecosphere')
}


export const handleSendInvite = async (recipientEmail, orgCode) => {
    await createOrgInvite(recipientEmail, orgCode)
  }