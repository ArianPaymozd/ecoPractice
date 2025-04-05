import mongoose from "mongoose";
import RolesSchema from "../models/rolesModel.js";
import { getPFP } from "./userController.js";
import AsyncStorage from "@react-native-async-storage/async-storage";


export const getRoles = async (req) => {
  const Roles = JSON.parse(await AsyncStorage.getItem('Roles'))
  const User = JSON.parse(await AsyncStorage.getItem('User'))
  const role = Roles.find((role) => role.orgCode === req.orgCode)
  role.pfp = User.profilePicture
  return role
}

export const getUserRoles = async (req) => {
  const Roles = JSON.parse(await AsyncStorage.getItem('Roles'))
  const role = Roles.find((role) => role.email === req.email)
  return role
}

export const getAssignedUsers = async (req) => {
  const Roles = JSON.parse(await AsyncStorage.getItem('Roles'))
  const roles = await findOne(Roles, {orgCode: req.orgCode, [`assignedUser_${req.app}`]: true})
  return roles
}