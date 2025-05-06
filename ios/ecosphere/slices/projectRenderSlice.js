import { createSlice } from "@reduxjs/toolkit"
import { falsyAAObject } from "../helpers/falsyObjects"

const projectRendersSlice = createSlice({
  name: 'projectRender',
  initialState: {
    openDropdown: false,
    openUnsortedData: false,
    openMoveUnsortedData: false,
    openUnsortedSlideUp: false,
    sortState: 'favorite',
    sortedProjects: [],
    sortedAAs: [],
    renderedProjects: [],
    expantionMap: {},
    collapseMap: false,
    projectSearch: '',
    stationSearch: '',
    docSearch: '',
    searchFocusState: true,
    showArchive: false,
    showUnsorted: false,
    stationState: 'stations',
    docState: "forms",
    openDocStateDropdown: false,
    openDocsSortingDropdown: false,
    docSort: 'recent',
    sortedForms: [],
    sortedSurveys: [],
    sortedResponses: [],
    unsortedData: [],
    selectedUnsortedItem: null,
    selectedUnsortedItemData: null,
    selectedProjectLocation: null,
    newUnsortedName: '',
    showUnsortedRename: false,
    showUnsortedArchive: false,
    unsortedSelectBlueFrame: false,
    unsortedMoveData:[],
    selectorMode: false,
    showDCDrag: false,
    showDCCalendar: false,
    eventTitle: '',
    eventAllDay: false,
    eventDateStart: null,
    eventDateEnd: null,
    eventTimeStart: null,
    eventTimeEnd: null,
    eventReminder: {},
    eventGuests: [],
    eventDescription: '',
    eventLocation: '',
    eventColor: {},
    isFocused: false,
    inviteSearch: '',
    filteredGuests: [],
    startTimeMath: null,
    endTimeMath: null,
    schedule: [],
    allForms: [],
    selectedDoc: null, 
    selectedSurvey: null,
    currentMonth: new Date().getMonth() + 1,  
    currentYear: new Date().getFullYear(),
    calendarDays: [],
    reminderProject: {},
    reminderColor: {},
    reminderTime: {},
    selectedEvent: null,
    localStartTime: null,
    localEndTime: null,
  },
  reducers: {
    openFocus: state => {
      state.isFocused = true
    },
    closeFocus: state => {
      state.isFocused = false
    },
    openDropdownAction: state => {
      state.openDropdown = true
    },
    closeDropdownAction: state => {
      state.openDropdown = false
    },
    openUnsortedDataAction: state => {
      state.openUnsortedData = true
    },
    closeUnsortedDataAction: state => {
      state.openUnsortedData = false
    },
    openMoveUnsortedDataAction: state => {
      state.openMoveUnsortedData = true
    },
    closeMoveUnsortedDataAction: state => {
      state.openMoveUnsortedData = false
    },
    openUnsortedSlideUpAction: state => {
      state.openUnsortedSlideUp = true
    },
    closeUnsortedSlideUpAction: state => {
      state.openUnsortedSlideUp = false
    },
    openSelectorMode: state => {
      state.selectorMode = true
    },
    closeSelectorMode: state => {
      state.selectorMode = false
    },
    openArchive: state => {
      state.showArchive = true
    },
    closeArchive: state => {
      state.showArchive = false
    },
    openDCDrag: state => {
      state.showDCDrag = true
    },
    closeDCDrag: state => {
      state.showDCDrag = false
    },
    openUnsortedSelectBlueFrame: state => {
      state.unsortedSelectBlueFrame = true
    },
    closeUnsortedSelectBlueFrame: state => {
      state.unsortedSelectBlueFrame = false
    },                                                                                            
    openUnsortedArchive: state => {
      state.showUnsortedArchive = true
    },
    closeUnsortedArchive: state => {
      state.showUnsortedArchive = false
    },
    openUnsortedRename: state => {
      state.showUnsortedRename = true
    },
    closeUnsortedRename: state => {
      state.showUnsortedRename = false
    },
    openUnsorted: state => {
      state.showUnsorted = true
    },
    closeUnsorted: state => {
      state.showUnsorted = false
    },
    openDocsStateDropdownAction: state => {
      state.openDocStateDropdown = true
    },
    closeDocsStateDropdownAction: state => {
      state.openDocStateDropdown = false
    },
    openDocsSortingDropdownAction: state => {
      state.openDocsSortingDropdown = true
    },
    closeDocsSortingDropdownAction: state => {
      state.openDocsSortingDropdown = false
    },
    openCollapseMap: (state, action) => {
      state.collapseMap  = true
    },
    closeCollapseMap: (state, action) => {
      state.collapseMap = false
    },
    openDCCalendar: (state, action) => {
      state.showDCCalendar = true
    },
    closeDCCalendar: (state, action) => {
      state.showDCCalendar = false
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
    replaceUnsortedMoveData: (state, action) => {
      if (Array.isArray(action.payload))
      state.unsortedMoveData = action.payload
    },
    replaceForms: (state, action) => {
      if (Array.isArray(action.payload))
      state.sortedForms = action.payload
    },
    replaceSurveys: (state, action) => {
      if (Array.isArray(action.payload))
      state.sortedSurveys = action.payload
    },
    replaceUnsortedData: (state, action) => {
      if (Array.isArray(action.payload))
      state.unsortedData = action.payload
    },
    replaceSelectedUnsortedItem: (state, action) => {
      if (action.payload) {
        state.selectedUnsortedItem = action.payload
      }
    },
    replaceSelectedUnsortedItemData: (state, action) => { 
      state.selectedUnsortedItemData = action.payload
    },
    replaceResponses: (state, action) => {
      if (Array.isArray(action.payload))
      state.sortedResponses = action.payload
    },
    replaceAAs: (state, action) => {
      if (typeof action.payload === 'array')
      state.sortedAAs = action.payload 
    },
    replaceRenderedProjects: (state, action) => {
      if (typeof action.payload === 'object')
      state.renderedProjects = action.payload
    },
    replaceSelectedProjectLocation: (state, action) => {
      if (typeof action.payload === 'object')
      state.selectedProjectLocation = action.payload
    },
    replaceExpantionMap: (state, action) => {
      if (typeof action.payload === 'object')
      state.expantionMap = action.payload
    },
    replaceStationState: (state, action) => {
      if (typeof action.payload === 'string')
      state.stationState = action.payload
    },
    replaceNewUnsortedName: (state, action) => {
      if (typeof action.payload === 'string')
      state.newUnsortedName = action.payload
    },
    replaceDocState: (state, action) => {
      if (typeof action.payload === 'string')
      state.docState = action.payload
    },
    replaceDocSort: (state, action) => {
      if (typeof action.payload === 'string')
      state.docSort = action.payload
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
    },
    replaceEventTitle: (state, action) => {
      if (typeof action.payload === 'string')
      state.eventTitle = action.payload
    },
    replaceEventAllDay: (state, action) => {
      if (typeof action.payload === 'boolean')
      state.eventAllDay = action.payload
    },
    replaceEventDateStart: (state, action) => {
      if (action.payload !== undefined) {
        state.eventDateStart = action.payload
      }
    },
    replaceEventDateEnd: (state, action) => {
      if (action.payload !== undefined) {
        state.eventDateEnd = action.payload
      }
    },
    replaceEventTimeStart: (state, action) => {
      if (action.payload !== undefined) {
        state.eventTimeStart = action.payload
      }
    },
    replaceEventTimeEnd: (state, action) => {
      if (action.payload !== undefined) {
        state.eventTimeEnd = action.payload
      }
    },
    replaceEventReminder: (state, action) => {
      if (typeof action.payload === 'object')
      state.eventReminder = action.payload
    },
    replaceEventGuests: (state, action) => {
      if (Array.isArray(action.payload))
      state.eventGuests = action.payload
    },
    replaceEventDescription: (state, action) => {
      if (typeof action.payload === 'string')
      state.eventDescription = action.payload
    },
    replaceEventLocation: (state, action) => {
      if (typeof action.payload === 'string')
      state.eventLocation = action.payload
    },
    replaceEventColor: (state, action) => {
      if (typeof action.payload === 'object')
      state.eventColor = action.payload
    },
    replaceInviteSearch: (state, action) => {
      state.inviteSearch = action.payload
    },
    replaceFilteredGuests: (state, action) => {
      state.filteredGuests = action.payload
    },
    replaceStartTimeMath: (state, action) => {
      state.startTimeMath = action.payload
    },
    replaceEndTimeMath: (state, action) => {
      state.endTimeMath = action.payload
    },
    replaceSchedule: (state, action) => {
      if (Array.isArray(action.payload))
      state.schedule = action.payload
    },
    replaceAllForms: (state, action) => {
      if (Array.isArray(action.payload))
      state.allForms = action.payload
    },
    replaceSelectedDoc: (state, action) => {
      if (action.payload) {
        state.selectedDoc = action.payload
      }
    },
    replaceSelectedSurvey: (state, action) => {
      if (action.payload) {
        state.selectedSurvey = action.payload
      }
    },
    replaceCalendarDays: (state, action) => {
      if (Array.isArray(action.payload))
      state.calendarDays = action.payload
    },
    replaceCurrentMonth: (state, action) => {
      if (typeof action.payload === 'number')
      state.currentMonth = action.payload
    },
    replaceCurrentYear: (state, action) => {
      if (typeof action.payload === 'number')
      state.currentYear = action.payload
    },
    replaceReminderProject: (state, action) => {
      if (typeof action.payload === 'object')
      state.reminderProject = action.payload
    },
    replaceReminderColor: (state, action) => {
      if (typeof action.payload === 'object')
      state.reminderColor = action.payload
    },
    replaceReminderTime: (state, action) => {
      if (typeof action.payload === 'object')
      state.reminderTime = action.payload
    },
    replaceSelectedEvent: (state, action) => {
      if (action.payload) {
        state.selectedEvent = action.payload
      }
    },
    replaceLocalStartTime: (state, action) => {
      if (action.payload !== undefined) {
        state.localStartTime = action.payload
      }
    },
    replaceLocalEndTime: (state, action) => {
      if (action.payload !== undefined) {
        state.localEndTime = action.payload
      }
    },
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
  replaceDocState,
  replaceForms,
  openDocsStateDropdownAction,
  closeDocsStateDropdownAction,
  openDocsSortingDropdownAction,
  closeDocsSortingDropdownAction,
  replaceDocSort,
  replaceRenderedDocs,
  replaceSurveys,
  replaceResponses,
  openCollapseMap,
  closeCollapseMap,
  openUnsorted,
  closeUnsorted,
  replaceUnsortedData,
  openUnsortedDataAction,
  closeUnsortedDataAction,
  replaceSelectedUnsortedItem,
  replaceSelectedUnsortedItemData,
  openMoveUnsortedDataAction,
  closeMoveUnsortedDataAction,
  replaceSelectedProjectLocation,
  openUnsortedSlideUpAction,
  closeUnsortedSlideUpAction,
  replaceNewUnsortedName,
  openUnsortedRename,
  closeUnsortedRename,
  openUnsortedArchive,
  closeUnsortedArchive,
  openUnsortedSelectBlueFrame,
  closeUnsortedSelectBlueFrame,
  replaceUnsortedMoveData,
  openSelectorMode,
  closeSelectorMode,
  openDCDrag,
  closeDCDrag,
  openDCCalendar,
  closeDCCalendar,
  replaceEventTitle,
  replaceEventAllDay,
  replaceEventDateStart,
  replaceEventDateEnd,
  replaceEventTimeStart,
  replaceEventTimeEnd,
  replaceEventReminder,
  replaceEventGuests,
  replaceEventDescription,
  replaceEventLocation,
  replaceEventColor,
  openFocus,
  closeFocus,
  replaceInviteSearch,
  replaceFilteredGuests,
  replaceStartTimeMath,
  replaceEndTimeMath,
  replaceSchedule,
  replaceAllForms,
  replaceSelectedDoc,
  replaceSelectedSurvey,
  replaceCurrentMonth,
  replaceCurrentYear,
  replaceCalendarDays,
  replaceReminderProject,
  replaceReminderColor,
  replaceReminderTime,
  replaceSelectedEvent,
  replaceLocalStartTime,
  replaceLocalEndTime,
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
export const selectShowUnsorted = state => state.projectRender.showUnsorted
export const selectStationState = state => state.projectRender.stationState
export const selectDocState = state => state.projectRender.docState
export const selectOpenDocsStateDropdown = state => state.projectRender.openDocStateDropdown
export const selectOpenDocsSortingDropdown = state => state.projectRender.openDocsSortingDropdown
export const selectDocSort = state => state.projectRender.docSort
export const selectSortedForms = state => state.projectRender.sortedForms
export const selectSortedSurveys = state => state.projectRender.sortedSurveys
export const selectSortedResponses = state => state.projectRender.sortedResponses
export const selectCollapseMap = state => state.projectRender.collapseMap
export const selectUnsortedData = state => state.projectRender.unsortedData
export const selectOpenUnsortedData = state => state.projectRender.openUnsortedData
export const selectSelectedUnsortedItem = state => state.projectRender.selectedUnsortedItem
export const selectSelectedUnsortedItemData = state => state.projectRender.selectedUnsortedItemData
export const selectOpenMoveUnsortedData = state => state.projectRender.openMoveUnsortedData
export const selectSelectedProjectLocation = state => state.projectRender.selectedProjectLocation
export const selectOpenUnsortedSlideUp = state => state.projectRender.openUnsortedSlideUp
export const selectNewUnsortedName = state => state.projectRender.newUnsortedName
export const selectShowUnsortedRename = state => state.projectRender.showUnsortedRename
export const selectShowUnsortedArchive = state => state.projectRender.showUnsortedArchive
export const selectUnsortedSelectBlueFrame = state => state.projectRender.unsortedSelectBlueFrame
export const selectUnsortedMoveData = state => state.projectRender.unsortedMoveData
export const selectSelectorMode = state => state.projectRender.selectorMode
export const selectShowDCDrag = state => state.projectRender.showDCDrag
export const selectShowDCCalendar = state => state.projectRender.showDCCalendar
export const selectEventTitle = state => state.projectRender.eventTitle
export const selectEventAllDay = state => state.projectRender.eventAllDay
export const selectEventDateStart = state => state.projectRender.eventDateStart
export const selectEventDateEnd = state => state.projectRender.eventDateEnd
export const selectEventTimeStart = state => state.projectRender.eventTimeStart
export const selectEventTimeEnd = state => state.projectRender.eventTimeEnd
export const selectEventReminder = state => state.projectRender.eventReminder
export const selectEventGuests = state => state.projectRender.eventGuests
export const selectEventDescription = state => state.projectRender.eventDescription
export const selectEventLocation = state => state.projectRender.eventLocation
export const selectEventColor = state => state.projectRender.eventColor
export const selectIsFocused = state => state.projectRender.isFocused
export const selectInviteSearch = state => state.projectRender.inviteSearch
export const selectFilteredGuests = state => state.projectRender.filteredGuests
export const selectStartTimeMath = state => state.projectRender.startTimeMath
export const selectEndTimeMath = state => state.projectRender.endTimeMath
export const selectSchedule = state => state.projectRender.schedule
export const selectAllForms = state => state.projectRender.allForms
export const selectSelectedDoc = state => state.projectRender.selectedDoc
export const selectSelectedSurvey = state => state.projectRender.selectedSurvey
export const selectCurrentMonth = state => state.projectRender.currentMonth
export const selectCurrentYear = state => state.projectRender.currentYear
export const selectCalendarDays = state => state.projectRender.calendarDays
export const selectReminderProject = state => state.projectRender.reminderProject
export const selectReminderColor = state => state.projectRender.reminderColor
export const selectReminderTime = state => state.projectRender.reminderTime
export const selectSelectedEvent = state => state.projectRender.selectedEvent
export const selectLocalStartTime = state => state.projectRender.localStartTime
export const selectLocalEndTime = state => state.projectRender.localEndTime

export default projectRendersSlice.reducer