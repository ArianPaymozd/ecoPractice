import store from '../../../store.js';
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import { archiveStationImages, assignUnsortedImages, deleteProjectImages, deleteStationImages, getArchivedImages, getProjectImagesHelper, getStationImagesHelper, restoreStationImages, updateImageStationName } from './imageController.js';

// add new project to user object

export async function addNewStationController(req) {
  const {projectID, projectName, creator, stationName, stationID, numDirections, oneOff} = req
  const stationLength = await find('Stations', { projectID: projectID })
  const stationNumber = stationLength === null ? 1 : stationLength.filter(i => i.archived !== true).length + 1
  const newStation = {
    projectID: projectID === undefined || projectID === null || !projectID.length ? `unsorted` : projectID,
    projectName: projectName,
    name: creator,
    stationID: stationID && stationID !== undefined && stationID.length ? stationID : [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
    stationNumber: stationNumber,
    stationName: stationName && stationName !== undefined && stationName.length ? stationName : ``,
    archived: false,
    stationLng: 0,
    stationLat: 0,
    favorite: false,
    numDirections: numDirections,
    oneOff: oneOff && oneOff !== undefined ? oneOff : false
  }
  const newStations = await insert("Stations", newStation)
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  return newStations
}

export const assignUnsortedStationController = async (req) => {
  const {projectID, stationID, projectName} = req
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: stationID },
    { projectID: projectID, projectName: projectName }
  );
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  await assignUnsortedImages(stationID, projectID, projectName)
}

export async function getStationsController(req) {
  const {projectID} = req
  const stations = await find('Stations', { projectID: projectID });
  const images = await getProjectImagesHelper(projectID)
  return {stations: stations, images: images}
}

export async function getStation(req) {
  const {stationID} = req
  const station = await findOne(
    "Stations",
    { stationID: stationID }
  );
  const images = await getStationImagesHelper(stationID)
  return {station: station, images: images}
}

export const getProjectThumbnailsController = async (req) => {
  const {projectID} = req
  const stations = await find(
    "Stations",
    { projectID: projectID }
  );
  let thumbnails = {}
  for (const station of stations) {
    const images = await getStationImagesHelper(station.stationID)
    if (images.length > 0) {
      const sorted = images.sort((a, b) => {
        a.date - b.date
      })
      const firstImage = sorted[0]
      const secondImage = sorted[1]
      thumbnails[station.stationID] = [firstImage, secondImage]
    }
  }
  return thumbnails
}


export async function relocateStationController(req) {
  const {lat, lng, stationID} = req
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: stationID },
    { stationLat : lat, stationLng: lng }
  );
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  return newStations
}


export async function favoriteStationController(req) {
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: req.stationID },
    { favorite : req.favorite }
  );
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  return newStations
}


export async function renameStationController(req) {
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: req.stationID },
    { stationName: req.newName  }
  );
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  await updateImageStationName(req.stationID, req.newName)
  return newStations
}



// delete the project from the database.

export async function archiveStationController(req) {
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: req.stationID },
    { archived: true, archivedAt: Date.now() / 1000  }
  );
  console.log("ARCHIVESTATION", newStations.find(i => i.stationID === req.stationID))
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  await archiveStationImages(req.stationID)
  return newStations
}

export const restoreStationController = async (req) => {
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: req.stationID },
    { archived: false  }
  );
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  await restoreStationImages(req.stationID)
}

export const markManualStationController = async (req) => {
  const newStations = await findOneAndUpdate(
    "Stations",
    { stationID: req.stationID },
    { manual: true  }
  )
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
}

export const deleteStationHelper = async (stationID) => {
  const newStations = await deleteOne(
    "Stations",
    { stationID: stationID }
  );
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  await deleteStationImages(stationID)
  return newStations
}


export async function deleteStationController(req) {
  const newStations = await deleteStationHelper(req.stationID)
  return newStations
}

export const deleteProjectStationsController = async (req) => {
  const newStations = await deleteMany('Stations', {projectID: req.projectID})
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
  await deleteProjectImages(req.projectID)
}

export const deleteOrgStationsController = async (req) => {
  const {projects} = req
  for (const projectID of projects) {
    const newStations = await deleteMany(
      "Stations",
      {projectID: projectID}
    );
    store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
    await deleteProjectImages(projectID)
  }
}

export const getAllArchivedItemsController = async (req) => {
  let stationsRes = []
  let imagesRes = []
  for (const projectID of req.projects) {
    const stations = await find(
      "Stations",
      { projectID: projectID, archived: true }
    );
    const images = await getArchivedImages(projectID)
    if (stations) stationsRes = [...stationsRes, ...stations]
    if (images) imagesRes = [...imagesRes, ...images]
  }
  return {images: imagesRes, stations: stationsRes}
}

export const archiveDelete = async () => {
  const lowestTime = (Date.now() / 1000) - 2592000
  const stations = await find(
    "Stations",
    { 
      archived: true,
      lastModified: {$lt: lowestTime},
    }
);
  for (const station of stations) {
    deleteStationHelper(station.stationID)
  }
}



export const mergeStation = async (req) => {
  const {stationID, newStationID, newProjectID, projectName, newAssetName} = req
  let images = await getStationImagesHelper(stationID)
  for (const image of images) {
    const newImage = {
      projectID: newProjectID,
      stationID: newStationID,
      projectName: projectName,
      stationName: newAssetName,
      date: image.date,
      dir: image.dir,
      bearingAngle: image.bearingAngle,
      distance: image.distance,
      imageLink: image.imageLink,
      archived: image.archived === true,
      archivedAt: image.archivedAt ? image.archivedAt : null,
      caption: image.caption,
      imgLat: image.imgLat,
      imgLng: image.imgLng,
    }
    const newImages = await insert("Images", newImage)
    store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
  }
}


export const copyStation = async (req) => {
  const {stationID, newStationID, newProjectID, creator, projectName} = req
  let images = await getStationImagesHelper(stationID)
  const station = await findOne(
    "Stations",
    { stationID: stationID }
  )
  for (const image of images) {
    const newImage = {
      projectID: newProjectID,
      stationID: newStationID,
      date: image.date,
      dir: image.dir,
      stationName: station.stationName,
      projectName: projectName,
      bearingAngle: image.bearingAngle,
      distance: image.distance,
      imageLink: image.imageLink,
      archived: image.archived === true,
      archivedAt: image.archivedAt ? image.archivedAt : null,
      caption: image.caption,
      imgLat: image.imgLat,
      imgLng: image.imgLng,
    }
    const newImages = await insert("Images", newImage)
    store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
  }
  const newStation = {
    projectID: newProjectID,
    projectName: projectName,
    name: creator,
    stationID: newStationID,
    stationNumber: station.stationNumber,
    stationName: station.stationName,
    archived: station.archived === true ,
    archivedAt: station.archivedAt ? station.archivedAt : null,
    stationLng: station.stationLng,
    stationLat: station.stationLat,
    favorite: station.favorite === true,
    oneOff: station.oneOff === true,
    numDirections: station.numDirections,
  }
  const newStations = await insert("Stations", newStation)
  store.dispatch({type: 'snap/replaceStationsModel', payload: newStations})
}
