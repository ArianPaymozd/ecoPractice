import { createSlice } from "@reduxjs/toolkit"

const docsDataSlice = createSlice({
  name: 'docsData',
  initialState: {
    showLoading: false,
    showLeaving: false,
    populateModal: false,
    mostUsedTags: [],
    userState: 0,
    showPreviewMode: false,
    fromModal: false,
    cameFromModal: false,
    clearElements: false,
    replaceText: false,
    replacedText: null,
    showVersionSelection: false,
  },
  reducers: {
    displayLoading: state => {
      state.showLoading = true
    },
    hideLoading: state => {
      state.showLoading = false
    },
    displayLeaving: state => {
      state.showLeaving = true
    },
    hideLeaving: state => {
      state.showLeaving = false
    },
    triggerPopulateModal: state => {
      state.populateModal = true
    },
    clearPopulateModal: state => {
      state.populateModal = false
    },
    displayPreviewMode: state => {
      state.showPreviewMode = true
    },
    hidePreviewMode: state => {
      state.showPreviewMode = false
    },
    triggerFromModal: state => {
      state.fromModal = true
    },
    clearFromModal: state => {
      state.fromModal = false
    },
    triggerCameFromModal: state => {
      state.cameFromModal = true
    },
    clearCameFromModal: state => {
      state.cameFromModal = false
    },
    triggerClearElements: state => {
      state.clearElements = true
    },
    clearClearElements: state => {
      state.clearElements = false
    },
    triggerReplaceText: state => {
      state.replaceText = true
    },
    clearReplaceText: state => {
      state.replaceText = false
    },
    replaceMostUsedTags: (state, action) => {
      state.mostUsedTags = action.payload
    },
    replaceUserState: (state, action) => {
      state.userState = action.payload
    },
    replaceReplacedText: (state, action) => {
      state.replacedText = action.payload
    },
    openVersionSelection: state => {
      state.showVersionSelection = true
    },
    closeVersionSelection: state => {
      state.showVersionSelection = false
    },
  }
})
    
export const { 
  displayLoading,
  hideLoading,
  displayLeaving,
  hideLeaving,
  triggerPopulateModal,
  clearPopulateModal,
  displayPreviewMode,
  hidePreviewMode,
  triggerFromModal,
  clearFromModal,
  triggerCameFromModal,
  clearCameFromModal,
  triggerClearElements,
  clearClearElements,
  triggerReplaceText,
  clearReplaceText,
  replaceMostUsedTags,
  replaceUserState,
  replaceReplacedText,
  openVersionSelection,
  closeVersionSelection,
} = docsDataSlice.actions

export const selectShowLoading = state => state.docsData.showLoading
export const selectShowLeaving = state => state.docsData.showLeaving
export const selectPopulateModal = state => state.docsData.populateModal
export const selectMostUsedTags = state => state.docsData.mostUsedTags
export const selectUserState = state => state.docsData.userState
export const selectShowPreviewMode = state => state.docsData.showPreviewMode
export const selectFromModal = state => state.docsData.fromModal
export const selectCameFromModal = state => state.docsData.cameFromModal
export const selectClearElements = state => state.docsData.clearElements
export const selectReplaceText = state => state.docsData.replaceText
export const selectReplacedText = state => state.docsData.replacedText
export const selectShowVersionSelection = state => state.docsData.showVersionSelection


export default docsDataSlice.reducer