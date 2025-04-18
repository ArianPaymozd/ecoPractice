
import store from "../../../store.js";
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import { getFormsByID, getProjectFormsHelper } from "./formControllers.js";

export const createTagObjectHelper = async (formID) => {
    const newTagArray = {
      formID: formID,
      tags: [],
    }
    const newTags = await insert("Tags", newTagArray)
    store.dispatch({type: 'docs/replaceTagsModel', payload: newTags})
}

export const createTagObject = async (req) => {
    const {formID} = req;
    await createTagObjectHelper(formID)
}

export const addTagController = async (req) => {
  const {formID, tag} = req;
  const tagArray = await findOneAndUpdate(
    "Tags",
    {formID: formID},
    {
      tags: tag,
    }
  )
  store.dispatch({type: 'docs/replaceTagsModel', payload: tagArray})
}

export const deleteTagController = async (req) => {
  const {formID, tag} = req;
  const newTags = await findOneAndUpdate(
    "Tags",
    {formID: formID},
    {
      tags: tag,
    }
  )
  store.dispatch({type: 'docs/replaceTagsModel', payload: newTags})
}

export const getTagsController = async (req) => {
    const tags = await findOne(
      "Tags",{
      formID: req.body.formID,
    })
    return tags
}

export const getFormsByTagController = async (req) => {
    const tags = await find(
      "Tags",{
      tags: req.tag,
    })
    const ids = tags.map(tag => tag.formID)
    const forms = await getFormsByID(ids)
    return forms
}

export const getProjectTagsController = async (req) => {
  const forms = await getProjectFormsHelper(req.projectID)
  const tags = []
  for (const form of forms) {
    const tagArray = await findOne(
      "Tags",{
      formID  : form.formID,
    })
    tags.push(tagArray)
  }
  return tags
}

// export const findMostUsedTags = async () => {
//     const tags = JSON.parse(await AsyncStorage.getItem("Tags"))
//     const tagObj = {}
//     for (const tag of tags) {
//       for (const t of tag.tags) {
//         if (tagObj[t]) {
//           tagObj[t] += 1
//         } else {
//           tagObj[t] = 1
//         }
//       }
//     }
//     const mostUsed = Object.keys(tagObj).sort((a, b) => tagObj[b] - tagObj[a]).slice(0, 3)
//     mostUsed.forEach(async (tag, index) => {
//       await MostUsedTags.findOneAndUpdate(
//         {index: index},
//         {$set: {tag: tag, uses: tagObj[tag]}},
//       )
//     })
// }

// export const getMostUsedTags = async (req, res) => {
//     const mostUsed = await MostUsedTags.find()
//     res.json(mostUsed)
// }

export const deleteTagObjectHelper = async (formID) => {
    const newTags = await deleteMany(
      "Tags",{
      formID: formID,
    })
    store.dispatch({type: 'docs/replaceTagsModel', payload: newTags})
}