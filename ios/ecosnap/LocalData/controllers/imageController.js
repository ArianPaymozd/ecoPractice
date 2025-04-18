import store from "../../../store"
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";

// update the project information based on id
export const getStationImagesHelper = async (stationID) => {
  const images = await find("Images", {stationID: stationID})
  return images
}

export const getStationImagesController = async (req) => {
  const images = await getStationImagesHelper(req.stationID)
  return images
}


export const getProjectImagesHelper = async (projectID) => {
  const images = await find("Images", {projectID: projectID})
  return images
}

export async function uploadPhotoSetController(req) {
  const {images} = req
  for (const image of images) {
    const newImages = await insert("Images", image)
    store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
  }
}

export const updateImageStationName = async (stationID, stationName) => {
  const newImages = await updateMany(
    "Images",
    { stationID: stationID },
    { stationName : stationName }
  )
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}


export async function updateImageController(req) {
  const {stationID, date, dir, image} = JSON.parse(req.data)
  const newImages = await findOneAndUpdate(
    "Images",
    { stationID: stationID, date: date, dir: dir },
    { imageLink : image }
  )

  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}


export async function updateCaptionController(req) {
  const {stationID, date, dir, caption} = req.body
  const newImages = await findOneAndUpdate(
    "Images",
    { stationID: stationID, date: date, dir: dir},
    { caption : caption}
  );
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
  return newImages
}

export const getArchivedImages = async (projectID) => {
  const images = await find('Images', {projectID: projectID, archived: true})
  return images
}

export const archiveStationImages = async (stationID) => {
  const newImages = await updateMany(
    "Images",
    { stationID: stationID },
    { archived: true, archivedAt: Date.now() / 1000 }
  )
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}

export const restoreStationImages = async (stationID) => {
  const newImages = await updateMany(
    "Images",
    { stationID: stationID },
    { archived: false },
  )
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}

export const assignUnsortedImages = async (stationID, projectID, projectName) => {
  const images = await find('Images', {stationID: stationID})
  for (const image of images) {
    if (!image.imageLink || image.imageLink === undefined || image.imageLink.length === 0) continue
    const newImages = await updateMany(
      "Images",
      { stationID: stationID, dir: image.dir, date: image.date },
      { projectID: projectID, projectName: projectName },
    )
    store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
  }

}


export const deleteStationImages = async (stationID) => {
  const newImages = await deleteMany(
    "Images",
    { stationID: stationID },
  )
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}

export const deleteProjectImages = async (projectID) => {
  const newImages = await deleteMany(
    "Images",
    { projectID: projectID },
  )
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}

export async function archiveImage(req) {
  const {stationID, date, dir} = req
  const newImages = await findOneAndUpdate(
    "Images",
    { stationID: stationID, date: date, dir: dir },
    { archived : true, archivedAt: Date.now() / 1000 },
  );
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}

export const restoreImageController = async (req) => {
  const {stationID, date, dir} = req
  const newImages = await findOneAndUpdate(
    "Images",
    { stationID: stationID, date: date, dir: dir },
    { archived : false },
  );
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}



export async function deleteImageController(req) {
  const {stationID, date, dir,} = req
  const newImages = await deleteMany(
    'Images',
    { stationID: stationID, date: date, dir: dir}
  );
  store.dispatch({type: 'snap/replaceImagesModel', payload: newImages})
}

