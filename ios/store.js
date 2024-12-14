import { configureStore } from '@reduxjs/toolkit'
import projectRenderSlice from './ecosphere/catalogPages/Projects/projectRenderSlice'
import docsDataSlice from './ecodocs/docsDataSlice'
import docsRenderSlice from './ecodocs/docsRenderSlice'
import devtoolsEnhancer from 'redux-devtools-expo-dev-plugin'

export default configureStore({
  reducer: {
    projectRender: projectRenderSlice,
    docsData: docsDataSlice,
    docsRender: docsRenderSlice,
  },
  devTools: false,
  enhancers: (getDefaultEnhancers) => 
    getDefaultEnhancers().concat(devtoolsEnhancer({trace: true})),
})