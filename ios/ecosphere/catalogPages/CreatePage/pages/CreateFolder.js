import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useUniversalState } from '../../../../Context';

import EcoCloseX from '../../../assets/icons/EcoCloseX.svg';
import EcoWarning from '../../../assets/icons/EcoWarning.svg';
import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoButton from '../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../ecoUI/PopupInputVer';

const CreateFolder = ({useCreatePageHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet
  } = useUniversalState();

  const {
    newFolder, setNewFolder,
    setCreatingFolder,
    folderError, setFolderError,




    buttonDimentions,




    closePage,




    handleCreateFolder,




    styles
  } = useCreatePageHelpers



  return (
    <PopupInputVer
      title='Create New Folder'
      inputTitle='Folder Name'
      placeholder='Enter folder name'
      value={newFolder}
      onChangeText={setNewFolder}
    >
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}>
         <EcoButton 
            subtext={'Cancel'}
            color={'#3F3F3F'}
            onPress={() => {
              setCreatingFolder(false);
              setFolderError('');
              setNewFolder('');
            }}
          />
          <EcoButton
            subtext='Create Folder'
            onPress={() => handleCreateFolder()}
            disabled={!newFolder.length}
            color= {newFolder.length ? '#76B1CC' : '#3F3F3F'}
            textColor={newFolder.length ? '#f1f1f1' : '#727272'}
          />
      </View>
    </PopupInputVer>
  );
};

export default CreateFolder;
