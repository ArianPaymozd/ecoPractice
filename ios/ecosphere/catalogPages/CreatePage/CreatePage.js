import {
  Pressable,
} from 'react-native';
import Picker from '../../../universalComponents/Picker';

import { gridArea } from '../../../layoutHelpers';

import useCreatePageHelpers from './useCreatePageHelpers';
import CreateFolder from './pages/CreateFolder';
import CreateProject from './pages/CreateProject';
import CreateAsset from './pages/CreateAsset/CreateAsset';
import DataPage from './pages/CreateAsset/pages/DataPage';
import Menu from './pages/Menu';

const CreatePage = () => {

  const helpers = useCreatePageHelpers()
  const {
    openDropdown,
    sortState,
    creatingFolder,
    showCreateProject,
    showCreateAsset,




    closePage,




    handleToggleDropdown,
    handleSort,
  } = helpers



  return (
    <>
      <Pressable
        onPress={() => closePage()}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 15 }}
      ></Pressable>
      <Menu useCreatePageHelpers={helpers} />
      {creatingFolder &&
        <CreateFolder useCreatePageHelpers={helpers} />
      }
      {showCreateProject &&
        <CreateProject useCreatePageHelpers={helpers} />
      }
      {showCreateAsset &&
        //<CreateAsset useCreatePageHelpers={helpers} />
        <DataPage useCreatePageHelpers={helpers} />
      } 
      {/* //create asset when in snap, data page when not */}
      

      {openDropdown &&
        <Picker
          toggler={handleToggleDropdown}
          set={handleSort}
          selected={sortState}
          name='Sorting - Projects'
          items={[
            { label: 'Project Name', value: 'name' },
            { label: 'Project Client', value: 'client' },
            { label: 'Project Number (Numeric Order)', value: 'number' },
            { label: 'Folder', value: 'folder' },
            { label: 'Favorite', value: 'favorite' },
          ]}
        />
      }
    </>
  );
};

export default CreatePage;
