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

import Picker from '../../../../../universalComponents/Picker';
import ManageAccess from '../pages/ManageAccess./ManageAccess';
import MergeAsset from '../pages/MergeAsset/MergeAsset';
import CopyAsset from '../pages/CopyAsset/CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../universalComponents/SlideUp';
import useModalHelpers from '../useModalHelpers';
import EcoButton from '../../../../../ecoUI/EcoButton';

const Deleting = ({useModalHelpers}) => {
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
    <View
      style={{
        // ...gridArea(844, 9, [299, 1, 546, 8]),
        ...gridArea(844, 9, [0, 0, 844, 9]),
        zIndex: 15,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{ ...gridArea(844, 9, [229, 1, 594, 8]) }}>
        <View
          style={{
            ...styles.popup,
            paddingVertical: getResponsiveHeight(24),
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <Text style={{ ...styles.headerText, fontSize: getResponsiveHeight(16) }}>Archive {names[app]}</Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-Regular',
              color: '#cccccc',
              marginTop: getResponsiveHeight(16),
            }}
          >
            Are you sure you want to archive{' '}
            <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Medium', color: '#f1f1f1' }}>
              {getProjectName()}
            </Text>
            ? This action will move your project, assets, and related requests into EcoSphere’s archive. You can access the archive on the main Projects page by selecting the trash icon on the top right.
            {/* {projects.filter((proj) => proj.projectID === modalProjectID)[0].projectName} */}
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-Regular',
              color: '#cccccc',
              marginTop: getResponsiveHeight(16),
            }}
          >
            {app === 'ecosphere' ? 'Projects' : (app === 'ecosnap' ? 'Stations' : 'Templates')}
            {' '}will be permanently deleted after 30 days of being archived.
          </Text>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52) }}
          >
            <TouchableOpacity onPress={() => setDeleting(false)}>
              <EcoButton 
                subtext={'Cancel'}
                borderColor='#707070'
                border={true}
              />
            </TouchableOpacity>
            {/* <TouchableOpacity
              onPress={() => setDeleting(false)}
              style={{
                ...styles.modalButton,
                height: getResponsiveHeight(45),
                width: getResponsiveWidth(155),
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontFamily: 'Poppins-Bold', fontSize: getResponsiveHeight(14), color: '#f1f1f1' }}>
                Cancel
              </Text>
            </TouchableOpacity> */}
            {/* <TouchableOpacity
              onPress={async () => {
                await handleDelete();
              }}
              style={{
                ...styles.modalButton,
                backgroundColor: '#cf6679',
                flexDirection: 'row',
                height: getResponsiveHeight(45),
                width: getResponsiveWidth(155),
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontFamily: 'Poppins-Bold', fontSize: getResponsiveHeight(14), color: '#f1f1f1' }}>
                Archive
              </Text>
            </TouchableOpacity> */}
            <TouchableOpacity onPress={async () => {
                await handleDelete();
              }}>
              <EcoButton 
                subtext={'Archive'}
                color={'#cf6679'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};


export default Deleting;
