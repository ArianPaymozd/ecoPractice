import { createSlice } from "@reduxjs/toolkit"

const snapDataSlice = createSlice({
	name: 'snapData',
	initialState: {
		exports: [],
	},
	reducers: {
		replaceExports: (state, action) => {
			if (Array.isArray(action.payload))
			state.exports = action.payload
		}
	}
})

export const {
	replaceExports,
} = snapDataSlice.actions

export const selectExports = state => state.snapData.exports

export default snapDataSlice.reducer