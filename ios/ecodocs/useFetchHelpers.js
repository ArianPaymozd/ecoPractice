import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUniversalState } from "../Context";
import Config from "../Config";
import { getShowPagesController, updateUserAttributeController } from "../ecosphere/LocalData/controllers/userController";
import { createFormController, deleteFormController, docUpload, docUploadController, getFormController, getFormsController, getFormVersionController, moveFormController, updateFormAttributeController, useTemplateController } from "./LocalData/controllers/formControllers";
import { addElementsController, deleteElementController, getElementsController, updateElementAttributeController, updateElementImageController, updateElementsController } from "./LocalData/controllers/elementControllers";
import { addNewVersionController, deleteVersionController, getVersionsController } from "./LocalData/controllers/versionControllers";
import { addNewSurveyController, completeSurveyController, copySurveyController, getSurveyController, getSurveysController, replaceSurveyController, updateSurveyAttributeController, updateSurveyController, updateSurveyElementImageController } from "./LocalData/controllers/surveyControllers";
import { addTagController, deleteTagController, getFormsByTagController, getProjectTagsController, getTagsController } from "./LocalData/controllers/tagControllers";

export const createFetchHelpers = (context) => {
  const {
    orgCode,
    projectID,
    projects,
    userEmail,
    firstName,
    lastName,
  } = useUniversalState();

  // FORMS
  const moveDoc = async (formID, projectID, projectName) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/forms/move`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     formID: formID,
    //     projectID: projectID,
    //     projectName: projectName,
    //   }),
    // });
    await moveFormController({
      formID: formID,
      projectID: projectID,
      projectName: projectName,
    })
  }

  const uploadDoc = async (doc) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/forms/upload`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     orgCode: orgCode,
    //     projectID: projectID,
    //     userEmail: userEmail,
    //     userName: `${firstName} ${lastName}`,
    //     doc: doc,
    //   }),
    // });
    await docUploadController({
      orgCode: orgCode,
      projectID: projectID,
      userEmail: userEmail,
      userName: `${firstName} ${lastName}`,
      doc: doc,
    })
  }
  
  const getTemplates = async () => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/get`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     orgCode: orgCode,
    //   }),
    // });
    // const templatesJson = await data.json()
    // return templatesJson
    const templates = await getFormsController({
      orgCode: orgCode,
    })
    return templates
  }

  const getTemplate = async (formID) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/get-form`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     formID: formID,
    //   }),
    // });
    // const {form, elements} = await data.json()
    // return {template: form, elements: elements}
    const {form, elements} = await getFormController({
      formID: formID,
    })
    return {template: form, elements: elements}
  }

  const getFormVersion = async (formID, version) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/get-version`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     formID: formID,
    //     versionID: version,
    //   }),
    // });
    // const {form, elements} = await data.json()
    // return {template: form, elements: elements}
    const {form, elements} = await getFormVersionController({
      formID: formID,
      versionID: version,
    })
    return {template: form, elements: elements}
  }
  
  const createForm = async(newDocName) => {
    const form = {
      orgCode: orgCode,
      projectID: !projectID.length ? projects.find(p => p.projectName === "Unsorted").projectID : projectID,
      userEmail: userEmail,
      userName: `${firstName} ${lastName}`,
      formName: newDocName,
      shared: 0,
      favorite: false,
      archived: false,
      projectName: !projectID.length ? "Unsorted" : projects.find(project => project.projectID === projectID).projectName,
    }

    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/create`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(form),
    // });
    // const newID = await data.json()
    const newID = await createFormController(form)
    return newID
  }

  const updateForm = async(formID, key, value) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/forms/update`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       key: key,
    //       value: value
    //     }
    //   ),
    // });
    await updateFormAttributeController({
      formID: formID,
      key: key,
      value: value
    })
  }


  const useTemplate = async(formID) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/use-template`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       userEmail: userEmail,
    //       userName: `${firstName} ${lastName}`,
    //       orgCode: orgCode,
    //       projectID: !projectID.length ? projects.find(p => p.projectName === "Unsorted").projectID : projectID,
    //       projectName: !projectID.length ? projects.find(p => p.projectName === "Unsorted").projectName : projects.find(project => project.projectID === projectID).projectName,
    //     }
    //   ),
    // });
    // const newID = await data.json()
    // return newID
    const newID = await useTemplateController({
      formID: formID,
      userEmail: userEmail,
      userName: `${firstName} ${lastName}`,
      orgCode: orgCode,
      projectID: !projectID.length ? projects.find(p => p.projectName === "Unsorted").projectID : projectID,
      projectName: !projectID.length ? projects.find(p => p.projectName === "Unsorted").projectName : projects.find(project => project.projectID === projectID).projectName,
    })
    return newID
  }

  const deleteForm = async(formID) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/forms/delete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //     }
    //   ),
    // });
    await deleteFormController({
      formID: formID,
    })
  }




  // ELEMENTS

  const createElements = async(formID, elements, versionID, versionNumber) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/elements/create`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       elements: elements,
    //       versionID: versionID,
    //       versionNumber: versionNumber
    //     }
    //   ),
    // });
    await addElementsController({
      formID: formID,
      elements: elements,
      versionID: versionID,
      versionNumber: versionNumber
    })
  }

  const getElements = async(formID) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/elements/get`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //     }
    //   ),
    // });
    // const elementsJson = await data.json()
    // return elementsJson
    const elements = await getElementsController({
      formID: formID,
    })
    return elements
  }

  const updateElement = async(elementID, versionID, key, value) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/elements/update`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       elementID: elementID,
    //       versionID: versionID,
    //       key: key,
    //       value: value
    //     }
    //   ),
    // });
    await updateElementAttributeController({
      elementID: elementID,
      versionID: versionID,
      key: key,
      value: value
    })
  }


  const updateElements = async(formID, versionID, versionNumber, elements) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/elements/replace`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       versionNumber: versionNumber,
    //       versionID: versionID,
    //       elements: elements
    //     }
    //   ),
    // });
    await updateElementsController({
      formID: formID,
      versionID: versionID,
      versionNumber: versionNumber,
      elements: elements
    })
  }

  const updateELementImage = async(element, uri) => {
    // let formData = new FormData();
    // let localUri = uri;
    // let filename = localUri.split('/').pop();

    // // Infer the type of the image
    // let match = /\.(\w+)$/.exec(filename);
    // let type = match ? `image/${match[1]}` : 'image';

    // formData.append('image', { uri: localUri, name: filename, type });
    // formData.append(
    //   'data',
    //   JSON.stringify({
    //     element: element,
    //     key: 'image'
    //   })
    // );
    // await fetch(`${Config.ECODOCS_SERVER}/api/elements/image`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: formData
    // });
    await updateElementImageController({
      element: element,
      key: 'image',
      image: uri
    })
  }

  const deleteElement = async(elementID, versionID) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/elements/delete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       elementID: elementID,
    //       versionID: versionID
    //     }
    //   ),
    // });
    await deleteElementController({
      elementID: elementID,
      versionID: versionID
    })
  }




  // VERSIONS
  
  const createVersion = async(formID, elements, height, width, uri, create = true) => {

    // let formData = new FormData();
    // let localUri = uri;
    // let filename = localUri.split('/').pop();

    // // Infer the type of the image
    // let match = /\.(\w+)$/.exec(filename);
    // let type = match ? `image/${match[1]}` : 'image';
    // const newElements = elements.map(element => {
    //   if (element.image !== null && typeof element.image === 'object') {
    //     delete element.image.uri
    //   }
    //   return element
    // })
    // formData.append('image', { uri: localUri, name: filename, type });
    // formData.append(
    //   'data',
    //   JSON.stringify({
    //     version: {
    //       formID: formID,
    //       userEmail: userEmail,
    //       userName: `${firstName} ${lastName}`,
    //     },
    //     height: height,
    //     width: width,
    //     elements: newElements,
    //     create: create
    //   })
    // );
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/versions/create`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: formData
    // });
    // const elementsRes = await data.json()
    // return elementsRes
    const elementsRes = await addNewVersionController({
      version: {
        formID: formID,
        userEmail: userEmail,
        userName: `${firstName} ${lastName}`,
      },
      height: height,
      width: width,
      elements: elements,
      image: uri,
      create: create
    })
    return elementsRes
  }

  const getVersions = async(formID) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/versions/get`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //     }
    //   ),
    // });
    // const versionsJson = await data.json()
    // return versionsJson
    const versions = await getVersionsController({
      formID: formID,
    })
    return versions
  }

  const updateSurveyElementImage = async(element, uri) => {
    // let formData = new FormData();
    // let localUri = uri;
    // let filename = localUri.split('/').pop();

    // // Infer the type of the image
    // let match = /\.(\w+)$/.exec(filename);
    // let type = match ? `image/${match[1]}` : 'image';

    // formData.append('image', { uri: localUri, name: filename, type });
    // formData.append(
    //   'data',
    //   JSON.stringify({
    //     element: element,
    //     key: 'answer_image'
    //   })
    // );
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/image`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: formData
    // });
    await updateSurveyElementImageController({
      element: element,
      key: 'answer_image',
      image: uri
    })
  }


  const deleteVersion = async(formID, versionID) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/versions/delete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       versionID: versionID
    //     }
    //   ),
    // });
    await deleteVersionController({
      formID: formID,
      versionID: versionID
    })
  }


  

  // SURVEYS

  const createSurvey = async(version) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/create`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     version
    //   ),
    // });
    await addNewSurveyController(version)
  }

  const getSurvey = async(formID, versionID, userEmail) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/survey/get`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       versionID: versionID,
    //       userEmail: userEmail
    //     }
    //   ),
    // });
    // const surveyJson = await data.json()
    // return surveyJson
    const survey = await getSurveyController({
      formID: formID,
      versionID: versionID,
      userEmail: userEmail
    })
    return survey
  }

  const getSurveys = async() => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/surveys/get`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       projectID: projectID,
    //     }
    //   ),
    // });
    // const surveysJson = await data.json()
    // return surveysJson
    const surveys = await getSurveysController({
      projectID: projectID,
    })
    return surveys
  }

  const replaceSurvey = async (surveyID, newVersion, elements, date) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/replace`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       surveyID: surveyID,
    //       newVersion: newVersion,
    //       elements: elements,
    //       date: date,
    //     }
    //   ),
    // });
    await replaceSurveyController({
      surveyID: surveyID,
      newVersion: newVersion,
      elements: elements,
      date: date,
    })
  }

  const saveSurvey = async(elements, answeredQuestions, totalQuestions) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/save`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     elements: elements,
    //     answeredQuestions: answeredQuestions,
    //     totalQuestions: totalQuestions
    //   }),
    // });
    await updateSurveyController({
      elements: elements,
      answeredQuestions: answeredQuestions,
      totalQuestions: totalQuestions,
      surveyID: elements[0].surveyID,
      versionID: elements[0].versionID
    })
  }

  const completeSurvey = async(formID, versionID, userEmail) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/complete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     formID: formID,
    //     versionID: versionID,
    //     userEmail: userEmail
    //   }),
    // });
    await completeSurveyController({
      formID: formID,
      versionID: versionID,
      userEmail: userEmail
    })
  }

  const updateSurvey = async(formID, versionID, key, value) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/update`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       versionID: versionID,
    //       key: key,
    //       value: value
    //     }
    //   ),
    // });
    await updateSurveyAttributeController({
      formID: formID,
      versionID: versionID,
      key: key,
      value: value
    })
  }

  const deleteSurvey = async(formID, versionID) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/delete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       versionID: versionID
    //     }
    //   ),
    // });
    await deleteElementController({
      formID: formID,
      versionID: versionID
    })
  } 

  const copySurvey = async(formID, newProjectID) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/surveys/copy`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       newProjectID: newProjectID
    //     }
    //   ),
    // });
    await copySurveyController({
      formID: formID,
      newProjectID: newProjectID
    })
  }




  // TAGS

  const createTag = async(formID, tag) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/tags/create`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       tag: tag
    //     }
    //   ),
    // });
    await addTagController({
      formID: formID,
      tag: tag
    })
  }

  const getTags = async(formID) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/tags/get`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //     }
    //   ),
    // });
    // const tagsJson = await data.json()
    // return tagsJson
    const tags = await getTagsController({
      formID: formID,
    })
    return tags
  }

  const getProjectTags = async() => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/tags/get-project`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       projectID: projectID,
    //     }
    //   )
    // });
    // const tagsJson = await data.json()
    // return tagsJson
    const tags = await getProjectTagsController({
      projectID: projectID,
    })
    return tags
  }

  const getFormsByTag = async(tag) => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/tags/get-forms`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       tag: tag,
    //     }
    //   ),
    // });
    // const formsJson = await data.json()
    // return formsJson
    const forms = await getFormsByTagController({
      tag: tag,
    })
    return forms
  }

  const getMostUsedTags = async() => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/api/tags/get-most-used`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      }
    });
    const tagsJson = await data.json()
    return tagsJson
  }

  const deleteTag = async(formID, tag) => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/tags/delete`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: formID,
    //       tag: tag
    //     }
    //   ),
    // });
    await deleteTagController({
      formID: formID,
      tag: tag
    })
  }

  const updateShowCanvasDelete = async (value) => {
    // await updateUserAttributeController({
    //   value: value,
    //   key: 'show_canvas_delete'
    // })
    // await fetch(`${Config.ECOSPHERE_SERVER}/api/user/update-attribute`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       userEmail: userEmail,
    //       value: value,
    //       key: 'show_canvas_delete'
    //     }
    //   ),
    // });
    await updateUserAttributeController({
      value: value,
      key: 'show_canvas_delete',
      userEmail: userEmail
    })
    // const userJson = await res.json()
  }

  const updateShowSubmitResponse = async (value) => {
    // await updateUserAttributeController({
    //   value: value,
    //   key: 'show_submit_response'
    // })
    // await fetch(`${Config.ECOSPHERE_SERVER}/api/user/update-attribute`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       userEmail: userEmail,
    //       value: value,
    //       key: 'show_submit_response'
    //     }
    //   ),
    // });
    await updateUserAttributeController({
      value: value,
      key: 'show_submit_response',
      userEmail: userEmail
    })
    // const userJson = await res.json()
  }

  const getShowPages = async () => {
    const userJson = await getShowPagesController()
    // const data = await fetch(`${Config.ECOSPHERE_SERVER}/api/user/get-shown`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify({
    //     userEmail: userEmail
    //   })
    // });
    // const userJson = await data.json()
    return userJson
  }




  return {
    moveDoc,
    uploadDoc,
    getTemplates,
    getTemplate,
    getFormVersion,


    createForm,
    updateForm,
    deleteForm,


    createElements,
    getElements,
    updateElement,
    updateElements,
    updateELementImage,
    deleteElement,


    createVersion,
    getVersions,
    deleteVersion,


    createSurvey,
    updateSurveyElementImage,
    getSurvey,
    getSurveys,
    saveSurvey,
    updateSurvey,
    replaceSurvey,
    completeSurvey,
    deleteSurvey,
    copySurvey,


    createTag,
    getTags,
    getProjectTags,
    getMostUsedTags,
    getFormsByTag,
    deleteTag,


    updateShowCanvasDelete,
    updateShowSubmitResponse,
    useTemplate,
    getShowPages,
  }
}

const useFetchHelpers = () => {
  const universalState = useUniversalState();
  return createFetchHelpers(universalState);
};

export default useFetchHelpers;