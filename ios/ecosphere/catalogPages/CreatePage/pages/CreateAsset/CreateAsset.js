import {
  Pressable,
} from 'react-native';

import AddProjAssets from './pages/AddProjAssets';
import { gridArea } from '../../../../../layoutHelpers';

import { useGlobalState } from '../../../../Context';

import AppPage from './pages/AppPage';
import ProjectPage from './pages/ProjectPage';
import DataPage from './pages/DataPage';

const CreateAsset = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    showAddAssetState,
  } = useGlobalState();


  const {
    selectingAsset,
    selectedProjectID, 
    showAppPage, 
    showDataPage,
  } = useCreatePageHelpers



  return (
    <>
      {selectedProjectID.length === 0 && selectingAsset &&
        <ProjectPage useCreatePageHelpers={useCreatePageHelpers} />
      }
      {/* {
        showDataPage &&
          <DataPage useCreatePageHelpers={useCreatePageHelpers} />
      } */}
      {showAppPage &&
        <AppPage useCreatePageHelpers={useCreatePageHelpers} />
      }
      {showAddAssetState.length > 0 && 
        <>
          <AddProjAssets useCreatePageHelpers={useCreatePageHelpers} />
        </>
      }
    </>
  );
};

export default CreateAsset;
