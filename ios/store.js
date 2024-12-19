import { configureStore } from '@reduxjs/toolkit'
import projectRenderSlice from './ecosphere/slices/projectRenderSlice'
import docsDataSlice from './ecodocs/slices/docsDataSlice'
import docsRenderSlice from './ecodocs/slices/docsRenderSlice'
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