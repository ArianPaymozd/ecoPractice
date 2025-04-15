import mongoose from "mongoose";
import ElementSchema from "../models/elementModel.js";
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

const Element = mongoose.model('Element', ElementSchema);

export const addElementsHelper = async (formID, versionID, versionNumber, elements, replace = false) => {
    elements = JSON.stringify(elements)
    elements = JSON.parse(elements)
    for (const element of [...elements]) {
        if (!replace) {
            delete element._id;
            const newElement = new Element({
                ...element,
                formID: formID,
                versionID: versionID,
                versionNumber: versionNumber,
            });
            await newElement.save();
        } else {
            const id = element._id;
            delete element._id;
            delete element.__v;
            delete element.formID;
            delete element.versionID;
            delete element.versionNumber
            element.index = element.index ? parseInt(element.index) : 0
            console.log(element, id)
            await Element.findOneAndUpdate(
                {_id: id},
                {
                    $set: {
                        ...element,
                    },
                }
            )
        }
    }
    const newElements = Element.find({formID: formID, versionID: versionID})
    return newElements
}

export const updateElements = async (req, res) => {
    const {formID, versionID, versionNumber, elements} = req.body;
    const newElements = await addElementsHelper(formID, versionID, versionNumber, elements, true);
    res.json(newElements)
}

export const updateElementImage = async (req, res) => {
    const {element, key} = JSON.parse(req.body.data)
    const image = await readFile(req.file.path);
    const params = {
        Body: image,
        Bucket: process.env.ECODOCS_BUCKET,
        Key: `${element.formID}/${element.elementID}/${key}/${req.file.originalname}`,
    };
    const upload = new AWS.S3({ apiVersion: '2006-03-01' })
        .putObject(params)
        .promise();
    await upload;
    const signedParams = { Bucket: params.Bucket, Key: params.Key, Expires: 2628002 };
    const url = myBucket.getSignedUrl('getObject', signedParams);
    await Element.findOneAndUpdate(
        {_id: element._id},
        {
            $set: {
                [key]: url,
            },
        }
    )
    res.end()
}

export const addElements = async (req, res) => {
    const {formID, versionID, versionNumber, elements} = req.body;
    await addElementsHelper(formID, versionID, versionNumber, elements);
    res.end()
}

export const getElementsHelper = async (formID, versionID) => {
    const elements = await Element.find(
      {formID: formID, versionID: versionID}
    )
    return elements
}

export const getElements = async (req, res) => {
  const {formID, versionID} = req.body;
  const elements = await getElementsHelper(formID, versionID);
  res.json(elements)
}

export const updateElementAttributeHelper = async (elementID, versionID, key, value) => {
    await Element.findOneAndUpdate(
        {_id: elementID, versionID: versionID},
        {
            $set: {
                [key]: value,
            },
        }
    )
}

export const updateElementAttribute = async (req, res) => {
    const {elementID, versionID, key, value} = req.body;
    await updateElementAttributeHelper(elementID, versionID, key, value);
    res.end()
}

export const deleteElement = async (req, res) => {
    const {elementID, versionID} = req.body;
    await Element.deleteOne({elementID: elementID, versionID: versionID})
    res.end()
}

export const deleteFormElementsHelper = async (formID) => {
    await Element.deleteMany({formID: formID})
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
