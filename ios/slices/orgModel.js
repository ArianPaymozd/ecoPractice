import AsyncStorage from "@react-native-async-storage/async-storage"
import { createSlice } from "@reduxjs/toolkit"

const orgDataSlice = createSlice({
  name: 'orgData',
  initialState: {
    org: {},
    roles: [],
  },
  reducers: {
    replaceOrg: (state, action) => {
      state.org = action.payload
    },
    replaceRoles: (state, action) => {
      state.roles = action.payload
    },
    renameOrg: (state, action) => {
      state.org.orgName = action.payload
      const org = AsyncStorage.getItem('org')
      org.orgName = action.payload
      AsyncStorage.setItem('org', org)
    }
  }
})
    
export const { 
} = orgDataSlice.actions

export const selectOrgs = state => state.orgData.orgs
export const selectOrg = state => state.orgData.org
export const selectRoles = state => state.orgData.roles
export const selectLogo = state => state.orgData.logo
export const selectInviteOrgCode = state => state.orgData.inviteOrgCode
export const selectInviteOrgName = state => state.orgData.inviteOrgName
export const selectInviteRole = state => state.orgData.inviteRole
export const selectOrgJoined = state => state.orgData.orgJoined
export const selectOrgCode = state => state.orgData.orgCode
export const selectOrgName = state => state.orgData.orgName

export default orgDataSlice.reducer