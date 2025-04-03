import mongoose from "mongoose";
import RolesSchema from "../models/rolesModel.js";
import { getPFP } from "./userController.js";

const Roles = mongoose.model('Roles', RolesSchema);

export const addRole = async (email, name, orgCode, role) => {
  let newRole = new Roles({
    email: email,
    name: name,
    orgCode: orgCode,
    role: role,
    assignedUser_ecoSnap: false,
    assignedUser_ecoScan: false,
    assignedUser_ecoDocs: false,
    trial: false
  })
  await newRole.save();
}

export const getRoles = async (req, res) => {
  const data = await Roles.find({orgCode: req.body.orgCode})
  const roles = JSON.parse(JSON.stringify(data))
  for (const role of roles) {
    const pfp = await getPFP(role.email)
    if (pfp && pfp !== undefined) role.pfp = pfp
  }
  res.json(roles)
}

export const getUserRoles = async (req, res) => {
  const roles = await Roles.find({email: req.body.email})
  res.json(roles)
}

export const getAssignedUsers = async (req, res) => {
  const roles = await Roles.find({orgCode: req.body.orgCode, [`assignedUser_${req.boy.app}`]: true})
  res.json(roles)
}