import mongoose from "mongoose";
import TagSchema from "../models/tagModel.js";
import { getFormsByID, getProjectFormsHelper } from "./formControllers.js";
import MostUsedTagsSchema from "../models/mostUsedTagsModel.js";

const Tag = mongoose.model('Tag', TagSchema);
const MostUsedTags = mongoose.model('MostUsedTags', MostUsedTagsSchema);

export const createTagObjectHelper = async (formID) => {
    const newTagArray = new Tag({
      formID: formID,
      tags: [],
    });
    await newTagArray.save();
}

export const createTagObject = async (req, res) => {
    const {formID} = req.body;
    await createTagObjectHelper(formID)
    res.json("Added")
}

export const addTag = async (req, res) => {
    const {formID, tag} = req.body;
    const tagArray = await Tag.findOneAndUpdate(
      {formID: formID},
      {
        $push: {
          tags: tag,
        },
      }
    )
    res.json(tagArray)
}

export const deleteTag = async (req, res) => {
    const {formID, tag} = req.body;
    await Tag.findOneAndUpdate(
      {formID: formID},
      {
        $pull: {
          tags: tag,
        },
      }
    )
    res.end()
}

export const getTags = async (req, res) => {
    const tags = await Tag.findOne({
      formID: req.body.formID,
    })
    res.json(tags)
}

export const getFormsByTag = async (req, res) => {
    const tags = await Tag.find({
      tags: req.body.tag,
    })
    const ids = tags.map(tag => tag.formID)
    const forms = await getFormsByID(ids)
    res.json(forms)
}

export const getProjectTags = async (req, res) => {
  const forms = await getProjectFormsHelper(req.body.projectID)
  const tags = []
  for (const form of forms) {
    const tagArray = await Tag.findOne({
      formID  : form.formID,
    })
    tags.push(tagArray)
  }
  res.json(tags)
}

export const findMostUsedTags = async () => {
    const tags = await Tag.find()
    const tagObj = {}
    for (const tag of tags) {
      for (const t of tag.tags) {
        if (tagObj[t]) {
          tagObj[t] += 1
        } else {
          tagObj[t] = 1
        }
      }
    }
    const mostUsed = Object.keys(tagObj).sort((a, b) => tagObj[b] - tagObj[a]).slice(0, 3)
    mostUsed.forEach(async (tag, index) => {
      await MostUsedTags.findOneAndUpdate(
        {index: index},
        {$set: {tag: tag, uses: tagObj[tag]}},
      )
    })
}

export const getMostUsedTags = async (req, res) => {
    const mostUsed = await MostUsedTags.find()
    res.json(mostUsed)
}

export const deleteTagObjectHelper = async (formID) => {
    await Tag.deleteMany({
      formID: formID,
    })
}