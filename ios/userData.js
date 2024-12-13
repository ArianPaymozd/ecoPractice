import { createSlice } from "@reduxjs/toolkit"

const userDataSlice = createSlice({
  name: 'userData',
  initialState: {
    userRole: {},
    userEmail: '',
    authState: '',
    firstName: '',
    lastName: '',
    profilePicture: '',
  },
  reducers: {
    editUserEmail: (state, action) => {
      state.userEmail = action.payload.toLowerCase()
    },
    replaceUserRole: (state, action) => {
      state.userRole = action.payload
    },
    replaceAuthState: (state, action) => {
      state.authState = action.payload
    },
    replaceFirstName: (state, action) => {
      state.firstName = action.payload
    },
    replaceLastName: (state, action) => {
      state.lastName = action.payload
    },
    replaceProfilePicture: (state, action) => {
      state.profilePicture = action.payload
    },
  }
})
    
export const { 
  editUserEmail,
  replaceUserRole,
  replaceAuthState,
  replaceFirstName,
  replaceLastName,
  replaceProfilePicture
} = userDataSlice.actions

export const selectUserEmail = state => state.userData.userEmail
export const selectUserRole = state => state.userData.userRole
export const selectAuthState = state => state.userData.authState
export const selectFirstName = state => state.userData.firstName
export const selectLastName = state => state.userData.lastName
export const selectProfilePicture = state => state.userData.profilePicture


export default userDataSlice.reducer