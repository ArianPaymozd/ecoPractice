import AsyncStorage from "@react-native-async-storage/async-storage"
import { createSlice } from "@reduxjs/toolkit"

const sphereSlice = createSlice({
  name: 'sphere',
  initialState: {
    User: {},
    Roles: [],
    Projects: [],
    Permmission: [],
    Org: {},
    MergeRequests: [],
    Folders: []
  },
  reducers: {
    replaceUser: (state, action) => {
      AsyncStorage.setItem('User', JSON.stringify(action.payload))
      state.User = action.payload
    },
    replaceRoles: (state, action) => {
      AsyncStorage.setItem('Roles', JSON.stringify(action.payload))
      state.Roles = action.payload
    },
    replaceProjects: (state, action) => {
      AsyncStorage.setItem('Projects', JSON.stringify(action.payload))
      state.Projects = action.payload
    },
    replacePermission: (state, action) => {
      AsyncStorage.setItem('Permissions', JSON.stringify(action.payload))
      state.Permmission = action.payload
    },
    replaceOrg: (state, action) => {
      AsyncStorage.setItem('Org', JSON.stringify(action.payload))
      state.Org = action.payload
    },
    replaceMergeRequests: (state, action) => {
      AsyncStorage.setItem('MergeRequests', JSON.stringify(action.payload))
      state.MergeRequests = action.payload
    },
    replaceFolders: (state, action) => {
      AsyncStorage.setItem('Folders', JSON.stringify(action.payload))
      state.Folders = action.payload
    }
  }
})
    
export const { 
  replaceUser,
  replaceRoles,
  replaceProjects,
  replacePermission,
  replaceOrg,
  replaceMergeRequests,
  replaceFolders
} = sphereSlice.actions

export const selectUser = (state) => state.globalValues.User
export const selectRoles = (state) => state.globalValues.Roles
export const selectProjects = (state) => state.globalValues.Projects
export const selectPermission = (state) => state.globalValues.Permmission
export const selectOrg = (state) => state.globalValues.Org
export const selectMergeRequests = (state) => state.globalValues.MergeRequests
export const selectFolders = (state) => state.globalValues.Folders




export default sphereSlice.reducer