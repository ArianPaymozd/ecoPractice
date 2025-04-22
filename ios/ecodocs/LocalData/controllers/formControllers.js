
import { addNewVersionHelper, deleteAllVersionsHelper, getVersionHelper } from "./versionControllers.js";
import { createTagObjectHelper, deleteTagObjectHelper } from "./tagControllers.js";
import { deleteFormElementsHelper, getElementsHelper } from "./elementControllers.js";
import { archiveFormSurveysHelper, deleteAllSurveysHelper, getArchivedSurveysHelper, moveSurvey } from "./surveyControllers.js";
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import store from "../../../store.js";

export const createFormController = async (req) => {
    const {orgCode, projectID, userEmail, userName, formName, projectName, shared, favorite, archived,} = req;
    const formID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const versionID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')

    const newForm = {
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
    };
    await addNewVersionHelper({
      formID: formID,
      versionID: versionID,
      versionNumber: 0,
      userEmail: userEmail,
      userName: userName,
    }, [], 792, 612, null, null, true)
    await createTagObjectHelper(formID)
    const newForms = await insert("Forms", newForm)
    store.dispatch({type: 'docs/replaceFormsModel', payload: newForms})
    return formID
}

export const useTemplateController = async (req) => {
  const {formID, userEmail, userName, projectID, orgCode, projectName} = req;
  const newFormID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
  const versionID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
  const form = await findOne(
    "Forms",{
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
  const newForms = await insert("Forms", newFormData)
  store.dispatch({type: 'docs/replaceFormsModel', payload: newForms})
  await addNewVersionHelper({
    formID: newFormID,
    versionID: versionID,
    versionNumber: 0,
    userEmail: userEmail,
    userName: userName,
    image: newFormData.image,
  }, [...elements], form.height, form.width, null, null, true)
  await createTagObjectHelper(newFormID)
  return newFormID
}

export const moveFormController = async (req) => {
  const {formID, projectID, projectName} = req
  const newForms = await findOneAndUpdate(
    "Forms",
    {formID: formID},
    {
      projectID: projectID,
      projectName: projectName,
    }
  )
  await moveSurvey(formID, projectID)
  console.log("FORM MOVED", newForms.find(form => form.formID === formID))
  store.dispatch({type: 'docs/replaceFormsModel', payload: newForms})
}

export const docUploadController = async (req) => {
  const {formID,} = req;
  //parse elements for differences
  //add new elements
  //create new version
  const newForms = await findOneAndUpdate(
    "Forms",
    {formID: formID},
    {
      //replace 1 with new versionID
      currentVersion: 1,
      lastModified: Date.now() / 1000,
    }
  )
  store.dispatch({type: 'docs/replaceFormsModel', payload: newForms})
}

export const getProjectFormsHelper = async (projectID) => {
  const forms = await find(
    "Forms", {
    projectID: projectID,
  })
  return forms
}

export const getFormsController = async (req) => {
    const forms = await find(
      "Forms", {
      orgCode: req.orgCode,
    })
    console.log("FORMS CONTROLLER", forms)
    // const global = await find(
    //   "Forms", {
    //   shared: {$gt: 2},
    // })
    return [...forms,]
}

export const getFormHelper = async (formID) => {
  const form = await findOne(
    "Forms",{
    formID: formID,
  })
  if (!form) return null
  const elements = await getElementsHelper(form.formID, form.currentVersion)

  return {form: form, elements: elements}
}

export const getFormController = async (req) => {
  const form = await getFormHelper(req.formID)
  return form
}

export const getFormVersionController = async (req) => {
    const form = await findOne(
      "Forms",{
      formID: req.formID,
    })
    const elements = await getElementsHelper(form.formID, req.versionID)
    const version = await getVersionHelper(form.formID, req.versionID)
    return {form: {...form, height: version.height ? version.height : form.height, width: version.width ? version.width : form.width}, elements: elements}
}

export const getFormsByID = async (ids) => {
    const forms = await find(
      "Forms", {
      formID: {$in: ids},
    })
    return forms
}

export const updateFormAttributeHelper = async (formID, key, value) => {
  const newForms = await findOneAndUpdate(
    "Forms",
    {formID: formID},
    {
      [key]: value,
    }
  )
  store.dispatch({type: 'docs/replaceFormsModel', payload: newForms})
}

export const updateFormAttributeController = async (req) => {
    const {formID, key, value} = req;
    await updateFormAttributeHelper(formID, key, value);
}

export const archiveFormController = async (req) => {
    const {formID, status} = req;
    await updateFormAttributeHelper(formID, "archived", status);
    await updateFormAttributeHelper(formID, "archivedAt", Date.now() / 1000)
    await archiveFormSurveysHelper(formID, status)
}

export const deleteFormHelper = async (formID) => {
    const newForms = await findOneAndDelete(
      "Forms", {
      formID: formID,
    })
    store.dispatch({type: 'docs/replaceFormsModel', payload: newForms})
    await deleteTagObjectHelper(formID)
    await deleteAllSurveysHelper(formID)
    await deleteAllVersionsHelper(formID)
    await deleteFormElementsHelper(formID)
}

export const deleteFormController = async (req) => {
  const {formID} = req;
  await deleteFormHelper(formID)
}

export const deleteAllFormsController = async (req) => {
  const {projectID} = req;
  const forms = await getProjectFormsHelper(projectID)
  for (const form of forms) {
    await deleteFormHelper(form.formID)
  }
}

export const getAllDocsArchivedItemsController = async (req) => {
  const {projectIDs} = req
  const forms = []
  for (const id of projectIDs) {
    const projectForms = await find(
      "Forms", {
      projectID: id,
      archived: true,
    })
    forms.push(...projectForms)
  }
  return forms
}

