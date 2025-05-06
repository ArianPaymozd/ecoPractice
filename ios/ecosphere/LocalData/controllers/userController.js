
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { replaceUser } from '../sphereSlice.js';
import store from '../../../store.js';

// add single user


  export const updateUserAttributeController = async (req) => {
    const {key, value} = req
    const User = JSON.parse(await AsyncStorage.getItem('User'))
    User[key] = value
    store.dispatch({type: 'sphere/replaceUserModel', payload: result})
    return { message: "User attribute updated", result: result }
  }

  export const getShowPagesController = async () => {
    const User = JSON.parse(await AsyncStorage.getItem('User'))
    const show = {
      show_canvas_delete: User.show_canvas_delete === true,
      show_submit_response: User.show_submit_response === true,
    }
    return show
  }

  export const updateProfilePictureController = async (req) => {
    try {
      const {image} = req
      const User = JSON.parse(await AsyncStorage.getItem('User'))
      User.profilePicture = image
      store.dispatch({type: 'sphere/replaceUserModel', payload: User})
      await AsyncStorage.setItem('User', JSON.stringify(User))
      return image
    } catch(err) {
      console.error(err)
      return "An error occured, please try again"
    }
  }

  export const updateUserInfoController = async (req) => {
    const {firstName, lastName} = req

    const User = JSON.parse(await AsyncStorage.getItem('User'))
    User.firstName = firstName
    User.lastName = lastName
    const Perms = JSON.parse(await AsyncStorage.getItem('Permissions'))
    Perms.name = `${firstName} ${lastName}`
    store.dispatch({type: 'sphere/replaceUserModel', payload: User})
    store.dispatch({type: 'sphere/replacePermissionsModel', payload: Perms})
  }

  export async function checkRole(user, role, orgCode) {
    const org = findOne(AsyncStorage.getItem("Roles"), { email: user, orgCode: orgCode });
    if (org.role <= role || org.owner === user) {
      return true
    }else {
      return false
    }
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

  export const updateLastOrgHelper = async (orgCode) => {
    const User = JSON.parse(await AsyncStorage.getItem('User'))
    User.lastOrg = orgCode
    store.dispatch({type: 'sphere/replaceUserModel', payload: User})
  }

  export const updateLastOrg = async (req) => {
    await updateLastOrgHelper(req.userEmail, req.orgCode)
    res.json("updated")
  }

