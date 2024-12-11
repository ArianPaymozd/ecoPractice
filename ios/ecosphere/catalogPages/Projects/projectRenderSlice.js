import { createSlice } from "@reduxjs/toolkit"

const projectRendersSlice = createSlice({
  name: 'projectRender',
  initialState: {
    openDropdown: false,
    sortState: 'number',
    aaSortState: 'date',
    sortedAAs: [],
    sortedProjects: [],
    renderedProjects: [],
    projectSearch: '',
    stationSearch: '',
    docSearch: '',
    expantionMap: '',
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
  }
})
    
export const { openDropdownAction, closeDropdownAction } = projectRendersSlice.actions

export const selectOpenDropdown = state => state.projectRender.openDropdown

export default projectRendersSlice.reducer