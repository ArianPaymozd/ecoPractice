
import * as dotenv from 'dotenv';
import { find, insert } from '../methods';

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

export async function addNewFolder(req) {
    let {orgCode, folder} = req;
    let newProject = {
      orgCode: orgCode,
      folder: folder
    }
    insert(newProject);
}

export const getFolders = async (req) => {
    const Folder = JSON.parse(await AsyncStorage.getItem('Folder'))
    const folder = await find(Folder, {orgCode: req.orgCode})
    folder
}