import { find, insert } from '../methods';


export async function addNewFolder(req) {
    let {orgCode, folder} = req;
    let newProject = {
      orgCode: orgCode,
      folder: folder
    }
    insert(newProject);
}

export const getFoldersController = async (req) => {
    const folder = await find("Folders", {orgCode: req.orgCode})
    return folder
}