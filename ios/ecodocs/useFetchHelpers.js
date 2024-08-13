import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUniversalState } from "../Context";
import Config from "../Config";

const useFetchHelpers = () => {

  const {
    orgCode,
    projectID,
    projects,
    userEmail,
    firstName,
    lastName
  } = useUniversalState();




  // FORMS

  const uploadDoc = async (doc) => {
    await fetch(`${Config.ECODOCS_SERVER}/forms/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        orgCode: orgCode,
        projectID: projectID,
        userEmail: userEmail,
        userName: `${firstName} ${lastName}`,
        doc: doc,
      }),
    });
  }
  
  const getTemplates = async () => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/forms/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: projectID,
      }),
    });
    const templatesJson = await data.json()
    return templatesJson
  }

  const getTemplate = async () => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/forms/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        formID: formID,
      }),
    });
    const templateJson = await data.json()
    return templateJson
  }
  
  const createForm = async(newDocName) => {
    const form = {
      orgCode: orgCode,
      projectID: projectID,
      userEmail: userEmail,
      userName: `${firstName} ${lastName}`,
      formName: newDocName,
      projectName: projects.find(project => project.projectID === projectID).projectName,
    }

    await fetch(`${Config.ECODOCS_SERVER}/forms/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(form),
    });
  }

  const updateForm = async(formID, key, value) => {
    await fetch(`${Config.ECODOCS_SERVER}/forms/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          key: key,
          value: value
        }
      ),
    });
  }

  const deleteForm = async(formID) => {
    await fetch(`${Config.ECODOCS_SERVER}/forms/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
        }
      ),
    });
  }




  // ELEMENTS

  const createElements = async(formID, elements, versionID, versionNumber) => {
    await fetch(`${Config.ECODOCS_SERVER}/elements/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          elements: elements,
          versionID: versionID,
          versionNumber: versionNumber
        }
      ),
    });
  }

  const getElements = async(formID) => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/elements/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
        }
      ),
    });
    const elementsJson = await data.json()
    return elementsJson
  }

  const updateElement = async(elementID, versionID, key, value) => {
    await fetch(`${Config.ECODOCS_SERVER}/elements/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          elementID: elementID,
          versionID: versionID,
          key: key,
          value: value
        }
      ),
    });
  }

  const deleteElement = async(elementID, versionID) => {
    await fetch(`${Config.ECODOCS_SERVER}/elements/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          elementID: elementID,
          versionID: versionID
        }
      ),
    });
  }




  // VERSIONS
  
  const createVersion = async(formID, versionID, versionNumber) => {
    await fetch(`${Config.ECODOCS_SERVER}/versions/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          versionID: versionID,
          versionNumber: versionNumber,
          userEmail: userEmail,
          userName: `${firstName} ${lastName}`,
        }
      ),
    });
  }

  const getVersions = async(formID) => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/versions/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
        }
      ),
    });
    const versionsJson = await data.json()
    return versionsJson
  }

  const deleteVersion = async(formID, versionID) => {
    await fetch(`${Config.ECODOCS_SERVER}/versions/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          versionID: versionID
        }
      ),
    });
  }


  

  // SURVEYS

  const createSurvey = async(formID, versionID) => {
    await fetch(`${Config.ECODOCS_SERVER}/surveys/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          userEmail: userEmail,
          userName: `${firstName} ${lastName}`,
          versionID: versionID
        }
      ),
    });
  }

  const getSurvey = async(formID, versionID) => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/survey/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          versionID: versionID
        }
      ),
    });
    const surveyJson = await data.json()
    return surveyJson
  }

  const getSurverys = async() => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/surveys/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          projectID: projectID,
        }
      ),
    });
    const surveysJson = await data.json()
    return surveysJson
  }

  const updateSurvey = async(formID, versionID, key, value) => {
    await fetch(`${Config.ECODOCS_SERVER}/surveys/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          versionID: versionID,
          key: key,
          value: value
        }
      ),
    });
  }

  const deleteSurvey = async(formID, versionID) => {
    await fetch(`${Config.ECODOCS_SERVER}/surveys/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          versionID: versionID
        }
      ),
    });
  } 

  const copySurvey = async(formID, newProjectID) => {
    await fetch(`${Config.ECODOCS_SERVER}/surveys/copy`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          newProjectID: newProjectID
        }
      ),
    });
  }




  // TAGS

  const createTag = async(formID, tag) => {
    await fetch(`${Config.ECODOCS_SERVER}/tags/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          tag: tag
        }
      ),
    });
  }

  const getTags = async(formID) => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/tags/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
        }
      ),
    });
    const tagsJson = await data.json()
    return tagsJson
  }

  const getFormsByTag = async(tag) => {
    const data = await fetch(`${Config.ECODOCS_SERVER}/tags/get-forms`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          tag: tag,
        }
      ),
    });
    const formsJson = await data.json()
    return formsJson
  }

  const deleteTag = async(formID, tag) => {
    await fetch(`${Config.ECODOCS_SERVER}/tags/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          formID: formID,
          tag: tag
        }
      ),
    });
  }




  return {
    uploadDoc,
    getTemplates,
    getTemplate,
    createForm,
    updateForm,
    deleteForm,
    createElements,
    getElements,
    updateElement,
    deleteElement,
    createVersion,
    getVersions,
    deleteVersion,
    createSurvey,
    getSurvey,
    getSurverys,
    updateSurvey,
    deleteSurvey,
    copySurvey,
    createTag,
    getTags,
    getFormsByTag,
    deleteTag
  }
}

export default useFetchHelpers;