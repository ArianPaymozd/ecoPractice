import AsyncStorage from "@react-native-async-storage/async-storage"
import { createSlice } from "@reduxjs/toolkit"

const snapSlice = createSlice({
  name: 'snap',
  initialState: {
    Stations: [],
    Images: [],
  },
  reducers: {
    replaceStationsModel: (state, action) => {
      AsyncStorage.setItem('Stations', JSON.stringify(action.payload))
      state.Stations = action.payload
    },
    replaceImagesModel: (state, action) => {
      AsyncStorage.setItem('Images', JSON.stringify(action.payload))
      state.Images = action.payload
    },
  }
})
    
export const {
  replaceStationsModel,
  replaceImagesModel,
} = snapSlice.actions

export const selectStationsModel = (state) => state.snap.Stations
export const selectImagesModel = (state) => state.snap.Images




export default snapSlice.reducer