
import { addUserToProjectHelper } from './permissionsControllers.js';
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import AsyncStorage from '@react-native-async-storage/async-storage';
import store from '../../../store.js';
import { replaceProjectsModel } from '../sphereSlice.js';
import { deleteOrgStationsController, deleteProjectStationsController } from '../../../ecosnap/LocalData/controllers/stationController.js';
import { deleteAllFormsController } from '../../../ecodocs/LocalData/controllers/formControllers.js';



// add new project to user object

export async function addNewProject(req) {
  let newProjectID = req.projObj.projectID;
  req.projObj.orgCode = req.orgCode;
  const newProjects = await insert("Projects", req.projObj)
  store.dispatch({type: 'sphere/replaceProjectsModel', payload: newProjects})
  const Roles = JSON.parse(await AsyncStorage.getItem('Roles'))
  for (const user of Roles) {
    await addUserToProjectHelper(user.email, newProjectID, user.role, user.email === req.creatorEmail)
  }
  
  
  return newProjectID
}


export const getOrgProjectsHelper = async (orgCode) => {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const projects = find(Projects, { orgCode: orgCode })
  return projects;
}

// get all projects from the database
export async function getProjectsController(req) {
  const projects = await find("Projects", { orgCode: req.orgCode })
  return projects;
}

// get single project based on the id
export async function getProject(req) {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const project = findOne(Projects, { projectID: req.projectID })
  return project;
}

// update the project information based on id
export async function updateProjectController(req) {
  const project = await findOneAndUpdate(
    "Projects",
    { projectID: req.projectID },
    { [`${req.key}`]: req.value },
  );
  store.dispatch({type: 'sphere/replaceProjectsModel', payload: project})
  return project;
}


export async function moveProjectController(req) {
  const project = await findOneAndUpdate(
    "Projects",
    { projectID: req.projectID },
    { folder : req.folder },
   );
  store.dispatch({type: 'sphere/replaceProjectsModel', payload: project})
  return project;
}


export async function favoriteProjectController(req) {
 const project = await findOneAndUpdate(
    "Projects",
    {projectID: req.projectID },
    { [`favorite`] : req.status },
  );
  store.dispatch({type: 'sphere/replaceProjectsModel', payload: project})
  return project;
}


export async function archiveProjectController(req) {
  const project = await findOneAndUpdate(
    "Projects",
    { projectID: req.projectID },
    { [`archived`] : req.status, archivedAt: Date.now() / 1000 },
  );
  store.dispatch({type: 'sphere/replaceProjectsModel', payload: project})
  return project;
}

// delete the project from the database.
export const deleteProjectController = async (req) => {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const project = await deleteOne(
    "Projects",
    { projectID: req.projectID },
  );
  await AsyncStorage.setItem('Projects', JSON.stringify(project))
  const perm = JSON.parse(await AsyncStorage.getItem('Permissions'))
  const newPerm = { ...perm }
  delete newPerm[req.projectID + '_view']
  delete newPerm[req.projectID + '_create']
  delete newPerm[req.projectID + '_edit']
  delete newPerm[req.projectID + '_merge']
  delete newPerm[req.projectID + '_delete']
  delete newPerm[req.projectID + '_archive']

  // await Permissions.updateMany(
  //   { [`${projectID}_view`] : true },
  //   { 
  //     $unset: { [`${projectID}_view`] : 1, [`${projectID}_create`] : 1, [`${projectID}_edit`] : 1, [`${projectID}_merge`] : 1, [`${projectID}_delete`] : 1, [`${projectID}_archive`] : 1 }
  //   }
  // )
  // await Permissions.updateMany(
  //   { [`${projectID}_view`] : false },
  //   { 
  //     $unset: { [`${projectID}_view`] : 1, [`${projectID}_create`] : 1, [`${projectID}_edit`] : 1, [`${projectID}_merge`] : 1, [`${projectID}_delete`] : 1, [`${projectID}_archive`] : 1 }
  //   }
  // )
  // await fetch(`${process.env.NODE_ECOSNAP_SERVER}/station/delete-org`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Authorization': auth
  //   },
  //   body: JSON.stringify({projects: [projectID]})
  // })
  await deleteProjectStationsController({projectID: req.projectID})
  // await fetch(`${process.env.NODE_ECODOCS_SERVER}/forms/delete-all`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Authorization': auth
  //   },
  //   body: JSON.stringify({projects: projectID})
  // })
  await deleteAllFormsController({projectID: req.projectID})
  return project;
}

// export async function deleteProject(req, res) {
//   const project = await deleteProjectHelper(req.body.projectID, req.headers.authorization)
//   await addTimestamp({app: "ecosphere", projectID: req.body.projectID, action: "delete"})
//   res.json(project);
// }

// export const archiveDelete = async (auth) => {
//   const lowestTime = (Date.now() / 1000) - 2592000
//   const projects = await Project2.find({ 
//     archived: true,
//     lastModified: {$lt: lowestTime},
//    });
//   for (const project of projects) {
//     await deleteProjectHelper(project.projectID, auth)
//   }
// }


