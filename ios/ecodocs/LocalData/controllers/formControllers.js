import mongoose from "mongoose";
import FormSchema from "../models/formModel.js";
import { addNewVersionHelper, deleteAllVersionsHelper, getVersionHelper } from "./versionControllers.js";
import { createTagObjectHelper, deleteTagObjectHelper } from "./tagControllers.js";
import { deleteFormElementsHelper, getElementsHelper } from "./elementControllers.js";
import { archiveFormSurveysHelper, deleteAllSurveysHelper, getArchivedSurveysHelper, moveSurvey } from "./surveyControllers.js";

const Form = mongoose.model('Form', FormSchema);

export const createForm = async (req, res) => {
    const {orgCode, projectID, userEmail, userName, formName, projectName, shared, favorite, archived,} = req.body;
    const formID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const versionID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')

    const newForm = new Form({
      formID: formID,
      orgCode: orgCode,
      projectID: projectID,
      userEmail: userEmail,
      userName: userName,
      formName: formName,
      projectName: projectName,
      currentVersion: versionID,
      lastModified: Date.now() / 1000,
      shared: shared,
      favorite: favorite,
      archived: archived,
      width: 612,
      height: 792,
      marginTop: 72,
      marginLeft: 72,
      marginRight: 72,
      marginBottom: 72,
    });
    await addNewVersionHelper({
      formID: formID,
      versionID: versionID,
      versionNumber: 0,
      userEmail: userEmail,
      userName: userName,
    }, [], 792, 612, null, null, true)
    await createTagObjectHelper(formID)
    await newForm.save();
    res.json(formID)
}

export const useTemplate = async (req, res) => {
  const {formID, userEmail, userName, projectID, orgCode, projectName} = req.body;
  const newFormID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
  const versionID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
  const form = await Form.findOne({
    formID: formID,
  })
  const elements = await getElementsHelper(form.formID, form.currentVersion)
  let newFormData = JSON.parse(JSON.stringify(form))
  delete newFormData._id
  newFormData.orgCode = orgCode
  newFormData.formID = newFormID
  newFormData.currentVersion = versionID
  newFormData.userEmail = userEmail
  newFormData.userName = userName
  newFormData.lastModified = Date.now() / 1000
  newFormData.shared = 0
  newFormData.favorite = false
  newFormData.projectID = projectID
  newFormData.projectName = projectName
  const newForm = new Form(newFormData)
  await newForm.save()
  await addNewVersionHelper({
    formID: newFormID,
    versionID: versionID,
    versionNumber: 0,
    userEmail: userEmail,
    userName: userName,
    image: newFormData.image,
  }, [...elements], form.height, form.width, null, null, true)
  await createTagObjectHelper(newFormID)
  res.json(newFormID)
}

export const moveForm = async (req, res) => {
  const {formID, projectID, projectName} = req.body
  await Form.findOneAndUpdate(
    {formID: formID},
    {
      $set: {
        projectID: projectID,
        projectName: projectName,
      },
    }
  )
  await moveSurvey(formID, projectID)
  res.end()
}

export const docUpload = async (req, res) => {
  const {formID,} = req.body;
  //parse elements for differences
  //add new elements
  //create new version
  await Form.findOneAndUpdate(
    {formID: formID},
    {
      $set: {
        //replace 1 with new versionID
        currentVersion: 1,
        lastModified: Date.now() / 1000,
      },
    }
  )
  res.end()
}

export const getProjectFormsHelper = async (projectID) => {
  const forms = await Form.find({
    projectID: projectID,
  })
  return forms
}

export const getForms = async (req, res) => {
    const forms = await Form.find({
      orgCode: req.body.orgCode,
    })
    const global = await Form.find({
      shared: {$gt: 2},
    })
    res.json([...forms, ...global.filter(form => !forms.some(f => f.formID === form.formID))])
}

export const getFormHelper = async (formID) => {
  const form = await Form.findOne({
    formID: formID,
  })
  if (!form) return null
  const elements = await getElementsHelper(form.formID, form.currentVersion)

  return {form: form, elements: elements}
}

export const getForm = async (req, res) => {
  const form = await getFormHelper(req.body.formID)
  res.json(form)
}

export const getFormVersion = async (req, res) => {
    const form = await Form.findOne({
      formID: req.body.formID,
    })
    const elements = await getElementsHelper(form.formID, req.body.versionID)
    const version = await getVersionHelper(form.formID, req.body.versionID)
    console.log("VERSION", version)
    res.json({form: {...form, height: version.height ? version.height : form.height, width: version.width ? version.width : form.width}, elements: elements})
}

export const getFormsByID = async (ids) => {
    const forms = await Form.find({
      formID: {$in: ids},
    })
    return forms
}

export const updateFormAttributeHelper = async (formID, key, value) => {
  await Form.findOneAndUpdate(
    {formID: formID},
    {
      $set: {
        [key]: value,
      },
    }
  )
}

export const updateFormAttribute = async (req, res) => {
    const {formID, key, value} = req.body;
    await updateFormAttributeHelper(formID, key, value);
    res.end()
}

export const archiveForm = async (req, res) => {
    const {formID, status} = req.body;
    await updateFormAttributeHelper(formID, "archived", status);
    await updateFormAttributeHelper(formID, "archivedAt", Date.now() / 1000)
    await archiveFormSurveysHelper(formID, status)
    res.end()
}

export const deleteFormHelper = async (formID) => {
    await Form.findOneAndDelete({
      formID: formID,
    })
    await deleteTagObjectHelper(formID)
    await deleteAllSurveysHelper(formID)
    await deleteAllVersionsHelper(formID)
    await deleteFormElementsHelper(formID)
}

export const deleteForm = async (req, res) => {
  const {formID} = req.body;
  await deleteFormHelper(formID)
  res.end()
}

export const deleteAllForms = async (req, res) => {
  const {projectID} = req.body;
  const forms = await getProjectFormsHelper(projectID)
  for (const form of forms) {
    await deleteFormHelper(form.formID)
  }
  res.end()
}

export const getAllArchivedItems = async (req, res) => {
  const {projectIDs} = req.body
  const forms = []
  for (const id of projectIDs) {
    const projectForms = await Form.find({
      projectID: id,
      archived: true,
    })
    forms.push(...projectForms)
  }
  res.json(forms)
}

export const archiveDelete = async () => {
  const lowestTime = (Date.now() / 1000) - 2592000
  const forms = await Form.find({
    archived: true,
    lastModified: {$lt: lowestTime},
  })
  for (const form of forms) {
    await deleteFormHelper(form.formID)
  }
}
