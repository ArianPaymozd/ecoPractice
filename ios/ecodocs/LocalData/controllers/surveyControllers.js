import mongoose from "mongoose";
import SurveySchema from "../models/surveyModel.js";
import { getElementsHelper, updateElementAttributeHelper } from "./elementControllers.js";
import SurveyElementsSchema from "../models/surveyElements.js";
import { getVersionHelper } from "./versionControllers.js";
import { readFile } from 'fs/promises';
import * as dotenv from 'dotenv';
import AWS from 'aws-sdk';
import { getFormHelper } from "./formControllers.js";
import { addNewRepeat } from "./repeatAssignControllers.js";


dotenv.config({path: `.env.${process.env.NODE_ENV}`})

const Survey = mongoose.model('Survey', SurveySchema);
const SurveyElements = mongoose.model('SurveyElements', SurveyElementsSchema);

AWS.config.update({
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
});

const myBucket = new AWS.S3({
  params: { Bucket: process.env.ECODOCS_BUCKET },
  region: process.env.ECODOCS_REGION,
});


export const addNewSurvey = async (req, res) => {
    req.body.surveyID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const elements = req.body.elements
    const version = await getVersionHelper(req.body.formID, req.body.versionID)
    req.body.versionNumber = version.versionNumber
    for (const element of elements) {
        delete element._id
        const newElementInfo = {
          ...element,
          surveyID: req.body.surveyID,
          versionID: req.body.versionID,
          elementID: element.elementID,
          elementType: element.elementType,
          index: element.index,
        }
        console.log("once")
        const newElement = new SurveyElements(newElementInfo);
        await newElement.save();
    }
    delete req.body.elements
    const repeatType = req.body.repeatType
    delete req.body.repeatType
    const repeatRule = req.body.repeatRule
    delete req.body.repeatRule
    //get version number
    const newSurvey = new Survey(req.body);
    await newSurvey.save();
    if (req.body.repeatType) {
      const data = {
        formID: req.body.formID,
        userEmail: req.body.userEmail,
        userName: req.body.userName,
        versionID: req.body.versionID,
        next: req.body.dueOn,
        type: repeatType,
        rule: repeatRule,
      }
      await addNewRepeat(data)
    }
    res.json("Added")
}


export const assignRepeatSurvey = async (data) => {
  data.surveyID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
  let elements = await getElementsHelper(data.formID, data.versionID)
  elements = JSON.parse(JSON.stringify(elements))
  const version = await getVersionHelper(data.formID, data.versionID)
  data.versionNumber = version.versionNumber
  const {form} = await getFormHelper(data.formID)
  for (const element of elements) {
      delete element._id
      const newElementInfo = {
        ...element,
        surveyID: req.body.surveyID,
        versionID: req.body.versionID,
        elementID: element.elementID,
        elementType: element.elementType,
        index: element.index,
      }
      const newElement = new SurveyElements(newElementInfo);
      await newElement.save();
  }
  //get version number
    const surveyInfo = {
      projectID: form.projectID,
      formID: data.formID,
      userEmail: data.userEmail,
      userName: data.userName,
      versionID: data.versionID,
      dueOn: data.next,
      surveyID: data.surveyID,
      versionNumber: data.versionNumber,
    }
  const newSurvey = new Survey(surveyInfo);
  await newSurvey.save();
  res.json("Added")
}


export const moveSurvey = async (formID, projectID) => {
  await Survey.updateMany(
    {
      formID: formID,
    },
    {
      $set: {
        projectID: projectID,
      },
    }
  )
}

export const replaceSurvey = async (req, res) => {
  const {newVersion, surveyID, elements, date} = req.body;
  await Survey.findOneAndUpdate(
    {surveyID: surveyID},
    {$set: {versionID: newVersion, dueOn: date}}
  )
  for (const e of elements) {
    const newElementInfo = {
      ...e,
      surveyID: surveyID,
      versionID: newVersion,
    }
    delete newElementInfo._id
    await SurveyElements.findOneAndUpdate(
      {
        surveyID: surveyID,
        elementID: e.elementID,
      },
      {
        $set: {
          ...newElementInfo,
        },
      }
    )
  }
  res.end()
}

export const updateSurvey = async (req, res) => {
  const {elements, answeredQuestions, totalQuestions} = req.body;
  await Survey.findOneAndUpdate(
    {
      surveyID: elements[0].surveyID,
      versionID: elements[0].versionID,
    },
    {
      $set: {
        answeredQuestions: answeredQuestions,
        totalQuestions: totalQuestions,
      },
    }
  )
  for (const element of elements) {
    delete element._id
    await SurveyElements.findOneAndUpdate(
      {
        surveyID: element.surveyID,
        versionID: element.versionID,
        elementID: element.elementID,
      },
      {
        $set: {
          ...element,
        },
      }
    )
  }
  res.end()
}


export const updateSurveyElementImage = async (req, res) => {
  const {element, key} = JSON.parse(req.body.data)
  const image = await readFile(req.file.path);
  const params = {
      Body: image,
      Bucket: process.env.ECODOCS_BUCKET,
      Key: `${element.surveyID}/${element.elementID}/${key}/${req.file.originalname}`,
  };
  const upload = new AWS.S3({ apiVersion: '2006-03-01' })
      .putObject(params)
      .promise();
  await upload;
  const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
  const url = myBucket.getSignedUrl('getObject', signedParams);
  await SurveyElements.findOneAndUpdate(
      {_id: element._id},
      {
          $set: {
              [key]: url,
          },
      }
  )
  res.end()
}

export const completeSurvey = async (req, res) => {
  const {formID, versionID, userEmail} = req.body;
  await Survey.updateMany(
    {formID: formID, versionID: versionID, userEmail: userEmail},
    {
      $set: {
        completedOn: Date.now() / 1000,
        completed: true,
      },
    }
  )
  res.end()
}


export const getSurvey = async (req, res) => {
  const survey = await Survey.findOne({
    formID: req.body.formID,
    versionID: req.body.versionID,
    userEmail: req.body.userEmail,
  })
  const elements = await SurveyElements.find({
    surveyID: survey.surveyID,
    versionID: survey.versionID,
  })
  res.json({survey: survey, elements: elements})
}

export const getSurveys = async (req, res) => {
  const surveys = await Survey.find({
    projectID: req.body.projectID,
  })
  res.json(surveys)
}

export const updateSurveyAttribute = async (req, res) => {
    const {formID, versionID, key, value} = req.body;
    await Survey.findOneAndUpdate(
      {formID: formID, versionID: versionID},
      {
        $set: {
          [key]: value,
        },
      }
    )
    res.end()
}

export const archiveFormSurveysHelper = async (formID, status) => {
  await Survey.updateMany(
    {formID: formID},
    {
      $set: {
        archived: status,
        archivedAt: Date.now() / 1000,
      },
    } 
  )
}

export const deleteSurvey = async (req, res) => {
    const {surveyID} = req.body;
    await Survey.findOneAndDelete({surveyID: surveyID})
    await SurveyElements.deleteMany({surveyID: surveyID})
    AWS.config.update({ region: process.env.ECODOCS_REGION });
    let bucketParams = {
      Bucket: process.env.ECODOCS_BUCKET,
      Prefix: `${surveyID}/`,
    };
    const deleteParams = {
      Bucket: process.env.ECODOCS_BUCKET,
      Delete: { Objects: [] },
    };
    try {
      myBucket.listObjects(bucketParams, function (err, listedObjects) {
        listedObjects.Contents.forEach(({ Key }) => {
          deleteParams.Delete.Objects.push({ Key });
        });
        if (deleteParams.Delete.Objects.length) {
          myBucket.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
          });
        }
      });
    } catch (error) {
      console.log(error)
    }
    res.end()
}

export const copySurvey = async (req, res) => {
    const {formID, newProjectID} = req.body;
    const newFormID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const survey = await Survey.findOne({formID: formID})
    survey.formID = newFormID;
    survey.projectID = newProjectID;
    await updateElementAttributeHelper(survey.elementID, survey.versionID, 'formID', newFormID)
    const newSurveyObject = {}
    for (const key in Object.keys(survey)) {
        if (key !== '_id') {
            newSurveyObject[key] = survey[key]
        }
    }
    const newSurvey = new Survey(newSurveyObject);
    await newSurvey.save();
    res.end()
}

export const getArchivedSurveysHelper = async (projectIDs) => {
  const res = []
  for (const id of projectIDs) {
    const surveys = await Survey.find({
      projectID: id,
      archived: true,
    })
    res.push(...surveys)
  }
  return res
}

export const deleteAllSurveysHelper = async (projectID) => {
  const surveys = await Survey.find({projectID: projectID})
  await Survey.deleteMany({projectID: projectID})
  AWS.config.update({ region: process.env.ECODOCS_REGION });
  for (const survey of surveys) {
    await SurveyElements.deleteMany({surveyID: survey.surveyID})
    let bucketParams = {
      Bucket: process.env.ECODOCS_BUCKET,
      Prefix: `${survey.surveyID}/`,
    };
    const deleteParams = {
      Bucket: process.env.ECODOCS_BUCKET,
      Delete: { Objects: [] },
    };
    try {
      myBucket.listObjects(bucketParams, function (err, listedObjects) {
        listedObjects.Contents.forEach(({ Key }) => {
          deleteParams.Delete.Objects.push({ Key });
        });
        if (deleteParams.Delete.Objects.length) {
          myBucket.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
          });
        }
      });
    } catch (error) {
      console.log(error)
    }
  }
}

export const deleteFormSurveysHelper = async (formID) => {
  const surveys = await Survey.find({formID: formID})
  await Survey.deleteMany({formID: formID})
  AWS.config.update({ region: process.env.ECODOCS_REGION });
  for (const survey of surveys) {
    await SurveyElements.deleteMany({surveyID: survey.surveyID})
    let bucketParams = {
      Bucket: process.env.ECODOCS_BUCKET,
      Prefix: `${survey.surveyID}/`,
    };
    const deleteParams = {
      Bucket: process.env.ECODOCS_BUCKET,
      Delete: { Objects: [] },
    };
    try {
      myBucket.listObjects(bucketParams, function (err, listedObjects) {
        listedObjects.Contents.forEach(({ Key }) => {
          deleteParams.Delete.Objects.push({ Key });
        });
        if (deleteParams.Delete.Objects.length) {
          myBucket.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
          });
        }
      });
    } catch (error) {
      console.log(error)
    }
  }
}