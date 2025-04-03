import mongoose from 'mongoose';
import FolderSchema from '../models/folderModel.js';
import * as dotenv from 'dotenv';
import Folder2Schema from '../models/folder2Model.js';

const Folder2 = mongoose.model('Folder2', Folder2Schema);
dotenv.config({path: `.env.${process.env.NODE_ENV}`})

export async function addNewFolder(req, res) {
    let {orgCode, folder} = req.body;
    let newProject = new Folder2({
      orgCode: orgCode,
      folder: folder
    });
    await newProject.save();
    res.json("Added")
}

export const getFolders = async (req, res) => {
    const folder = await Folder2.find({orgCode: req.body.orgCode})
    res.json(folder)
}