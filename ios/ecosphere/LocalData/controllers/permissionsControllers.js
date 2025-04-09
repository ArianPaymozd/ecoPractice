
import store from '../../../store';
import { findOneAndUpdate } from '../methods';
import AsyncStorage from '@react-native-async-storage/async-storage';


// add new project to user object
export const addUserToProjectHelper = async (email, projectID, role = 2, creator = false) => {
  // const project = await findOneAndUpdate(
  //   "Permissions",
  //    { email: email },
  //    { 
  //     [`${projectID}_merge`] : (role < 2 || creator), 
  //     [`${projectID}_export`] : role < 2,
  //     [`${projectID}_delete`] : role < 2, 
  //     [`${projectID}_archive`] : role < 2, 
  //     [`${projectID}_create`] : true, 
  //     [`${projectID}_edit`] : true, 
  //     [`${projectID}_view`] : true 
  //   },
  // );

  const perms = JSON.parse(await AsyncStorage.getItem('Permissions'))
  const newPerms = {
    ...perms,
    [`${projectID}_merge`] : (role < 2 || creator), 
    [`${projectID}_export`] : role < 2,
    [`${projectID}_delete`] : role < 2, 
    [`${projectID}_archive`] : role < 2, 
    [`${projectID}_create`] : true, 
    [`${projectID}_edit`] : true, 
    [`${projectID}_view`] : true 
  }
  store.dispatch({type: 'sphere/replacePermissionModel', payload: newPerms})
  return newPerms;
}

export const addUserToProject = async (req) => {
  await addUserToProjectHelper(req.email, req.projectID)
}

export const removeUserFromProjectHelper = async (email, projectID) => {
  const perm = await findOneAndUpdate(
    "Permissions",
     { email: email },
     { [`${projectID}_view`] : false },
  );
  await AsyncStorage.setItem('Permissions', JSON.stringify(perm))
}

export const removeUserFromProject = async (req) => {
  await removeUserFromProjectHelper(req.email, req.projectID)
}

export const removeUserFromAllProjects = async (email, orgCode) => {
  const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
  const projects = await find(Projects, { orgCode: orgCode });
  for (const project of projects) {
    const newPerm = await findOneAndUpdate(
      "Permissions",
      { email: email },
      { [`${project.projectID}_view`] : false },
    );
    await AsyncStorage.setItem('Permissions', JSON.stringify(newPerm))
  }
}

export const updatePermissionsName = async (email, name) => {
  const newPerm = await findOneAndUpdate(
    "Permissions",
     { email: email },
     { name : name },
  );
  await AsyncStorage.setItem('Permissions', JSON.stringify(newPerm))
}

export const updateProjectUserHelper = async (email, key, value, projectID) => {
  const newPerm = await findOneAndUpdate(
    "Permissions",
     { email: email },
     { [`${projectID}_${key}`] : value },
  );
  await AsyncStorage.setItem('Permissions', JSON.stringify(newPerm))
}

export const updateProjectUser = async (req) => {
  await updateProjectUserHelper(req.email, req.key, req.value, req.projectID)
}

export const addUserToAllProjects = async (email, orgCode, role) => {
  try {
    const Projects = JSON.parse(await AsyncStorage.getItem('Projects'))
    const projects = await find(Projects, { orgCode: orgCode });
    for (const project of projects) {
      await addUserToProjectHelper(email, project.projectID, role)
    }
  } catch (err) {
    console.log(err)
  
  }
}

export const getProjectUser = async (req) => {
  const user = JSON.parse(await AsyncStorage.getItem('Permissions'))
  return user;
}

// export const getProjectUsers = async (req, res) => {
//   const users = await Permissions.find({[`${req.body.projectID}_view`]: true});
//   res.json(users);
// }

export const getUnassignedUsers = async (req) => {
  const Permissions = JSON.parse(await AsyncStorage.getItem('Permissions'))
  const users = await find(Permissions, {[`${req.body.projectID}_view`]: false});
  return users;
}