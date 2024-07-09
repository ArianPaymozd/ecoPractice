import {
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  View,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useGlobalState } from '../../../../Context';
import { fillProjects } from '../../../../helpers/catalogHelpers';
import {
  editAA,
  editStation,
  favoriteAA,
  favoriteProject,
  favoriteStation,
  moveProject,
} from '../../../../helpers/fetchHelpers';
import { gridArea } from '../../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../../Context';

import EcoManageAccess from '../../../../assets/icons/EcoManageAccess.svg';
import EcoStarOpen from '../../../../assets/icons/EcoStarOpen.svg';
import EcoUserProfileEdit from '../../../../assets/icons/EcoUserProfileEdit.svg';
import EcoMove from '../../../../assets/icons/EcoMove.svg';
import EcoTrashcan from '../../../../assets/icons/EcoTrashcan.svg';
import EcoLocked from '../../../../../assets/EcoLocked.svg';
import EcoCloseX from '../../../../assets/icons/EcoCloseX.svg';
import EcoWarning from '../../../../assets/icons/EcoWarning.svg';

import Picker from '../../../../../universalComponents/Picker';
import ManageAccess from '../pages/ManageAccess./ManageAccess';
import MergeAsset from '../pages/MergeAsset/MergeAsset';
import CopyAsset from '../pages/CopyAsset/CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../universalComponents/SlideUp';
import useModalHelpers from '../useModalHelpers';

const RenameAsset = ({useModalHelpers}) => {
  const {
    isModalVisible,
    folders,
  } = useGlobalState();

  const {
    orgs,
    deviceHeight,
    deviceWidth,
    projects,
    orgCode,
    projectID,
    userEmail,
    getResponsiveHeight,
    getResponsiveWidth,
    isConnected,
  } = useUniversalState();

  const {
    selected,
    deleting, setDeleting,
    editing, setEditing,
    moving, setMoving,
    newName, setNewName,
    newClient, setNewClient,
    newNumber, setNewNumber,
    managingAccess, setManagingAccess,
    merging, setMerging,
    copying, setCopying,
    renamingAsset, setRenamingAsset,
    newAssetName, setNewAssetName,
    renameStationError, setRenameStationError,


    names,
    app,




    getProjectName,
    getSubtitle,




    handleCloseModal,
    handleMove,
    handleFavoriteProject,
    handleSubmit,
    handleDelete,




    styles,
  } = useModalHelpers


  return (
    <SlideUp toggler={() => {setRenamingAsset(false); setRenameStationError(false); setNewAssetName("")}} zIndex={15} padding={true}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(28),
          marginBottom: getResponsiveHeight(32),
        }}
      >
        <TouchableOpacity
          onPress={() => {setRenamingAsset(false); setRenameStationError(false); setNewAssetName("")}}
        >
          <EcoCloseX height={getResponsiveHeight(13)}/>
        </TouchableOpacity>
        <Text
          style={{
            ...styles.headerText,
            marginLeft: getResponsiveWidth(20),
            fontSize: getResponsiveHeight(18),
          }}
        >
          Rename Asset
        </Text>
      </View>
      <TextInput
        value={newAssetName}
        style={[{
          ...styles.inputBox,
          ...styles.inputText,
          fontSize: getResponsiveHeight(14),
          paddingVertical: getResponsiveHeight(15),
          paddingHorizontal: getResponsiveWidth(16),
        },
        renameStationError && {
          borderColor: "#CF6679",
          borderWidth: 2.5
        }
        ]}
        onChangeText={setNewAssetName}
        placeholderTextColor={styles.placeholderInputText.color}
        placeholderStyle={styles.placeholderInputText.fontFamily}
      />
      {renameStationError && 
        <View
          style={{
            marginTop: getResponsiveHeight(8),
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          <EcoWarning height={getResponsiveHeight(17)} width={getResponsiveWidth(17)} />
          <Text
            style={{
              marginLeft: getResponsiveWidth(8),
              fontSize: getResponsiveHeight(12),
              color: '#CF6679',
              fontFamily: 'Poppins-SemiBold',
            
            }}
          >
            A station with this name already exists
          </Text>
        </View>
      }
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: getResponsiveHeight(36),
          marginTop: getResponsiveHeight(56),
        }}
      >
        <TouchableOpacity
          onPress={() => {setRenamingAsset(false); setRenameStationError(false); setNewAssetName("")}}
          style={{
            ...styles.modalButton,
            height: getResponsiveHeight(47),
            width: getResponsiveWidth(171),
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ ...styles.buttonText, fontSize: getResponsiveHeight(16) }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={async () => await handleSubmit()}
          style={{
            ...styles.modalButton,
            backgroundColor: !newAssetName.length ? "#3F3F3F" : '#76b1cc',
            flexDirection: 'row',
            height: getResponsiveHeight(47),
            width: getResponsiveWidth(171),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          disabled={!newAssetName.length}
        >
          <Text style={{ ...styles.buttonText, fontSize: getResponsiveHeight(16), color: !newAssetName.length ? "#727272" : "#F1F1F1" }}>Save</Text>
        </TouchableOpacity>
      </View>
    </SlideUp>
  )
};


export default RenameAsset;
