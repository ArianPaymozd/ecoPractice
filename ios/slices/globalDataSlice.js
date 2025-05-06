import { createSlice } from "@reduxjs/toolkit"

const globalDataSlice = createSlice({
  name: 'globalData',
  initialState: {
    userRole: {},
    userEmail: "",
    firstName: "",
    lastName: "",
    profilePicture: "",
    authState: "",
    projectID: "",
    projectClient: "",
    projectName: "",
    stationID: "",
    docID: "",
    aaID: "",
    docUserState: "creator",
    docsSurveyVersion: null,
    orgTier: 0,
    locationQueue: [],
    projects: [],
    stationData: [],
    images: [],
    filtered: [],
    transferRequests: [],
    forms: [],
    surveys: [],
    events: [],
    notifications: [],
  },
  reducers: {
    replaceUserRole: (state, action) => {
      if (action.payload && typeof action.payload === "object") {
        state.userRole = action.payload
      }
    },
    replaceFirstName: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.firstName = action.payload
      }
    },
    replaceLastName: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.lastName = action.payload
      }
    },
    replaceProfilePicture: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.profilePicture = action.payload
      }
    },
    replaceAuthState: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.authState = action.payload
      }
    },
    replaceProjectID: (state, action) => {
      // if (action.payload && typeof action.payload === "string") {
      //   state.projectID = action.payload
      // }
      state.projectID = action.payload
    },
    replaceProjectClient: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.projectClient = action.payload
      }
    },
    replaceProjectName: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.projectName = action.payload
      }
    },
    replaceStationID: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.stationID = action.payload
      }
    },
    replaceDocID: (state, action) => {
      if ((action.payload && typeof action.payload === "string") || action.payload === "") {
        state.docID = action.payload
      }
    },
    replaceAaID: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.aaID = action.payload
      }
    },
    replaceDocUserState: (state, action) => {
      if (action.payload && typeof action.payload === "string") {
        state.docUserState = action.payload
      }
    },
    replaceDocsSurveyVersion: (state, action) => {
      if (action.payload) {
        state.docsSurveyVersion = action.payload
      }
    },
    replaceOrgTier: (state, action) => {
      if (action.payload && typeof action.payload === "number") {
        state.orgTier = action.payload
      }
    },
    replaceProjects: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.projects = action.payload
      }
    },
    replaceStationData: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.stationData = action.payload
      }
    },
    replaceImages: (state, action) => {
      const removeDuplicates = (arr, key) => {
        const seen = new Set();
        return arr.filter(item => {
          const value = key ? item[key] : item;
          if (seen.has(value)) {
            return false;
          }
          seen.add(value);
          return true;
        });
      }
      if (action.payload && Array.isArray(action.payload)) {
        state.images = removeDuplicates(action.payload)
      }
    },
    replaceFiltered: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.filtered = action.payload
      }
    },
    replaceTransferRequests: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.transferRequests = action.payload
      }
    },
    replaceForms: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.forms = action.payload
      }
    },
    replaceSurveys: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.surveys = action.payload
      }
    },
    replaceEvents: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.events = action.payload
      }
    },
    replaceNotifications: (state, action) => {
      if (action.payload && Array.isArray(action.payload)) {
        state.notifications = action.payload
      }
    },
    editUserEmail: (state, action) => {
      // if (action.payload && typeof action.payload === "string") {
      //   state.userEmail = action.payload
      // }
      if (action.payload !== undefined && action.payload !== null && typeof action.payload === "string") {
        state.userEmail = action.payload
      }
    },
    pushLocationQueue: (state, action) => {
      if (action.payload) {
        state.locationQueue = [...state.locationQueue, action.payload]
      }
    },

  }
})
    
export const { 
  replaceUserRole,
  replaceFirstName,
  replaceLastName,
  replaceProfilePicture,
  replaceAuthState,
  replaceProjectID,
  replaceProjectClient,
  replaceProjectName,
  replaceStationID,
  replaceDocID,
  replaceAaID,
  replaceDocUserState,
  replaceDocsSurveyVersion,
  replaceOrgTier,
  replaceProjects,
  replaceStationData,
  replaceImages,
  replaceFiltered,
  replaceTransferRequests,
  replaceForms,
  replaceSurveys,
  editUserEmail,
  pushLocationQueue,
  replaceEvents,
  replaceNotifications,
} = globalDataSlice.actions

export const selectUserRole = state => state.globalData.userRole
export const selectUserEmail = state => state.globalData.userEmail
export const selectFirstName = state => state.globalData.firstName
export const selectLastName = state => state.globalData.lastName
export const selectProfilePicture = state => state.globalData.profilePicture
export const selectAuthState = state => state.globalData.authState
export const selectProjectID = state => state.globalData.projectID
export const selectProjectClient = state => state.globalData.projectClient
export const selectProjectName = state => state.globalData.projectName
export const selectStationID = state => state.globalData.stationID
export const selectDocID = state => state.globalData.docID
export const selectAaID = state => state.globalData.aaID
export const selectDocUserState = state => state.globalData.docUserState
export const selectDocsSurveyVersion = state => state.globalData.docsSurveyVersion
export const selectOrgTier = state => state.globalData.orgTier
export const selectProjects = state => state.globalData.projects
export const selectStationData = state => state.globalData.stationData
export const selectImages = state => state.globalData.images
export const selectFiltered = state => state.globalData.filtered
export const selectTransferRequests = state => state.globalData.transferRequests
export const selectForms = state => state.globalData.forms
export const selectSurveys = state => state.globalData.surveys
export const selectLocationQueue = state => state.globalData.locationQueue
export const selectEvents = state => state.globalData.events
export const selectNotifications = state => state.globalData.notifications



export default globalDataSlice.reducer