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

import EcoCloseX from '../../../assets/icons/EcoCloseX.svg';
import EcoWarning from '../../../assets/icons/EcoWarning.svg';
import EcoDropDownArrow from '../../../assets/icons/EcoDropDownArrow.svg';
import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoButton from '../../../../ecoUI/EcoButton';

const CreateProject = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    folders,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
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
      <SlideUp padding={true} toggler={() => setShowCreateProject(false)} offset={avoidanceOffset} zIndex={20}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
          <SvgButton
            onPress={() => {
              closePage();
            }}
          >
            <EcoCloseX />
          </SvgButton>
          <View style={{ marginLeft: getResponsiveWidth(20) }}>
            <Text style={{ ...styles.header }}>New Project</Text>
          </View>
        </View>
        <View style={{ marginTop: getResponsiveHeight(36) }}>
          <Text style={{ ...styles.inputText }}>Project Name *</Text>
          <View style={{ marginTop: getResponsiveHeight(12) }}>
            <TextInput
              placeholder='Project Name'
              style={{
                ...styles.inputBox,
                ...styles.inputText,
                borderColor: newProjNameError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.45)',
              }}
              value={newName}
              onChangeText={setNewName}
              placeholderTextColor={styles.placeholderInputText.color}
              placeholderStyle={styles.placeholderInputText.fontFamily}
            />
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(8),
            height: getResponsiveHeight(16),
            flexWrap: 'wrap',
          }}
        >
          {newProjNameError.length > 0 &&
            <View style={{flexDirection: 'row'}}>
              <EcoWarning />
              <Text numberOfLines={2} style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8), width: getResponsiveWidth(300), height: getResponsiveHeight(40) }}>
                {newProjNameError}
              </Text>
            </View>
          }
        </View>
        <View style={{ marginTop: getResponsiveHeight(24) }}>
          <Text style={{ ...styles.inputText }}>Client Name *</Text>
          <View style={{ marginTop: getResponsiveHeight(12) }}>
            <TextInput
              placeholder='Client Name'
              style={{
                ...styles.inputBox,
                ...styles.inputText,
                borderColor: newClientError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.45)',
              }}
              value={newClient}
              onChangeText={setNewClient}
              placeholderTextColor={styles.placeholderInputText.color}
              placeholderStyle={styles.placeholderInputText.fontFamily}
            />
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(8),
            height: getResponsiveHeight(16),
            flexWrap: 'wrap',
          }}
        >
          {newClientError.length > 0 &&
            <View style={{flexDirection: 'row'}}>
              <EcoWarning />
              <Text numberOfLines={2} style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8), width: getResponsiveWidth(300), height: getResponsiveHeight(40) }}>
                {newClientError}
              </Text>
            </View>
          }
        </View>
        <View style={{ marginTop: getResponsiveHeight(24) }}>
          <Text style={{ ...styles.inputText }}>Project Number *</Text>
          <View style={{ marginTop: getResponsiveHeight(12) }}>
            <TextInput
              placeholder='Project Number'
              keyboardType='number-pad'
              style={{
                ...styles.inputBox,
                ...styles.inputText,
                borderColor: newProjNumError.length ? '#CF6679' : 'rgba(204, 204, 204, 0.45)',
              }}
              value={newNumber}
              onChangeText={setNewNumber}
              placeholderTextColor={styles.placeholderInputText.color}
              placeholderStyle={styles.placeholderInputText.fontFamily}
              onFocus={() => {setAvoidanceOffset(-250)}}
            />
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(8),
            height: getResponsiveHeight(16),
            flexWrap: 'wrap',
          }}
        >
          {newProjNumError.length > 0 &&
            <View style={{flexDirection: 'row'}}>
              <EcoWarning />
              <Text numberOfLines={2} style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8), width: getResponsiveWidth(300), height: getResponsiveHeight(40) }}>
                {newProjNumError}
              </Text>
            </View>
          }
        </View>
        <View style={{ marginTop: getResponsiveHeight(24) }}>
          <Text style={{ ...styles.inputText }}>Folder Location (Optional)</Text>
          <View style={{ marginTop: getResponsiveHeight(12) }}>
            <TouchableOpacity
              style={{
                ...styles.inputBox,
                ...styles.inputText,
                height: getResponsiveHeight(54),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor: 'rgba(204, 204, 204, 0.45)',
              }}
              onPress={() => setChooseFolderDropdown(true)}
            >
              <Text style={{ ...styles.inputText }}>
                {selectedFolder.length ? selectedFolder : 'Choose folder'}
              </Text>
              <EcoDropDownArrow style={{ marginRight: getResponsiveWidth(16) }} />
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52), marginBottom: getResponsiveHeight(36) }}
        >
          <TouchableOpacity
            onPress={() => {
              setShowAddAssetState('');
              setSelectedFolder('');
              setShowCreateProject(false)
            }}
          >
            <EcoButton
              subtext='Cancel'
              color= '#3F3F3F'
              width={getResponsiveWidth(171)}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleProjectCreation()}
            disabled={!newName.length || !newClient.length || !newNumber.length}
          >
            <EcoButton
              subtext='Create Project'
              color= {!newName.length || !newClient.length || !newNumber.length ? '#3f3f3f' : '#76B1CC'}
              width={getResponsiveWidth(171)}
              textColor={!newName.length || !newClient.length || !newNumber.length ? '#727272' : '#f1f1f1'}
            />
          </TouchableOpacity>
        </View>
      </SlideUp>
      {chooseFolderDropdown &&
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), ...styles.slideUp }}>
          <Picker
            selected={selectedFolder}
            set={setSelectedFolder}
            items={folders.map((folder) => {
              return { label: folder.folder, value: folder.folder };
            })}
            toggler={setChooseFolderDropdown}
            name='Change Photo Station'
          />
        </View>
      }
    </>
  );
};

export default CreateProject;
