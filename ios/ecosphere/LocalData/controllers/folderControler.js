import store from '../../../store';
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";


export async function addNewFolderController(req) {
    let {orgCode, folder} = req;
    let newProject = {
      orgCode: orgCode,
      folder: folder
    }
    const newFolders = await insert("Folders", newProject);
    store.dispatch({type: 'sphere/replaceFoldersModel', payload: newFolders})
    return newFolders
}

export const getFoldersController = async (req) => {
    const folder = await find("Folders", {orgCode: req.orgCode})
    return folder
}