import { configureStore } from '@reduxjs/toolkit'
import projectRenderSlice from './ecosphere/slices/projectRenderSlice'
import docsDataSlice from './ecodocs/slices/docsDataSlice'
import docsRenderSlice from './ecodocs/slices/docsRenderSlice'
import globalValuesSlice from './slices/globalValuesSlice'
import orgDataSlice from './slices/orgDataSlice'
import permissionsSlice from './slices/permissionsSlice'
import globalDataSlice from './slices/globalDataSlice'
import devtoolsEnhancer from 'redux-devtools-expo-dev-plugin'
import snapDataSlice from './ecosnap/slices/snapDataSlice'
import sphereSlice from './ecosphere/LocalData/sphereSlice'
import snapSlice from './ecosnap/LocalData/snapSlice'
import docsSlice from './ecodocs/LocalData/docsSlice'

export default configureStore({
  reducer: {
    projectRender: projectRenderSlice,
    docsData: docsDataSlice,
    docsRender: docsRenderSlice,
    globalValues: globalValuesSlice,
    globalData: globalDataSlice,
    orgData: orgDataSlice,
    permissions: permissionsSlice,
    snapData: snapDataSlice,
    sphere: sphereSlice,
    snap: snapSlice,
    docs: docsSlice,
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: false,
  enhancers: (getDefaultEnhancers) => 
    getDefaultEnhancers().concat(devtoolsEnhancer({trace: true})),
})