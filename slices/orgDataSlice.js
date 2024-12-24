import { createSlice } from "@reduxjs/toolkit"

const orgDataSlice = createSlice({
  name: 'orgData',
  initialState: {
    org: {},
    roles: [],
    logo: '',
    inviteOrgCode: null,
    inviteOrgName: '',
    inviteRole: null,
    orgJoined: false,
    orgCode: '',
    orgName: '',
    orgs: [],
  },
  reducers: {
    replaceOrgs: (state, action) => {
      state.orgs = action.payload
    },
    replaceOrg: (state, action) => {
      state.org = action.payload
    },
    replaceRoles: (state, action) => {
      state.roles = action.payload
    },
    replaceLogo: (state, action) => {
      state.logo = action.payload
    },
    replaceInviteOrgCode: (state, action) => {
      state.inviteOrgCode = action.payload
    },
    replaceInviteOrgName: (state, action) => {
      state.inviteOrgName = action.payload
    },
    replaceInviteRole: (state, action) => {
      state.inviteRole = action.payload
    },
    replaceOrgJoined: (state, action) => {
      state.orgJoined = action.payload
    },
    replaceOrgCode: (state, action) => {
      state.orgCode = action.payload
    },
    replaceOrgName: (state, action) => {
      state.orgName = action.payload
    },
  }
})
    
export const { 
  replaceOrgs,
  replaceOrg,
  replaceRoles,
  replaceLogo,
  replaceInviteOrgCode,
  replaceInviteOrgName,
  replaceInviteRole,
  replaceOrgJoined,
  replaceOrgCode,
  replaceOrgName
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