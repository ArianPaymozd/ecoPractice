import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { addTimestamp } from './timestampController.js';
import { getOrgUsers } from './orgController.js';
import PermissionsSchema from '../models/pemissionsModel.js';
import Project2Schema from '../models/project2Model.js';
import { addUserToProjectHelper } from './permissionsControllers.js';
import { find, findOne, findOneAndUpdate, insert } from '../methods.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Permissions = mongoose.model('Permissions', PermissionsSchema);
const Project2 = mongoose.model('Project2', Project2Schema);
dotenv.config({path: `.env.${process.env.NODE_ENV}`})

// add new project to user object

export async function addNewProject(req) {
  let newProjectID = req.projObj.projectID;
  req.projObj.orgCode = req.orgCode;
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const newProjects = await insert(Projects, req.projObj)

  await AsyncStorage.setItem('Projects', JSON.stringify(newProjects))
  const Roles = JSON.parse(await AsyncStorage.getItem('Roles'))
  const users = find(Roles, { orgCode: req.orgCode })
  for (const user of users) {
    await addUserToProjectHelper(user.email, newProjectID, user.role, user.email === req.body.creatorEmail)
  }
  return newProjectID
}


export const getOrgProjectsHelper = async (orgCode) => {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const projects = find(Projects, { orgCode: orgCode })
  return projects;
}

// get all projects from the database
export async function getProjects(req) {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const projects = find(Projects, { orgCode: req.orgCode })
  return projects;
}

// get single project based on the id
export async function getProject(req) {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const project = findOne(Projects, { projectID: req.projectID })
  return project;
}

// update the project information based on id
export async function updateProject(req) {
  const project = await findOneAndUpdate(
    "Projects",
    { projectID: req.body.projectID },
    { [`${req.key}`]: req.value },
  );
  await AsyncStorage.setItem('Projects', JSON.stringify(project))
  return project;
}


export async function moveProject(req) {
  const project = await findOneAndUpdate(
    "Projects",
    { projectID: req.projectID },
    { folder : req.body.folder },
   );
   await AsyncStorage.setItem('Projects', JSON.stringify(project))
  return project;
}


export async function favoriteProject(req) {
 const project = await findOneAndUpdate(
    "Projects",
    {projectID: req.body.projectID },
    { [`favorite`] : req.body.status },
  );
  await AsyncStorage.setItem('Projects', JSON.stringify(project))
  return project;
}


export async function archiveProject(req) {
  const project = await findOneAndUpdate(
    "Projects",
    { projectID: req.body.projectID },
    { [`archived`] : req.body.status, archivedAt: Date.now() / 1000 },
  );
  await AsyncStorage.setItem('Projects', JSON.stringify(project))
  return project;
}

// delete the project from the database.
const deleteProject = async (req) => {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const project = await deleteOne(
    Projects,
    { projectID: req.projectID },
  );
  await AsyncStorage.setItem('Projects', JSON.stringify(project))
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
  // await fetch(`${process.env.NODE_ECODOCS_SERVER}/forms/delete-all`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Authorization': auth
  //   },
  //   body: JSON.stringify({projects: projectID})
  // })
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


