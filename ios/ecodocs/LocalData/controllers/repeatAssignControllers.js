import { getProjectFormsHelper } from "./formControllers.js";
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";
import store from "../../../store.js";


export const addNewRepeat = async (data) => {
    const {formID, userEmail, userName, versionID, next, type, rule} = data;
    const newRepeat = {
        formID: formID,
        userEmail: userEmail,
        userName: userName,
        versionID: versionID,
        next: next,
        type: type,
        rule: rule,
    }
    const newRepeats = await insert("Repeats", newRepeat);
    store.dispatch({type: 'docs/replaceRepeatsModel', payload: newRepeats})
    return newRepeat
}


export const removeRepeat = async (req) => {
  const {formID, userEmail, versionID} = req;
  const newRepeats = await findOneAndDelete(
    "Repeats",
    {formID: formID, userEmail: userEmail, versionID: versionID}
  )
  store.dispatch({type: 'docs/replaceRepeatsModel', payload: newRepeats})
}

export const getRepeats = async (req) => {
  const {projectID} = req;
  const forms = await getProjectFormsHelper(projectID);
  let repeats = [];
  for (const form of forms) {
    const formRepeats = await find(
      "Repeats",
      {formID: form.formID}
    )
    repeats = [...repeats, ...formRepeats];
  }
  return repeats
}