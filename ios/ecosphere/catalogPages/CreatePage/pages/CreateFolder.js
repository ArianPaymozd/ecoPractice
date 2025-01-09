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

const CreateFolder = ({useCreatePageHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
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
    <SlideUp toggler={closePage} padding={true} zIndex={20}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
        <SvgButton
          onPress={() => {
            closePage();
          }}
        >
          <EcoCloseX />
        </SvgButton>
        <View style={{ marginLeft: getResponsiveWidth(20) }}>
          <Text style={{ ...styles.header }}>New Folder</Text>
        </View>
      </View>
      <Text style={{ ...styles.inputText, marginTop: getResponsiveHeight(36) }}>Folder Name *</Text>
      <View style={{ marginTop: getResponsiveHeight(12) }}>
        <TextInput
          placeholder='Folder Name'
          style={{
            ...styles.inputBox,
            ...styles.inputText,
            borderColor: folderError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.4)',
          }}
          value={newFolder}
          onChangeText={setNewFolder}
          placeholderTextColor={styles.placeholderInputText.color}
          placeholderStyle={styles.placeholderInputText.fontFamily}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginTop: getResponsiveHeight(8),
          height: getResponsiveHeight(16),
          flexWrap: 'wrap',
        }}
      >
        {folderError.length > 0 &&
          <View style={{flexDirection: 'row'}}>
            <EcoWarning />
            <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8), width: getResponsiveWidth(333) }}>
              {folderError}
            </Text>
          </View>
        }
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: getResponsiveHeight(44),
          marginBottom: getResponsiveHeight(36),
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setCreatingFolder(false);
            setFolderError('');
          }}
        >
          <EcoButton 
            subtext={'Cancel'}
            color={'#3F3F3F'}
            width={getResponsiveWidth(171)}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleCreateFolder()}
          disabled={!newFolder.length}
        >
          <EcoButton
            subtext='Create Folder'
            color= {newFolder.length ? '#76B1CC' : '#3F3F3F'}
            width={getResponsiveWidth(171)}
            textColor={newFolder.length ? '#f1f1f1' : '#727272'}
          />
        </TouchableOpacity>
      </View>
    </SlideUp>
  );
};

export default CreateFolder;
