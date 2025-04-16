import AsyncStorage from "@react-native-async-storage/async-storage"
import { createSlice } from "@reduxjs/toolkit"

const sphereSlice = createSlice({
  name: 'sphere',
  initialState: {
    Forms: [],
    Elements: [],
    Surveys: [],
    SurveyElements: [],
    Versions: [],
    Tags: [],
    Repeats: [],
  },
  reducers: {
    replaceFormsModel: (state, action) => {
      AsyncStorage.setItem('Forms', JSON.stringify(action.payload))
      state.Forms = action.payload
    },
    replaceElementsModel: (state, action) => {
      AsyncStorage.setItem('Elements', JSON.stringify(action.payload))
      state.Elements = action.payload
    },
    replaceSurveysModel: (state, action) => {
      AsyncStorage.setItem('Surveys', JSON.stringify(action.payload))
      state.Surveys = action.payload
    },
    replaceSurveyElementsModel: (state, action) => {
      AsyncStorage.setItem('SurveyElements', JSON.stringify(action.payload))
      state.SurveyElements = action.payload
    },
    replaceVersionsModel: (state, action) => {
      AsyncStorage.setItem('Versions', JSON.stringify(action.payload))
      state.Versions = action.payload
    },
    replaceTagsModel: (state, action) => {
      AsyncStorage.setItem('Tags', JSON.stringify(action.payload))
      state.Tags = action.payload
    },
    replaceRepeatsModel: (state, action) => {
      AsyncStorage.setItem('Repeats', JSON.stringify(action.payload))
      state.Repeats = action.payload
    },
  }
})
    
export const {
  replaceFormsModel,
  replaceElementsModel,
  replaceSurveysModel,
  replaceSurveyElementsModel,
  replaceVersionsModel,
  replaceTagsModel,
  replaceRepeatsModel,
} = sphereSlice.actions

export const selectFormsModel = (state) => state.sphere.Forms
export const selectElementsModel = (state) => state.sphere.Elements
export const selectSurveysModel = (state) => state.sphere.Surveys
export const selectSurveyElementsModel = (state) => state.sphere.SurveyElements
export const selectVersionsModel = (state) => state.sphere.Versions
export const selectTagsModel = (state) => state.sphere.Tags
export const selectRepeatsModel = (state) => state.sphere.Repeats




export default sphereSlice.reducer