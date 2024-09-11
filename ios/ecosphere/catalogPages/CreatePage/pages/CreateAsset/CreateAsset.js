import {
  Pressable,
} from 'react-native';

import AddProjAssets from './pages/AddProjAssets';
import { gridArea } from '../../../../../layoutHelpers';

import { useGlobalState } from '../../../../Context';

import AppPage from './pages/AppPage';
import ProjectPage from './pages/ProjectPage';

const CreateAsset = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    showAddAssetState,
  } = useGlobalState();


  const {
    selectingAsset,
    selectedProjectID, 
    showAppPage, 
  } = useCreatePageHelpers



  return (
    <>
      {selectedProjectID.length === 0 && selectingAsset &&
        <ProjectPage useCreatePageHelpers={useCreatePageHelpers} />
      }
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
