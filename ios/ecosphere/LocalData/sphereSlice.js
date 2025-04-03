import { createSlice } from "@reduxjs/toolkit"

const globalValuesSlice = createSlice({
  name: 'globalValues',
  initialState: {
    User,
    Roles,
    Projects,
    Permmission,
    Org,
    MergeRequests,
    Folders
  },
  reducers: {
    replaceUser: (state, action) => {
      state.User = action.payload
    },
    replaceRoles: (state, action) => {
      state.Roles = action.payload
    },
    replaceProjects: (state, action) => {
      state.Projects = action.payload
    },
    replacePermission: (state, action) => {
      state.Permmission = action.payload
    },
    replaceOrg: (state, action) => {
      state.Org = action.payload
    },
    replaceMergeRequests: (state, action) => {
      state.MergeRequests = action.payload
    },
    replaceFolders: (state, action) => {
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
} = globalValuesSlice.actions

export const selectAppState = state => state.globalValues.appState
export const selectOrientation = state => state.globalValues.orientation
export const selectBuffering = state => state.globalValues.buffering
export const selectShowBufferProgress = state => state.globalValues.showBufferProgress
export const selectBufferProgress = state => state.globalValues.bufferProgress
export const selectKeyboardVisible = state => state.globalValues.keyboardVisible
export const selectPopupMsgState = state => state.globalValues.popupMsgState
export const selectClearPopupState = state => state.globalValues.clearPopupState
export const selectShowJoinOrg = state => state.globalValues.showJoinOrg
export const selectIsConnected = state => state.globalValues.isConnected
export const selectSyncing = state => state.globalValues.syncing
export const selectCurSyncing = state => state.globalValues.curSyncing
export const selectShowOfflineMessage = state => state.globalValues.showOfflineMessage
export const selectOfflinePopupClosed = state => state.globalValues.offlinePopupClosed
export const selectNavBarHeight = state => state.globalValues.navBarHeight
export const selectDocsCreateType = state => state.globalValues.docsCreateType



export default globalValuesSlice.reducer