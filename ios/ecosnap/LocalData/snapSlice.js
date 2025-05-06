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
      if (!Array.isArray(action.payload)) {
        return
      }
      const stations = action.payload.filter(i => typeof i === "object")
      AsyncStorage.setItem('Stations', JSON.stringify(stations))
      state.Stations = stations
    },
    replaceImagesModel: (state, action) => {
      if (!Array.isArray(action.payload)) {
        return
      }
      const images = action.payload.filter(i => typeof i === "object")
      AsyncStorage.setItem('Images', JSON.stringify(images))
      state.Images = images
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