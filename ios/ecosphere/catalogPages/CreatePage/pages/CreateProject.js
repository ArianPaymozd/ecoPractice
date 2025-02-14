import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import Picker from '../../../../universalComponents/Picker';

import { gridArea } from '../../../../layoutHelpers';

import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';
import * as Device from 'expo-device';

import EcoCloseX from '../../../assets/icons/EcoCloseX.svg';
import EcoWarning from '../../../assets/icons/EcoWarning.svg';
import EcoDropDownArrow from '../../../assets/icons/EcoDropDownArrow.svg';
import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoButton from '../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../ecoUI/PopupInputVer';

const CreateProject = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    folders,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();

  const {
    newName, setNewName,
    newProjNameError,
    newClient, setNewClient,
    newClientError,
    newNumber, setNewNumber,
    newProjNumError, 
    setShowCreateProject,
    selectedFolder, setSelectedFolder,
    chooseFolderDropdown, setChooseFolderDropdown,
    avoidanceOffset, setAvoidanceOffset,




    buttonDimentions,




    closePage,




    handleProjectCreation,




    styles
  } = useCreatePageHelpers



  return (
    <>
      <PopupInputVer
        title='Create New Project'
        inputTitle={['Project Name *', 'Client Name *', 'Project Number *']}
        placeholder={['Enter project name', 'Enter client name',]}
        value={[newName, newClient]}
        onChangeText={[setNewName, setNewClient]}
        inputs={2}
      >
        <View style={{
          flexDirection: 'column',
        }}>
          <Text style={{
              fontSize: Device.deviceType === 2 ? getResponsiveTabletHeight(13.5) : getResponsiveHeight(12.5),
              color: '#f1f1f1',
              fontFamily: 'Poppins-Medium',
              marginBottom: Device.deviceType===2 ? getResponsiveTabletHeight(20) : getResponsiveHeight(16),
            }}>
              Project Number *
            </Text>

            <TextInput 
              placeholder='Enter Project Number'
              placeholderTextColor= '#cccccc'
              value = {newNumber}
              onChangeText={setNewNumber}
              keyboardType='numeric'
              style={{
                borderBottomColor: '#717171',
                borderBottomWidth: 1,
                paddingBottom: Device.deviceType===2 ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
                fontFamily: 'Poppins-Regular',
                fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(14) : getResponsiveHeight(14),
                color: '#f1f1f1',
              }}
              keyboardAppearance="dark"
            />
        </View>
        <View style={{
          flexDirection: 'column',
        }}>
          <Text style={{
            fontSize: Device.deviceType === 2 ? getResponsiveTabletHeight(13.5) : getResponsiveHeight(12.5),
            color: '#f1f1f1',
            fontFamily: 'Poppins-Medium',
            marginTop: Device.deviceType === 2 ? getResponsiveTabletHeight(44) : getResponsiveHeight(44),
            marginBottom: Device.deviceType===2 ? getResponsiveTabletHeight(20) : getResponsiveHeight(16),
          }}>
            Choose folder location (Optional)
          </Text>

          <TouchableOpacity style={{
              borderBottomColor: '#717171',
              borderBottomWidth: 1,
              paddingBottom: Device.deviceType===2 ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            onPress={() => setChooseFolderDropdown(true)}
          >
            <Text style={{               
              fontFamily: 'Poppins-Regular',
              fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(14) : getResponsiveHeight(14),
              color: '#f1f1f1',
            }}>
              {selectedFolder.length ? selectedFolder : 'Choose folder'}
            </Text>

            <EcoDropDownArrow style={{ marginRight: Device.deviceType===2 ? getResponsiveTabletHeight(4) : getResponsiveWidth(4) }} />
            
          </TouchableOpacity>

        </View>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: Device.deviceType===2 ? getResponsiveTabletHeight(48) : getResponsiveHeight(52),
        }}>
          <EcoButton
            subtext='Cancel'
            borderColor='#707070'
            border={true}
            onPress={() => {
              setShowAddAssetState('');
              setSelectedFolder('');
              setNewName('');
              setNewClient('');
              setNewNumber('');
              setShowCreateProject(false)
            }}
          />
          <EcoButton
            subtext='Create'
            color= {newName.length && newClient.length && newNumber.length ? '#76B1CC' : '#3F3F3F'}
            textColor={newName.length && newClient.length && newNumber.length ? '#f1f1f1' : '#727272'}
            onPress={() => handleProjectCreation()}
            disabled={!newName.length || !newClient.length || !newNumber.length}
          />
        </View>
      </PopupInputVer>
      {chooseFolderDropdown &&
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), ...styles.slideUp }}>
          <Picker
            selected={selectedFolder}
            set={setSelectedFolder}
            items={folders.map((folder) => {
              return { label: folder.folder, value: folder.folder };
            })}
            toggler={setChooseFolderDropdown}
            name='Select folder location'
          />
        </View>
      }
    </>
  );
};

export default CreateProject;
