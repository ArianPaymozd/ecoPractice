import mongoose from 'mongoose';
import OrgSchema from '../models/orgModel.js';
import * as dotenv from 'dotenv';
import { checkRole, updateRoleHelper } from './userController.js';
import RolesSchema from '../models/rolesModel.js';
import Org2Schema from '../models/org2Model.js';

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

const Org2 = mongoose.model('Org2', Org2Schema);
const Roles = mongoose.model('Roles', RolesSchema);

export async function requestTransfer(req, res) {
  const authorized = await checkRole(req.body.userEmail, 1, req.body.orgCode)
  if (!authorized) {
    return res.json("Unauthorized Request")
  }
  const curTime = Date.now() / 1000
  const waitFactorHours = 72
  const role = await Roles.findOne({ email: req.body.userEmail, orgCode: req.body.orgCode })
  const minimumElapsedTime = waitFactorHours * 3600
  if (!role.transferRequests || role.transferRequests === 0 || Math.floor(role.transferRequests +  minimumElapsedTime) <= curTime) {
    await Roles.findOneAndUpdate(
      { email: req.body.userEmail, orgCode: req.body.orgCode },
      { $set: { transferRequests: curTime } }
    )
    res.json("Success");
  } else {
    res.json(`You must wait ${curTime - Math.floor(role.transferRequests +  minimumElapsedTime)} seconds before sending another request`);
  }
}

export const acceptRequest = async (req, res) => {
  const authorized = await checkRole(req.body.admin, 0, req.body.orgCode)
  if (!authorized) {
    return res.json("Unauthorized Request")
  }
  await Roles.findOneAndUpdate(
    { role: 0, orgCode: req.body.orgCode },
    { $set: { role: 1 } }
  )
  await Roles.findOneAndUpdate(
    { email: req.body.userEmail, orgCode: req.body.orgCode },
    { $set: { role: 0 } }
  )
  await Org2.findOneAndUpdate(
    { orgCode: req.body.orgCode },
    { $set: { owner: req.body.userEmail } }
  )
  await Roles.updateMany(
    { orgCode: req.body.orgCode },
    { $set: { transferRequests: 0 } }
  )
  res.json("Success");
}

export const denyRequest = async (req, res) => {
  await Roles.findOneAndUpdate(
    { email: req.body.userEmail, orgCode: req.body.orgCode },
    { $set: { transferRequests: 0 } }
  )
  res.json("Transfer Request Denied")
}

export const getTransferRequestsHelper = async (orgCode) => {
  const roles = await Roles.find({orgCode: orgCode, transferRequests: {$gt: 0}})
  return roles
}

export const getTransferRequests = async (req, res) => {
  try {
    const roles = await getTransferRequestsHelper(req.body.orgCode);
    res.status(200).json(roles);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
