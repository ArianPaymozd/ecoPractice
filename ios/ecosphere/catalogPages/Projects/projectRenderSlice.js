import { createSlice } from "@reduxjs/toolkit"
import { editStation } from "../../helpers/fetchHelpers";

const projectRendersSlice = createSlice({
  name: 'projectRender',
  initialState: {
    openDropdown: false,
    sortState: 'number',
    sortedProjects: [],
    sortedAAs: [],
    renderedProjects: [],
    expantionMap: '',
    projectSearch: '',
    stationSearch: '',
    docSearch: '',
    searchFocusState: true,
    showArchive: false,
    stationState: 'stations',
    docState: "forms"
  },
  reducers: {
    openDropdownAction: state => {
      state.openDropdown = true
    },
    closeDropdownAction: state => {
      state.openDropdown = false
    },
    openArchive: state => {
      state.showArchive = true
    },
    closeArchive: state => {
      state.showArchive = false
    },
    focusSearch: state => {
      state.searchFocusState = true
    },
    blurSearch: state => {
      state.searchFocusState = false
    },
    replaceSort: (state, action) => {
      const sortMap = {
        number: true,
        client: true,
        name: true,
        folder: true,
        favorite: true,
      };
      if (sortMap[action.payload]) state.sortState = action.payload
    },
    replaceProjects: (state, action) => {
      if (typeof action.payload === 'array')
      state.sortedProjects = action.payload
    },
    replaceAAs: (state, action) => {
      if (typeof action.payload === 'array')
      state.sortedAAs = action.payload 
    },
    replaceRenderedProjects: (state, action) => {
      if (typeof action.payload === 'object')
      state.renderedProjects = action.payload
    },
    replaceExpantionMap: (state, action) => {
      if (typeof action.payload === 'string')
      state.expantionMap = action.payload
    },
    replaceStationState: (state, action) => {
      if (typeof action.payload === 'string')
      state.stationState = action.payload
    },
    replaceDocState: (state, action) => {
      if (typeof action.payload === 'string')
      state.docState = action.payload
    },
    editProjectSearch: (state, action) => {
      if (typeof action.payload === 'string')
      state.projectSearch = action.payload
    },
    editStationSearch: (state, action) => {
      if (typeof action.payload === 'string')
      state.stationSearch = action.payload
    },
    editDocsSearch: (state, action) => {
      if (typeof action.payload === 'string')
      state.docSearch = action.payload
    }
  }
})
    
export const { 
  openDropdownAction,
  closeDropdownAction, 
  openArchive,
  closeArchive,
  focusSearch,
  blurSearch,
  replaceSort, 
  replaceProjects, 
  replaceAAs, 
  replaceRenderedProjects,
  replaceExpantionMap,
  editProjectSearch,
  editStationSearch,
  editDocsSearch,
  replaceStationState,
  replaceDocState
} = projectRendersSlice.actions

export const selectOpenDropdown = state => state.projectRender.openDropdown
export const selectSortState = state => state.projectRender.sortState
export const selectSortedProjects = state => state.projectRender.sortedProjects
export const selectSortedAAs = state => state.projectRender.sortedAAs
export const selectRenderedProjects = state => state.projectRender.renderedProjects
export const selectExpantionMap = state => state.projectRender.expantionMap
export const selectProjectSearch = state => state.projectRender.projectSearch
export const selectStationSearch = state => state.projectRender.stationSearch
export const selectDocsSearch = state => state.projectRender.docSearch
export const selectSearchFocusState = state => state.projectRender.searchFocusState
export const selectShowArchive = state => state.projectRender.showArchive
export const selectStationState = state => state.projectRender.stationState
export const selectDocState = state => state.projectRender.docState


export default projectRendersSlice.reducer