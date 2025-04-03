import mongoose from 'mongoose';
import OrgSchema from '../models/orgModel.js';
import * as dotenv from 'dotenv';
import AWS from 'aws-sdk';
import RolesSchema from '../models/rolesModel.js';
import MergeRequestSchema from '../models/mergeRequestModel.js';



AWS.config.update({
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
});

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

const MergeRequests = mongoose.model('MergeRequests', MergeRequestSchema);

export const createMergeRequest = async (req, res) => {
  // req.body = { projectID, newProjectID, assetID, newAssetID, user, org, newOrg, destination }
  req.body.time = Date.now();
  const newMergeRequest = new MergeRequests(req.body);
  await newMergeRequest.save();
  res.end()
}

export const removeMergeRequest = async (req, res) => {
  // req.body = { projectID, newProjectID, assetID, newAssetID, user, time }
  await MergeRequests.deleteOne(req.body)
  res.end()
}

export const getOrgRequests = async (req, res) => {
  const orgRequests = await MergeRequests.find({newOrgCode: req.body.orgCode})
  res.json(orgRequests)
}

export const getUserRequests = async (req, res) => {
  const userRequests = await MergeRequests.find({userEmail: req.body.userEmail})
  res.json(userRequests)
}