import AsyncStorage from "@react-native-async-storage/async-storage"
import { createSlice } from "@reduxjs/toolkit"

const sphereSlice = createSlice({
  name: 'sphere',
  initialState: {
    User: {},
    Roles: [],
    Projects: [],
    Permmission: [],
    Orgs: {},
    MergeRequests: [],
    Folders: []
  },
  reducers: {
    replaceUserModel: (state, action) => {
      AsyncStorage.setItem('User', JSON.stringify(action.payload))
      state.User = action.payload
    },
    replaceRolesModel: (state, action) => {
      AsyncStorage.setItem('Roles', JSON.stringify(action.payload))
      state.Roles = action.payload
    },
    replaceProjectsModel: (state, action) => {
      AsyncStorage.setItem('Projects', JSON.stringify(action.payload))
      state.Projects = action.payload
    },
    replacePermissionModel: (state, action) => {
      AsyncStorage.setItem('Permissions', JSON.stringify(action.payload))
      state.Permmission = action.payload
    },
    replaceOrgsModel: (state, action) => {
      AsyncStorage.setItem('Orgs', JSON.stringify(action.payload))
      state.Orgs = action.payload
    },
    replaceMergeRequestsModel: (state, action) => {
      AsyncStorage.setItem('MergeRequests', JSON.stringify(action.payload))
      state.MergeRequests = action.payload
    },
    replaceFoldersModel: (state, action) => {
      AsyncStorage.setItem('Folders', JSON.stringify(action.payload))
      state.Folders = action.payload
    }
  }
})
    
export const {
  replaceUserModel,
  replaceRolesModel,
  replaceProjectsModel,
  replacePermissionModel,
  replaceOrgsModel,
  replaceMergeRequestsModel,
  replaceFoldersModel
} = sphereSlice.actions

export const selectUser = (state) => state.globalValues.User
export const selectRoles = (state) => state.globalValues.Roles
export const selectProjects = (state) => state.globalValues.Projects
export const selectPermission = (state) => state.globalValues.Permmission
export const selectOrgs = (state) => state.globalValues.Orgs
export const selectMergeRequests = (state) => state.globalValues.MergeRequests
export const selectFolders = (state) => state.globalValues.Folders




export default sphereSlice.reducer