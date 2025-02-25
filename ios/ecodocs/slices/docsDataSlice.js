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
    replaceVersions: (state, action) => {
      state.versions = action.payload
    },
    replaceSurveyInfo: (state, action) => {
      state.surveyInfo = action.payload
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
    }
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
  editElement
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


export default docsDataSlice.reducer