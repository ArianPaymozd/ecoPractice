import { findOneAndUpdate, findOne } from '../methods.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { replaceUser } from '../sphereSlice.js';

// add single user

export const useUserControlers = () => {
  const dispatch = useDispatch();

  const updateUserAttribute = async (req) => {
    const {userEmail, key, value} = req
    const result = findOneAndUpdate(
      JSON.parse(AsyncStorage.getItem('User')),
      {userEmail: userEmail}, 
      {[key]: value}
    )
    dispatch(replaceUser(result))
    return { message: "User attribute updated", result: result }
  }

  const getShowPages = async (req) => {
    const user = findOne(
      JSON.parse(await AsyncStorage.getItem('User')),
      {userEmail: req.userEmail,}
    )
    const show = {
      show_canvas_delete: user.show_canvas_delete === true,
      show_submit_response: user.show_submit_response === true,
    }
    return show
  }

  const updateProfilePicture = async (req) => {
    try {
      const {image} = req
      console.log("IMAGE", image)
      const User = JSON.parse(await AsyncStorage.getItem('User'))
      User.profilePicture = image
      dispatch(replaceUser(User))
      await AsyncStorage.setItem('User', JSON.stringify(User))
      return image
    } catch(err) {
      console.error(err)
      return "An error occured, please try again"
    }
  }

  const updateUserInfo = async (req) => {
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
  }

  async function checkRole(user, role, orgCode) {
    const org = findOne(AsyncStorage.getItem("Roles"), { email: user, orgCode: orgCode });
    if (org.role <= role || org.owner === user) {
      return true
    }else {
      return false
    }
  }

  const getUserRole = async (email, orgCode) => {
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

  const getUserInfo = async (email) => {
    const user = await findOne(
      AsyncStorage.getItem('User'),
      { userEmail: email }
    );
    return {email: user.userEmail, name: `${user.firstName} ${user.lastName}`}
  }

  const updateLastOrgHelper = async (userEmail, orgCode) => {
    const res = findOneAndUpdate(
      AsyncStorage.getItem('User'),
      { userEmail: userEmail },
      { lastOrg: orgCode }
    );
    dispatch(replaceUser(res))
  }

  const updateLastOrg = async (req) => {
    await updateLastOrgHelper(req.userEmail, req.orgCode)
    res.json("updated")
  }

  return {
    updateUserAttribute,
    getShowPages,
    updateProfilePicture,
    updateUserInfo,
    checkRole,
    getUserRole,
    getUserInfo,
    updateLastOrgHelper,
    updateLastOrg
  }
}

