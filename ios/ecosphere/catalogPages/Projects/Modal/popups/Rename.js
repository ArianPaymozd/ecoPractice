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
import { handleDeleteAA, handleDeleteProject, handleDeleteStation } from '../../../../helpers/projectHandlers';
import { useGlobalState } from '../../../../Context';
import { fillProjects } from '../../../../helpers/catalogHelpers';
import {
  editAA,
  editProject,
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

import Picker from '../../../../../universalComponents/Picker';
import ManageAccess from '../pages/ManageAccess./ManageAccess';
import MergeAsset from '../pages/MergeAsset/MergeAsset';
import CopyAsset from '../pages/CopyAsset/CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../universalComponents/SlideUp';
import useModalHelpers from '../useModalHelpers';

const Rename = ({useModalHelpers}) => {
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
    managingAccess, setManagingAccess,
    merging, setMerging,
    copying, setCopying,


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
    <SlideUp toggler={() => setEditing(false)} zIndex={99999999999} padding={true}>
      <Text
        style={{
          ...styles.headerText,
          fontSize: getResponsiveHeight(16),
          marginTop: getResponsiveHeight(28),
          marginBottom: getResponsiveHeight(32),
        }}
      >
        Rename {app == 'ecosphere' ? 'Project' : 'Asset'}
      </Text>
      <TextInput
        value={newName}
        style={{
          ...styles.inputBox,
          ...styles.inputText,
          fontSize: getResponsiveHeight(14),
          paddingVertical: getResponsiveHeight(15),
          paddingHorizontal: getResponsiveWidth(16),
        }}
        onChangeText={setNewName}
        placeholderTextColor={styles.placeholderInputText.color}
        placeholderStyle={styles.placeholderInputText.fontFamily}
      />
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: getResponsiveHeight(36),
          marginTop: getResponsiveHeight(56),
        }}
      >
        <TouchableOpacity
          onPress={() => setEditing(false)}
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
            backgroundColor: '#76b1cc',
            flexDirection: 'row',
            height: getResponsiveHeight(47),
            width: getResponsiveWidth(171),
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ ...styles.buttonText, fontSize: getResponsiveHeight(16) }}>Save</Text>
        </TouchableOpacity>
      </View>
    </SlideUp>
  )
};


export default Rename;
