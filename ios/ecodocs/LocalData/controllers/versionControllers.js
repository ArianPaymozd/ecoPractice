import mongoose from "mongoose";
import VersionSchema from "../models/versionModel.js";
import { addElementsHelper } from "./elementControllers.js";
import { getFormHelper, updateFormAttributeHelper } from "./formControllers.js";
import { readFile } from 'fs/promises';
import * as dotenv from 'dotenv';
import AWS from 'aws-sdk';

dotenv.config({path: `.env.${process.env.NODE_ENV}`})

AWS.config.update({
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
});

const myBucket = new AWS.S3({
  params: { Bucket: process.env.DOCS_BUCKET },
  region: process.env.DOCS_REGION,
});

const Version = mongoose.model('Version', VersionSchema);

export const addNewVersionHelper = async (version, elements, height, width, image = null, imageData = null, first = false, create = true) => {
    // const {formID, userEmail, userName} = version;
    const id = [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')
    if (!first) {
        const prevVersion = await Version.findOne({formID: version.formID}).sort({versionNumber: -1})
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
            const params = {
                Body: image,
                Bucket: process.env.ECODOCS_BUCKET,
                Key: `${version.formID}/${id}/${imageData.originalname}`,
            };
            console.log(image)
            const upload = new AWS.S3({ apiVersion: '2006-03-01' })
                .putObject(params)
                .promise();
            await upload;
            const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
            const url = myBucket.getSignedUrl('getObject', signedParams);

            version.image = url;
        }

        const newVersion = new Version(version);
        await newVersion.save();
        await updateFormAttributeHelper(version.formID, "lastModified", version.createdOn)
        await updateFormAttributeHelper(version.formID, "currentVersion", version.versionID)
        await updateFormAttributeHelper(version.formID, "image", version.image)
    }
    const newElements = await addElementsHelper(version.formID, version.versionID, version.versionNumber, elements, !create)
    return newElements
}


export const renewFormImagesHelper = async () => {
  const versions = await Version.find()
  for (const version of versions) {
    if (version.image) {
      const expiration = parseInt(version.image.split('Expires=')[1].split('&')[0]);
      if (Date.now() / 1000 > expiration) {
        const form = await getFormHelper(version.formID)
        if (!form) continue
        const fileName = version.image.split("/").pop().split("?")[0]
        const signedParams = {
          Bucket: process.env.ECODOCS_BUCKET,
          Key: `${version.formID}/${version.versionID}/${fileName}`,
          Expires: 2628002
        };
        const url = myBucket.getSignedUrl('getObject', signedParams);
        await Version.findOneAndUpdate({formID: version.formID, versionID: version.versionID}, {image: url})
        if (form.form.currentVersion === version.versionID) {
          console.log("URL", url) 
          await updateFormAttributeHelper(version.formID, "image", url)
        }
      }
    }
  }
}
  

export const addNewVersion = async (req, res) => {
    const {version, elements, create, height, width} = JSON.parse(req.body.data)
    const image = await readFile(req.file.path);
    const createVersion = create === false ? false : true
    const newElements = await addNewVersionHelper(version, elements, height, width, image, req.file, false, createVersion)
    res.json(newElements)
}

export const getVersionHelper = async (formID, versionID) => {
    const version = await Version.findOne({formID: formID, versionID: versionID})
    return version
}

export const getVersions = async (req, res) => {
    const versions = await Version.find({formID: req.body.formID})
    res.json(versions)
}

export const deleteVersion = async (req, res) => {
    const {formID, versionID} = req.body;
    await Version.findOneAndDelete({formID: formID, versionID: versionID})
    AWS.config.update({ region: process.env.ECODOCS_REGION });
    let bucketParams = {
        Bucket: process.env.ECODOCS_BUCKET,
        Prefix: `${formID}/${versionID}/`,
    };
    const deleteParams = {
        Bucket: process.env.ECODOCS_BUCKET,
        Delete: { Objects: [] },
    };
    try {
        myBucket.listObjects(bucketParams, function (err, listedObjects) {
            listedObjects.Contents.forEach(({ Key }) => {
                deleteParams.Delete.Objects.push({ Key });
            });
            if (deleteParams.Delete.Objects.length) {
                myBucket.deleteObjects(deleteParams, function (err, data) {
                    if (err) console.log(err, err.stack); // an error occurred
                });
            }
        });
    } catch (error) {
        console.log(error)
    }
    res.end()
}

export const deleteAllVersionsHelper = async (formID) => {
    await Version.deleteMany({formID: formID})
    AWS.config.update({ region: process.env.ECODOCS_REGION });
    let bucketParams = {
        Bucket: process.env.ECODOCS_BUCKET,
        Prefix: `${formID}/`,
    };
    const deleteParams = {
        Bucket: process.env.ECODOCS_BUCKET,
        Delete: { Objects: [] },
    };
    try {
        myBucket.listObjects(bucketParams, function (err, listedObjects) {
            listedObjects.Contents.forEach(({ Key }) => {
                deleteParams.Delete.Objects.push({ Key });
            });
            if (deleteParams.Delete.Objects.length) {
                myBucket.deleteObjects(deleteParams, function (err, data) {
                    if (err) console.log(err, err.stack); // an error occurred
                });
            }
        });
    } catch (error) {
        console.log(error)
    }
}
