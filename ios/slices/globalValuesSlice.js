import { createSlice } from "@reduxjs/toolkit"

const globalValuesSlice = createSlice({
  name: 'globalValues',
  initialState: {
    appState: 0,
    orientation: 'portrait',
    buffering: false,
    showBufferProgress: false,
    bufferProgress: 0,
    keyboardVisible: false,
    popupMsgState: { message: '', success: null },
    clearPopupState: false,
    showJoinOrg: false,
    isConnected: true,
    syncing: false,
    curSyncing: false,
    showOfflineMessage: false,
    offlinePopupClosed: false,
    navBarHeight: 0,
    docsCreateType: null
  },
  reducers: {
    startSync: state => {
      state.syncing = true
    },
    stopSync: state => {
      state.syncing = false
    },
    connected: state => {
      state.isConnected = true
    },
    disconnected: state => {
      state.isConnected = false
    },
    startBuffering: state => {
      state.buffering = true
    },
    stopBuffering: state => {
      state.buffering = false
    },
    triggerPopupMsgClear: state => {
      state.clearPopupState = true
    },
    popupMsgCleared: state => {
      state.clearPopupState = false
    },
    displayBufferProgress: state => {
      state.showBufferProgress = true
    },
    hideBufferProgress: state => {
      state.showBufferProgress = false
    },
    displayOfflineMessage: state => {
      state.showOfflineMessage = true
    },
    hideOfflineMessage: state => {
      state.showOfflineMessage = false
    },
    closeOfflinePopup: state => {
      state.offlinePopupClosed = true
    },
    openOfflinePopup: state => {
      state.offlinePopupClosed = false
    },
    showKeyboard: state => {
      state.keyboardVisible = true
    },
    hideKeyboard: state => {
      state.keyboardVisible = false
    },
    openJoinOrg: state => {
      state.showJoinOrg = true
    },
    closeJoinOrg: state => {
      state.showJoinOrg = false
    },
    replaceDocsCreateType: (state, action) => {
      if (typeof action.payload === 'string' || action.payload === null)
      state.docsCreateType = action.payload
    },
    replaceAppState: (state, action) => {
      if (typeof action.payload === 'number' && action.payload >= 0 && action.payload <= 2)
      state.appState = action.payload
    },
    replaceOrientation: (state, action) => {
      if (action.payload === 'landscape' || action.payload === 'portrait')
      state.orientation = action.payload
    },
    replacePopupMsg: (state, action) => {
      if (typeof action.payload === 'object')
      state.popupMsgState = action.payload
    },
    replaceCurSyncing: (state, action) => {
      state.curSyncing = action.payload
    },
    replaceNavBarHeight: (state, action) => {
      if (typeof action.payload === 'number' && action.payload >= 0)
      state.navBarHeight = action.payload
    },
    editBufferProgress: (state, action) => {
      if (typeof action.payload === 'number' && action.payload >= 0 && action.payload <= 100)
      state.bufferProgress = action.payload
    },
  }
})
    
export const { 
  startSync,
  stopSync,
  connected,
  disconnected,
  startBuffering,
  stopBuffering,
  triggerPopupMsgClear,
  popupMsgCleared,
  displayBufferProgress,
  hideBufferProgress,
  displayOfflineMessage,
  hideOfflineMessage,
  closeOfflinePopup,
  openOfflinePopup,
  showKeyboard,
  hideKeyboard,
  openJoinOrg,
  closeJoinOrg,
  replaceDocsCreateType,
  replaceAppState,
  replaceOrientation,
  replacePopupMsg,
  replaceCurSyncing,
  replaceNavBarHeight,
  editBufferProgress,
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