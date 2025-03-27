import { createSlice } from "@reduxjs/toolkit"

const docsDataSlice = createSlice({
  name: 'docsData',
  initialState: {
    docInfo: {},
    elements: [],
    tags: [],
    versions: [],
    surveyInfo: {},
    surveyElements: [],
    shownPages: [],
    previewElements: null,
    clearedElements: null,
    selectedVersion: null, 
    showVersionSelection: false,
    assignList: [],
    showAssignPopup: false,
    showAssign: false,
    assigneeSearch: '',
    filteredAssignees: [],
    isFocused: false,
    showRepeatSelection: false,
    selectedRepeat: 'Never',
    showCustomRepeat: false,
    showReassign: false,
    customFrequency: null,
    customEvery: null,
  },
  reducers: {
    replaceDocInfo: (state, action) => {
      if (!action.payload.pages) {
        action.payload.pages = 1
      }
      state.docInfo = action.payload
    },
    replaceElements: (state, action) => {
      for (const e of action.payload) {
        if (!e.page) {
          e.page = 0
        }
        if (e.elementType === 'table') console.log(e.cells)
      }
      state.elements = action.payload
    },
    replaceTags: (state, action) => {
      state.tags = action.payload
    },
    replaceAssignList: (state, action) => {
      state.assignList = action.payload
    },
    replaceVersions: (state, action) => {
      state.versions = action.payload
    },
    replaceSelectedVersion: (state, action) => {
      state.selectedVersion = action.payload
    },
    replaceSurveyInfo: (state, action) => {
      state.surveyInfo = action.payload
    },
    replaceAssigneeSearch: (state, action) => {
      state.assigneeSearch = action.payload
    },
    replaceFilteredAssignees: (state, action) => {
      state.filteredAssignees = action.payload
    },
    replaceSurveyElements: (state, action) => {
      let els = []
      for (const e of action.payload) {
        if (e.elementType === "wildlifeSearch") {
          els.push({
            ...e,
            answer: e.answer ? JSON.parse(e.answer) : null
          })
        } else {
          els.push(e)
        }
      }
      console.log("ELEMENTS", els)
      state.surveyElements = els
    },
    replaceShownPages: (state, action) => {
      state.shownPages = action.payload
    },
    replacePreviewElements: (state, action) => {
      state.previewElements = action.payload
    },
    replaceClearedElements: (state, action) => {
      state.clearedElements = action.payload
    },
    editSurveyElement: (state, action) => {
      state.surveyElements = state.surveyElements.map(element => {
        if (element.elementID === action.payload.elementID) {
          return action.payload
        } else {
          return element
        }
      })
    },
    editElement: (state, action) => {
      state.elements = state.elements.map(element => {
        if (element.elementID === action.payload.elementID) {
          return action.payload
        } else {
          return element
        }
      })
    },
    openVersionSelection: state => {
      state.showVersionSelection = true
    },
    closeVersionSelection: state => {
      state.showVersionSelection = false
    },
    openAssignPopup: state => {
      state.showAssignPopup = true
    },
    closeAssignPopup: state => {
      state.showAssignPopup = false
    },
    openAssign: state => {
      state.showAssign = true
    },
    closeAssign: state => {
      state.showAssign = false
    },
    openFocus: state => {
      state.isFocused = true
    },
    closeFocus: state => {
      state.isFocused = false
    },
    openRepeatSelection: state => {
      state.showRepeatSelection = true
    },
    closeRepeatSelection: state => {
      state.showRepeatSelection = false
    },
    replaceRepeat: (state, action) => {
      state.selectedRepeat = action.payload
    },
    openCustomRepeat: state => {
      state.showCustomRepeat = true
    },
    closeCustomRepeat: state => {
      state.showCustomRepeat = false
    },
    openReassign: state => {
      state.showReassign = true
    },
    closeReassign: state => {
      state.showReassign = false
    },
    replaceCustomFrequency: (state, action) => {
      state.customFrequency = action.payload
    },
    replaceCustomEvery: (state, action) => {
      state.customEvery = action.payload
    },
  }
})
    
export const { 
  replaceDocInfo,
  replaceElements,
  replaceTags,
  replaceVersions,
  replaceSurveyInfo,
  replaceSurveyElements,
  replaceShownPages,
  replacePreviewElements,
  replaceClearedElements,
  editSurveyElement,
  editElement,
  replaceSelectedVersion,
  openVersionSelection,
  closeVersionSelection,
  replaceAssignList,
  openAssignPopup,
  closeAssignPopup,
  openAssign,
  closeAssign,
  replaceAssigneeSearch,
  replaceFilteredAssignees,
  openFocus,
  closeFocus,
  openRepeatSelection,
  closeRepeatSelection,
  replaceRepeat,
  openCustomRepeat,
  closeCustomRepeat,
  openReassign,
  closeReassign,
  replaceCustomFrequency,
  replaceCustomEvery,
} = docsDataSlice.actions

export const selectDocInfo = state => state.docsData.docInfo
export const selectElements = state => state.docsData.elements
export const selectTags = state => state.docsData.tags
export const selectVersions = state => state.docsData.versions
export const selectSurveyInfo = state => state.docsData.surveyInfo
export const selectSurveyElements = state => state.docsData.surveyElements
export const selectShownPages = state => state.docsData.shownPages
export const selectPreviewElements = state => state.docsData.previewElements
export const selectClearedElements = state => state.docsData.clearedElements
export const selectSelectedVersion = state => state.docsData.selectedVersion
export const selectShowVersionSelection = state => state.docsData.showVersionSelection  
export const selectAssignList = state => state.docsData.assignList
export const selectShowAssignPopup = state => state.docsData.showAssignPopup
export const selectShowAssign = state => state.docsData.showAssign
export const selectAssigneeSearch = state => state.docsData.assigneeSearch
export const selectFilteredAssignees = state => state.docsData.filteredAssignees
export const selectIsFocused = state => state.docsData.isFocused
export const selectShowRepeatSelection = state => state.docsData.showRepeatSelection
export const selectSelectedRepeat = state => state.docsData.selectedRepeat
export const selectShowCustomRepeat = state => state.docsData.showCustomRepeat
export const selectShowReassign = state => state.docsData.showReassign
export const selectCustomFrequency = state => state.docsData.customFrequency
export const selectCustomEvery = state => state.docsData.customEvery




export default docsDataSlice.reducer