import mongoose from "mongoose";
import RepeatSchema from "../models/repeatAssignModel.js";
import { assignRepeatSurvey } from "./surveyControllers.js";
import { getProjectFormsHelper } from "./formControllers.js";
import pkg from 'rrule';
const { datetime, RRule, RRuleSet, rrulestr } = pkg;

const Repeat = mongoose.model('Repeat', RepeatSchema);

export const addNewRepeat = async (data) => {
    const {formID, userEmail, userName, versionID, next, type, rule} = data;
    const newRepeat = new Repeat({
        formID: formID,
        userEmail: userEmail,
        userName: userName,
        versionID: versionID,
        next: next,
        type: type,
        rule: rule,
    });
    await newRepeat.save();
    res.json(newRepeat);  
}

export const assignRepeats = async () => {
  const repeats = await Repeat.find();

  for (const repeat of repeats) {
    const rule = new RRule(repeat.rule)
    const next = rule.after(new Date(repeat.next * 1000))
    const nextInt = next.getTime() / 1000
    console.log(nextInt)
    await assignRepeatSurvey(repeat)
    await Repeat.findOneAndUpdate(
      {formID: repeat.formID, userEmail: repeat.userEmail, versionID: repeat.versionID},
      {
        $set: {
          last: repeat.next,
          next: nextInt,
        },
      }
    )
  }
}

export const removeRepeat = async (req, res) => {
  const {formID, userEmail, versionID} = req.body;
  await Repeat.findOneAndDelete(
    {formID: formID, userEmail: userEmail, versionID: versionID}
  )
  res.end()
}

export const getRepeats = async (req, res) => {
  const {projectID} = req.body;
  const forms = await getProjectFormsHelper(projectID);
  let repeats = [];
  for (const form of forms) {
    const formRepeats = await Repeat.find(
      {formID: form.formID}
    )
    repeats = [...repeats, ...formRepeats];
  }
  res.json(repeats);
}