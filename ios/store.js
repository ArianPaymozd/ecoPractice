import { configureStore } from '@reduxjs/toolkit'
import projectRenderSlice from './ecosphere/catalogPages/Projects/projectRenderSlice'
import devtoolsEnhancer from 'redux-devtools-expo-dev-plugin'

export default configureStore({
  reducer: {
    projectRender: projectRenderSlice
  },
  devTools: false,
  enhancers: (getDefaultEnhancers) => 
    getDefaultEnhancers().concat(devtoolsEnhancer({trace: true})),
})