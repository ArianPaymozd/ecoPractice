import mongoose from 'mongoose';
import ProjectSchema from '../models/projectModel.js';
import * as dotenv from 'dotenv';
import { addTimestamp } from './timestampController.js';
import { getOrgUsers } from './orgController.js';
import PermissionsSchema from '../models/pemissionsModel.js';
import Project2Schema from '../models/project2Model.js';
import { addUserToProjectHelper } from './permissionsControllers.js';

const Permissions = mongoose.model('Permissions', PermissionsSchema);
const Project2 = mongoose.model('Project2', Project2Schema);
dotenv.config({path: `.env.${process.env.NODE_ENV}`})

// add new project to user object

export async function addNewProject(req, res) {
  let newProjectID = req.body.projObj.projectID;
  req.body.projObj.orgCode = req.body.orgCode;
  let newProject = new Project2(req.body.projObj);
  await newProject.save();
  const users = await getOrgUsers(req.body.orgCode)
  for (const user of users) {
    await addUserToProjectHelper(user.email, newProjectID, user.role, user.email === req.body.creatorEmail)
  }
  res.send(newProjectID);
}


export const getOrgProjectsHelper = async (orgCode) => {
  const project = await Project2.find({ orgCode: orgCode });
  return project;
}

// get all projects from the database
export async function getProjects(req, res) {
  const projects = await Project2.find({ orgCode: req.body.orgCode });
  res.json(projects);
}

// get single project based on the id
export async function getProject(req, res) {
  const project = await Project2.findOne(
    { 'projectID': req.body.projectID }
  );
  res.json(project);
}

// update the project information based on id
export async function updateProject(req, res) {
  const project = await Project2.findOneAndUpdate(
    { projectID: req.body.projectID },
    { $set: { [`${req.body.key}`]: req.body.value } },
    { new: true }
  );
  await addTimestamp({app: "ecosphere", projectID: req.body.projectID, action: "update", key: req.body.key, value: req.body.value})
  res.json(project);
}


export async function moveProject(req, res) {
  const project = await Project2.findOneAndUpdate(
     { projectID: req.body.projectID },
     { 
       $set: { [`folder`] : req.body.folder },
     },
     {
       new: true
     }
   );
  res.json(project);
}


export async function favoriteProject(req, res) {
 const project = await Project2.findOneAndUpdate(
    {projectID: req.body.projectID },
    { 
      $set: { [`favorite`] : req.body.status },
    },
    {
      new: true
    }
  );
  await addTimestamp({app: "ecosphere", projectID: req.body.projectID, action: "update", key: "favorite", value: req.body.status})
  res.json(project);
}


export async function archiveProject(req, res) {
  const project = await Project2.findOneAndUpdate(
    { projectID: req.body.projectID },
    { 
      $set: { [`archived`] : req.body.status, archivedAt: Date.now() / 1000 },
    },
    {
      new: true
    }
  );
  await addTimestamp({app: "ecosphere", projectID: req.body.projectID, action: "archive"})
  res.json(project);
}

// delete the project from the database.
const deleteProjectHelper = async (projectID, auth) => {
  const project = await Project2.deleteOne(
    { projectID: projectID },
  );
  await Permissions.updateMany(
    { [`${projectID}_view`] : true },
    { 
      $unset: { [`${projectID}_view`] : 1, [`${projectID}_create`] : 1, [`${projectID}_edit`] : 1, [`${projectID}_merge`] : 1, [`${projectID}_delete`] : 1, [`${projectID}_archive`] : 1 }
    }
  )
  await Permissions.updateMany(
    { [`${projectID}_view`] : false },
    { 
      $unset: { [`${projectID}_view`] : 1, [`${projectID}_create`] : 1, [`${projectID}_edit`] : 1, [`${projectID}_merge`] : 1, [`${projectID}_delete`] : 1, [`${projectID}_archive`] : 1 }
    }
  )
  await fetch(`${process.env.NODE_ECOSNAP_SERVER}/station/delete-org`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': auth
    },
    body: JSON.stringify({projects: [projectID]})
  })
  await fetch(`${process.env.NODE_ECODOCS_SERVER}/forms/delete-all`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': auth
    },
    body: JSON.stringify({projects: projectID})
  })
  return project;
}

export async function deleteProject(req, res) {
  const project = await deleteProjectHelper(req.body.projectID, req.headers.authorization)
  await addTimestamp({app: "ecosphere", projectID: req.body.projectID, action: "delete"})
  res.json(project);
}

export const archiveDelete = async (auth) => {
  const lowestTime = (Date.now() / 1000) - 2592000
  const projects = await Project2.find({ 
    archived: true,
    lastModified: {$lt: lowestTime},
   });
  for (const project of projects) {
    await deleteProjectHelper(project.projectID, auth)
  }
}


