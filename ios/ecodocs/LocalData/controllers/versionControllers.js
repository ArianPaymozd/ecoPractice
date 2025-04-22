
import store from "../../../store.js";
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import { addElementsHelper } from "./elementControllers.js";
import { getFormHelper, updateFormAttributeHelper } from "./formControllers.js";

export const addNewVersionHelper = async (version, elements, height, width, image = null, imageData = null, first = false, create = true) => {
    // const {formID, userEmail, userName} = version;
    const id = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    if (!first) {
        const prevVersions = await find("Versions", {formID: version.formID})
        const prevVersion = prevVersions.sort((a, b) => b.versionNumber - a.versionNumber)[0]
        console.log("PREV VERSION", prevVersions)
        version.versionNumber = prevVersion.versionNumber + 1
        if (!create) version.versionID = prevVersion.versionID
    } else {
        version.versionNumber = 0
    }
    if (create) {
        version.versionID = id
        version.createdOn = Date.now() / 1000;
        version.height = parseInt(height);
        version.width = parseInt(width);
        console.log("DIMENTIONS", version.height, version.width)
        if (image !== null) {
            // const params = {
            //     Body: image,
            //     Bucket: process.env.ECODOCS_BUCKET,
            //     Key: `${version.formID}/${id}/${imageData.originalname}`,
            // };
            // console.log(image)
            // const upload = new AWS.S3({ apiVersion: '2006-03-01' })
            //     .putObject(params)
            //     .promise();
            // await upload;
            // const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
            // const url = myBucket.getSignedUrl('getObject', signedParams);

            version.image = image;
        }
        const newVersions = await insert("Versions", version)
        store.dispatch({type: "docs/replaceVersionModel", payload: newVersions})
        await updateFormAttributeHelper(version.formID, "lastModified", version.createdOn)
        await updateFormAttributeHelper(version.formID, "currentVersion", version.versionID)
        await updateFormAttributeHelper(version.formID, "image", version.image)
    }
    const newElements = await addElementsHelper(version.formID, version.versionID, version.versionNumber, elements, !create)
    return newElements
}

  

export const addNewVersionController = async (req) => {
    const {version, elements, create, height, width, image} = req
    const createVersion = create === false ? false : true
    const newElements = await addNewVersionHelper(version, elements, height, width, image, req.file, false, createVersion)
    return newElements
}

export const getVersionHelper = async (formID, versionID) => {
    const version = await findOne("Versions", {formID: formID, versionID: versionID})
    return version
}

export const getVersionsController = async (req) => {
    const versions = await find("Versions", {formID: req.formID})
    return versions
}

export const deleteVersionController = async (req) => {
    const {formID, versionID} = req;
    const newVersions = await deleteOne("Versions", {formID: formID, versionID: versionID})
    store.dispatch({type: "docs/replaceVersionModel", payload: newVersions})
}

export const deleteAllVersionsHelper = async (formID) => {
    const newVersions = await deleteMany({formID: formID})
    store.dispatch({type: "docs/replaceVersionModel", payload: newVersions})
}
