// CREATE

import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../../Config';
const REACT_APP_ECOSCAN_SERVER = Config.ECOSCAN_SERVER;
const REACT_APP_ECOSNAP_SERVER = Config.ECOSNAP_SERVER;
const REACT_APP_ECODOCS_SERVER = Config.ECODOCS_SERVER;
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

export const createOrg = async (orgCode, tier, name) => {
  const createdOrgData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/create`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      orgCode: orgCode,
      subscriptionTier: tier,
      orgName: name,
    }),
  });
  const createdOrg = await createdOrgData.json();
  return createdOrg;
};

export const joinOrg = async (userEmail, orgCode, role) => {
  await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/join`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userEmail: userEmail,
      orgCode: orgCode,
      role: role,
    }),
  });
};

export const createOrgInvite = async (recipientEmail, orgCode) => {
  await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/invite`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userEmail: recipientEmail,
      orgCode: orgCode,
    }),
  });
};

export const createProject = async (falsyObject, orgCode) => {
  const projectIDData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project`, {
    method: 'PUT',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projObj: falsyObject,
      orgCode: orgCode,
    }),
  });
  const projectID = await projectIDData.text();
  return projectID;
};

export const createProjectObject = async (orgCode) => {
  const projectIDData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/create-project-object`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      orgCode: orgCode,
    }),
  });
  const projectID = await projectIDData.text();
  return projectID;
};

export const createAAObject = async (projectID) => {
  await fetch(`${REACT_APP_ECOSCAN_SERVER}/api/create-aa-object`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    },
    body: JSON.stringify({
      projectID: projectID,
    }),
  });
};

export const createStationObject = async (projectID) => {
  try {
    await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: projectID,
      }),
    });
  } catch (error) {
    console.log(error);
  }
};

export const createDoc = async (projectID, docName) => {
  await fetch(`${REACT_APP_ECODOCS_SERVER}/api/project/create`, {
    method: 'PUT',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      projectID: projectID,
      diffs: [],
      form: {},
      docID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
      docName: docName,
    }),
  });
};

export const createAA = async (falsyAAObject, projectID) => {
  const aaIDData = await fetch(`${REACT_APP_ECOSCAN_SERVER}/api/project`, {
    method: 'PUT',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projObj: falsyAAObject,
      projectID: projectID,
    }),
  });
  const aaID = await aaIDData.json();
  return aaID;
};

export const createStation = async (projectID, id, name, projectName, creator) => {
  const stationIDData = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project`, {
    method: 'PUT',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projObj: {
        stationName: name,
        stationID: id,
        images: [],
        projectName: projectName,
        name: creator,
        stationData: {},
      },
      projectID: projectID,
    }),
  });
  const stationID = await stationIDData.json();
  return stationID;
};

// DELETE

export const deleteProject = async (projectID) => {
  await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project`, {
    method: 'DELETE',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projectID: projectID,
      status: true,
    }),
  });
};

export const deleteAA = async (aaID) => {
  await fetch(`${REACT_APP_ECOSCAN_SERVER}/api/project`, {
    method: 'DELETE',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      aaID: aaID,
    }),
  });
};

export const deleteStation = async (stationID) => {
  await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project`, {
    method: 'DELETE',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      stationID: stationID,
    }),
  });
};

// READ

export const getProjects = async (orgCode) => {
  const projectData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/projects`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      orgCode: orgCode,
    }),
  });

  const project = await projectData.json();
  
  return project;
};

export const getPermissions = async (userEmail) => {
  const permissionsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/get-user`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userEmail: userEmail }),
  });
  const permissions = await permissionsData.json();
  return permissions
}

export const getAAs = async (projectID) => {
  const aaData = await fetch(`${REACT_APP_ECOSCAN_SERVER}/api/projects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    },
    body: JSON.stringify({
      projectID: projectID,
    }),
  });
  const aas = await aaData.json();
  return aas;
};

export const getStations = async (projectID) => {
  try {
    const stationData = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        projectID: projectID,
      }),
    });
    const stations = await stationData.json();
    return stations;
  } catch (error) {
    console.log(error);
  }
};

export const getDocs = async (projectID) => {
  const formsData = await fetch(`${REACT_APP_ECODOCS_SERVER}/api/projects/form`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      public: false,
      projectID: projectID,
    }),
  });
  const forms = await formsData.json();
  return forms;
};

// UPDATE

export const editProject = async (projectID, projObj, setPopupMsgState, setClearPopupState) => {
  try {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/projects`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: projectID,
        projObj: projObj,
      }),
    });

    if (!data.ok) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
      throw new Error('Network response was not ok');
    } else {
      setPopupMsgState({ message: 'Your project has been updated.', success: true });
      setClearPopupState(true);
    }
  } catch (error) {
    console.log('Network response was not ok');
  }
};

export const editAA = async (aaID, aaName) => {
  await fetch(`${REACT_APP_ECOSCAN_SERVER}/api/project/update-value`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      aaID: aaID,
      key: 'aaName',
      value: aaName,
    }),
  });
};

export const editStation = async (stationID, stationName, setPopupMsgState, setClearPopupState) => {
  try {
    const data = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project/rename`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        stationID: stationID,
        newName: stationName,
      }),
    });

    if (!data.ok) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
      throw new Error('Network response was not ok');
    } else {
      setPopupMsgState({ message: 'Your asset has been updated.', success: true });
      setClearPopupState(true);
    }
  } catch (error) {
    console.log('Network response was not ok');
  }
};

// CHECKS

export const checkToken = async (token) => {
  const tokenData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/tokens`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${token}`,
      'Content-Type': 'application/json',
    },
  });
  const tokenRes = await tokenData.json();
  return tokenRes;
};

export const checkTrial = async (key) => {
  const tokenData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/stripe/check-trial`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      key: key,
    }),
  });
  const tokenRes = await tokenData.json();
  return tokenRes;
};

export const checkOrg = async (setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, returnHasRequest = false) => {
  const orgData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/org`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userEmail: userEmail }),
  });
  const { orgs, lastOrg } = await orgData.json();
  setOrgs(orgs);
  if (orgs.length === 0) {
    return returnHasRequest ? { hasOrg: false, hasRequest: false } : false;
  } else {
    const curOrg =
      lastOrg && orgs.filter((org) => org.orgCode === lastOrg).length ?
        orgs.filter((org) => org.orgCode === lastOrg)[0]
      : orgs[0];
    setOrgCode(curOrg.orgCode);
    if (curOrg.logo) setLogo(curOrg.logo);
    if (curOrg.customerID) await AsyncStorage.setItem('customerID', JSON.stringify(curOrg.customerID));
    if (curOrg.transferRequests.length > 0) {
      setHasRequest(true);
    }

    // UNCOMMENT FOR TESTING

    // if (obj[0].transferRequests.length >= 0) {
    //   setHasRequest(true);
    // }
    // return returnHasRequest ? { hasOrg: true, hasRequest: true } : true;

    return returnHasRequest ? { hasOrg: true, hasRequest: curOrg.transferRequests.length > 0, orgs: orgs } : true;
  }
};

export const updateLastOrg = async (userEmail, orgCode) => {
  await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/update-last-org`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userEmail: userEmail,
      orgCode: orgCode,
    }),
  });
};

// LOGIN/SIGNUP

export const loginUserFetch = async (credentials) => {
  const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  return data;
};

export const signUpUserFetch = async (credentials) => {
  const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/confirm`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  return data;
};

// FAVORITE

export const favoriteProject = async (projectID, status) => {
  await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/favorite`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projectID: projectID,
      status: status,
    }),
  });
};

export const favoriteAA = async (aaID, status) => {
  await fetch(`${REACT_APP_ECOSCAN_SERVER}/api/project/favorite`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      aaID: aaID,
      favorite: status,
    }),
  });
};
export const favoriteStation = async (stationID, status) => {
  await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/project/favorite`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      stationID: stationID,
      favorite: status,
    }),
  });
};

export const moveProject = async (projectID, folder) => {
  await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/move`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projectID: projectID,
      folder: folder,
    }),
  });
};

export const createFolder = async (orgCode, folder, setPopupMsgState, setClearPopupState) => {
  try {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/folder`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        folder: folder,
      }),
    });

    if (!data.ok) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
      throw new Error('Network response was not ok');
    } else {
      setPopupMsgState({ message: `${folder} has been created.`, success: true });
      setClearPopupState(true);
    }
  } catch (error) {
    console.log('Network response was not ok');
  }
};

export const getFolders = async (orgCode) => {
  const foldersData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/folder`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      orgCode: orgCode,
    }),
  });
  const folders = await foldersData.json();
  return folders;
};

export const updateProfilePicture = async (userEmail, image, fileName) => {
  let localUri = image.uri;
  let filename = localUri.split('/').pop();

  // Infer the type of the image
  let match = /\.(\w+)$/.exec(filename);
  let type = match ? `image/${match[1]}` : image;

  // Prepare the formData
  let formData = new FormData();
  formData.append('image', { uri: localUri, name: filename, type });
  formData.append(
    'data',
    JSON.stringify({
      userEmail: userEmail,
      fileName: filename,
    })
  );
  const imageLinkData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/profile-picture`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    },
    body: formData,
  });
  const imageLink = await imageLinkData.json();
  return imageLink;
};

export const updateLogo = async (orgCode, image) => {
  let localUri = image.uri;
  let filename = localUri.split('/').pop();

  // Infer the type of the image
  let match = /\.(\w+)$/.exec(filename);
  let type = match ? `image/${match[1]}` : image;

  // Prepare the formData
  let formData = new FormData();
  formData.append('image', { uri: localUri, name: filename, type });
  formData.append(
    'data',
    JSON.stringify({
      orgCode: orgCode,
      fileName: filename,
    })
  );
  const imageLinkData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/logo`, {
    method: 'POST',
    headers: {
      Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    },
    body: formData,
  });
  const imageLink = await imageLinkData.json();
  return imageLink;
};
