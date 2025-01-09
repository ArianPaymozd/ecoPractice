import { createSlice } from "@reduxjs/toolkit"

const permissionsSlice = createSlice({
  name: 'permissions',
  initialState: {
    permissions: [],
    userPermissions: [],
  },
  reducers: {
    replacePermissions: (state, action) => {
      state.permissions = action.payload
    },
    replaceUserPermissions: (state, action) => {
      state.userPermissions = action.payload
    }
  }
})
    
export const { 
  replacePermissions,
  replaceUserPermissions
} = permissionsSlice.actions

export const selectPermissions = state => state.permissions.permissions
export const selectUserPermissions = state => state.permissions.userPermissions

export default permissionsSlice.reducer