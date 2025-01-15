import { configureStore } from '@reduxjs/toolkit'
import projectRenderSlice from './ecosphere/slices/projectRenderSlice'
import docsDataSlice from './ecodocs/slices/docsDataSlice'
import docsRenderSlice from './ecodocs/slices/docsRenderSlice'
import globalValuesSlice from './slices/globalValuesSlice'
import orgDataSlice from './slices/orgDataSlice'
import permissionsSlice from './slices/permissionsSlice'
import devtoolsEnhancer from 'redux-devtools-expo-dev-plugin'

export default configureStore({
  reducer: {
    projectRender: projectRenderSlice,
    docsData: docsDataSlice,
    docsRender: docsRenderSlice,
    globalValues: globalValuesSlice,
    orgData: orgDataSlice,
    permissions: permissionsSlice
  },
  devTools: false,
  enhancers: (getDefaultEnhancers) => 
    getDefaultEnhancers().concat(devtoolsEnhancer({trace: true})),
})