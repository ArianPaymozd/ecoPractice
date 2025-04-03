import AWS from 'aws-sdk';
import { readFile } from 'fs/promises';
import { findOneAndUpdate, findOne } from '../methods.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { replaceUser } from '../sphereSlice.js';

// add single user

const dispatch = useDispatch();

export const updateUserAttribute = async (req) => {
  const {userEmail, key, value} = req
  const result = findOneAndUpdate(
    AsyncStorage.getItem('User'),
    {userEmail: userEmail}, 
    {[key]: value}
  )
  dispatch(replaceUser(result))
  AsyncStorage.setItem('User', JSON.stringify(result))
  return { message: "User attribute updated", result: result }
}

export const getShowPages = async (req) => {
  const user = findOne(
    AsyncStorage.getItem('User'),
    {userEmail: req.userEmail,}
  )
  const show = {
    show_canvas_delete: user.show_canvas_delete === true,
    show_submit_response: user.show_submit_response === true,
  }
  return show
}

export const updateProfilePicture = async (req) => {
  try {
    const {userEmail, image} = req
    findOneAndUpdate(
      AsyncStorage.getItem('User'),
      { userEmail: userEmail },
      { profilePicture: image },
    );
    dispatch(replaceUser(result))
    AsyncStorage.setItem('User', JSON.stringify(result))
  } catch(err) {
    console.error(err)
    res.status(400).json("An error occured, please try again")
  }
}


export const updateUserInfo = async (req) => {
  const {userEmail, firstName, lastName} = req

  const newUser = findOneAndUpdate(
    AsyncStorage.getItem('User'),
    {userEmail: userEmail},
    {$set: {firstName: firstName, lastName: lastName}}
  )
  const newPerms = findOneAndUpdate(
    AsyncStorage.getItem('Permissions'),
     { email: userEmail },
     { name : `${firstName} ${lastName}` },
  );
  dispatch(replaceUser(newUser))
  dispatch(replacePermissions(newPerms))
  AsyncStorage.setItem('User', JSON.stringify(newUser))
  AsyncStorage.setItem('Permissions', JSON.stringify(newPerms))
}

export async function checkRole(user, role, orgCode) {
  const org = findOne(AsyncStorage.getItem("Roles"), { email: user, orgCode: orgCode });
  if (org.role <= role || org.owner === user) {
    return true
  }else {
    return false
  }
}


export const getNames = async (req) => {
  const list = []
  for (const userItem of req.userList) {
    const user = findOne(
      AsyncStorage.getItem('User'),
      {userEmail: userItem.email}
    )
    if (user) list.push({name: `${user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)} ${user.lastName.charAt(0).toUpperCase() + user.lastName.slice(1)}`, email: user.userEmail})
  }
  return list
}



export const getUserRole = async (email, orgCode) => {
  try {
    const user = await findOne(
      AsyncStorage.getItem('Roles'),
      { email: email, orgCode: orgCode}
    );
    if (user === null) return false
    return {role: user.role, email: user.email, name: user.name }
  } catch (error) {
    return false
  }
}

export const getUserInfo = async (email) => {
  const user = await findOne(
    AsyncStorage.getItem('User'),
    { userEmail: email }
  );
  return {email: user.userEmail, name: `${user.firstName} ${user.lastName}`}
}

export const updateLastOrgHelper = async (userEmail, orgCode) => {
  const res = findOneAndUpdate(
    AsyncStorage.getItem('User'),
    { userEmail: userEmail },
    { lastOrg: orgCode }
  );
  dispatch(replaceUser(res))
  AsyncStorage.setItem('User', JSON.stringify(res))
}

export const updateLastOrg = async (req) => {
  await updateLastOrgHelper(req.userEmail, req.orgCode)
  res.json("updated")
}
