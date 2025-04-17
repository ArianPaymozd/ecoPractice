
import { getElementsHelper, updateElementAttributeHelper } from "./elementControllers.js";
import { getVersionHelper } from "./versionControllers.js";
import { getFormHelper } from "./formControllers.js";
import { addNewRepeat } from "./repeatAssignControllers.js";
import store from "../../../store.js";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { deleteMany, deleteOne, find, findOne, findOneAndUpdate, insert, updateMany } from "../methods.js";



export const addNewSurveyController = async (req) => {
    req.surveyID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const elements = req.elements
    const version = await getVersionHelper(req.formID, req.versionID)
    req.versionNumber = version.versionNumber
    const newElements = []
    for (const element of elements) {
        delete element._id
        const newElementInfo = {
          ...element,
          surveyID: req.surveyID,
          versionID: req.versionID,
          elementID: element.elementID,
          elementType: element.elementType,
          index: element.index,
        }
      newElements.push(newElementInfo)
    }
    const SurveyElements = JSON.parse(await AsyncStorage.getItem("SurveyElements"));
    store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: [...SurveyElements, ...newElements]})
    delete req.elements
    const repeatType = req.repeatType
    delete req.repeatType
    const repeatRule = req.repeatRule
    delete req.repeatRule
    //get version number
    const newSurveys = await insert("Surveys", req)
    store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
    if (req.repeatType) {
      const data = {
        formID: req.formID,
        userEmail: req.userEmail,
        userName: req.userName,
        versionID: req.versionID,
        next: req.dueOn,
        type: repeatType,
        rule: repeatRule,
      }
      await addNewRepeat(data)
    }
}


export const assignRepeatSurvey = async (data) => {
  data.surveyID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
  let elements = await getElementsHelper(data.formID, data.versionID)
  elements = JSON.parse(JSON.stringify(elements))
  const version = await getVersionHelper(data.formID, data.versionID)
  data.versionNumber = version.versionNumber
  const {form} = await getFormHelper(data.formID)
  const newElements = []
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
    newElements.push(newElementInfo)
  }
  const SurveyElements = JSON.parse(await AsyncStorage.getItem("SurveyElements"));
  store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: [...SurveyElements, ...newElements]})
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
    const newSurveys = await insert("Surveys", surveyInfo)
    store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}


export const moveSurvey = async (formID, projectID) => {
  const newSurveys = await updateMany(
    "Surveys",
    {
      formID: formID,
    },
    {
      projectID: projectID,
    }
  )
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}

export const replaceSurveyController = async (req) => {
  const {newVersion, surveyID, elements, date} = req;
  const newSurveys = await findOneAndUpdate(
    "Surveys",
    {surveyID: surveyID},
    {versionID: newVersion, dueOn: date}
  )
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
  const SurveyElements = JSON.parse(await AsyncStorage.getItem("SurveyElements"));
  const newElements = [...SurveyElements].map((element) => {
    if (elements.some((e) => e._id === element._id)) {
      const newElementInfo = {
        ...element,
        surveyID: surveyID,
        versionID: newVersion,
      }
      delete newElementInfo._id

    } else {
      return element;
    }
  })
  store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: newElements})
}

export const updateSurveyController = async (req) => {
  const {elements, answeredQuestions, totalQuestions} = req;
  const newSurveys = await findOneAndUpdate(
    "Surveys",
    {
      surveyID: elements[0].surveyID,
      versionID: elements[0].versionID,
    },
    {
      answeredQuestions: answeredQuestions,
      totalQuestions: totalQuestions,
    }
  )
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
  const SurveyElements = JSON.parse(await AsyncStorage.getItem("SurveyElements"));
  const newElements = [...SurveyElements].map((element) => {
    delete element._id
    if (elements.some((e) => e._id === element._id)) {
      return elements.find((e) => e._id === element._id);
    } else {
      return element;
    }
  })
  store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: newElements})
}


export const updateSurveyElementImageController = async (req) => {
  const {element, key, image} = JSON.parse(req.data)
  const newElements = await findOneAndUpdate(
    "SurveyElements",
      {_id: element._id},
      {
        [key]: image,
      }
  )
  store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: newElements})
}

export const completeSurveyController = async (req) => {
  const {formID, versionID, userEmail} = req;
  const newSurveys =  await updateMany(
    "Surveys",
    {formID: formID, versionID: versionID, userEmail: userEmail},
    {
      completedOn: Date.now() / 1000,
      completed: true,
    }
  )
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}


export const getSurveyController = async (req) => {
  const survey = await findOne(
    "Surveys",{
    formID: req.formID,
    versionID: req.versionID,
    userEmail: req.userEmail,
  })
  const elements = await find(
    "SurveyElements", {
    surveyID: survey.surveyID,
    versionID: survey.versionID,
  })
  return {survey: survey, elements: elements}
}

export const getSurveysController = async (req) => {
  const surveys = await find(
    "Surveys",{
    projectID: req.projectID,
  })
  return surveys
}

export const updateSurveyAttributeController = async (req) => {
    const {formID, versionID, key, value} = req;
    const newSurveys = await findOneAndUpdate(
      "Surveys",
      {formID: formID, versionID: versionID},
      {
        [key]: value,
      }
    )
    store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}

export const archiveFormSurveysHelper = async (formID, status) => {
  const newSurveys = await updateMany(
    "Surveys",
    {formID: formID},
    {
      archived: status,
      archivedAt: Date.now() / 1000,
    } 
  )
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}

export const deleteSurveyController = async (req) => {
    const {surveyID} = req;
    const newSurveys = await deleteOne("Surveys", {surveyID: surveyID})
    const newElements = await deleteMany("SurveyElements", {surveyID: surveyID})
    store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
    store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: newElements})
}

export const copySurveyController = async (req) => {
    const {formID, newProjectID} = req;
    const newFormID = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    const survey = await findOne("Surveys", {formID: formID})
    survey.formID = newFormID;
    survey.projectID = newProjectID;
    await updateElementAttributeHelper(survey.elementID, survey.versionID, 'formID', newFormID)
    const newSurveyObject = {}
    for (const key in Object.keys(survey)) {
        if (key !== '_id') {
            newSurveyObject[key] = survey[key]
        }
    }
    const newSurveys = await insert("Surveys", newSurveyObject)
    store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}

export const getArchivedSurveysHelper = async (projectIDs) => {
  const res = []
  for (const id of projectIDs) {
    const surveys = await find(
      "Surveys",{
      projectID: id,
      archived: true,
    })
    res.push(...surveys)
  }
  return res
}

export const deleteAllSurveysHelper = async (projectID) => {
  const surveys = await find("Surveys", {projectID: projectID})
  const newSurveys = await deleteMany("Surveys", {projectID: projectID})
  const SurveyElements = JSON.parse(await AsyncStorage.getItem("SurveyElements"));
  const newElements = [...SurveyElements].filter((element) => {
    return !surveys.some((survey) => survey.surveyID === element.surveyID)
  })
  store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: newElements})
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}

export const deleteFormSurveysHelper = async (formID) => {
  const surveys = await find("Surveys", {formID: formID})
  const newSurveys = await deleteMany("Surveys", {formID: formID})
  const SurveyElements = JSON.parse(await AsyncStorage.getItem("SurveyElements"));
  const newElements = [...SurveyElements].filter((element) => {
    return !surveys.some((survey) => survey.surveyID === element.surveyID)
  })
  store.dispatch({type: 'ecodocs/replaceSurveyElementsModel', payload: newElements})
  store.dispatch({type: 'ecodocs/replaceSurveysModel', payload: newSurveys})
}