import mongoose from 'mongoose';
import ProjectSchema from '../models/projectModel.js';
import * as dotenv from 'dotenv';
import { addTimestamp } from './timestampController.js';
import { getOrgUsers } from './orgController.js';
import PermissionsSchema from '../models/pemissionsModel.js';
import Project2Schema from '../models/project2Model.js';

const Permissions = mongoose.model('Permissions', PermissionsSchema);
const Project2 = mongoose.model('Project2', Project2Schema);
dotenv.config({path: `.env.${process.env.NODE_ENV}`})

export const createPermissionObjectHelper = async (email, name) => {
  let newPermissions = new Permissions({
    email: email,
    name: name
  });
  await newPermissions.save();
}



// add new project to user object
export const addUserToProjectHelper = async (email, projectID, role = 2, creator = false) => {
  const project = await Permissions.findOneAndUpdate(
     { email: email },
     { 
       $set: { 
        [`${projectID}_merge`] : (role < 2 || creator), 
        [`${projectID}_export`] : role < 2,
        [`${projectID}_delete`] : role < 2, 
        [`${projectID}_archive`] : role < 2, 
        [`${projectID}_create`] : true, 
        [`${projectID}_edit`] : true, 
        [`${projectID}_view`] : true },
     },
     {
       new: true
     }
  );
  return project;
}

export const addUserToProject = async (req, res) => {
  await addUserToProjectHelper(req.body.email, req.body.projectID)
  res.end()
}

export const removeUserFromProjectHelper = async (email, projectID) => {
  await Permissions.findOneAndUpdate(
     { email: email },
     { 
       $set: { [`${projectID}_view`] : false },
     },
     {
       new: true
     }
  );
}

export const removeUserFromProject = async (req, res) => {
  await removeUserFromProjectHelper(req.body.email, req.body.projectID)
  res.end()
}

export const removeUserFromAllProjects = async (email, orgCode) => {
  const projects = await Project2.find({ orgCode: orgCode });
  for (const project of projects) {
    await Permissions.findOneAndUpdate(
       { email: email },
       { 
         $set: { [`${project.projectID}_view`] : false },
       },
       {
         new: true
       }
    );

  }
}

export const updatePermissionsName = async (email, name) => {
  await Permissions.findOneAndUpdate(
     { email: email },
     { 
       $set: { name : name },
     }
  );
}

export const updateProjectUserHelper = async (email, key, value, projectID) => {
  await Permissions.findOneAndUpdate(
     { email: email },
     { 
       $set: { [`${projectID}_${key}`] : value },
     }
  );
}

export const updateProjectUser = async (req, res) => {
  await updateProjectUserHelper(req.body.email, req.body.key, req.body.value, req.body.projectID)
  res.end()
}

export const addUserToAllProjects = async (email, orgCode, role) => {
  try {
    const projects = await Project2.find({ orgCode: orgCode });
    for (const project of projects) {
      await addUserToProjectHelper(email, project.projectID, role)
    }
  } catch (err) {
    console.log(err)
  
  }
}

export const getProjectUser = async (req, res) => {
  const user = await Permissions.findOne({ email: req.body.email });
  res.json(user);
}

export const getProjectUsers = async (req, res) => {
  const users = await Permissions.find({[`${req.body.projectID}_view`]: true});
  res.json(users);
}

export const getUnassignedUsers = async (req, res) => {
  const users = await Permissions.find({[`${req.body.projectID}_view`]: false});
  res.json(users);
}