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
import EcoButton from '../../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../../ecoUI/PopupInputVer';
import * as Device from 'expo-device';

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
    isTablet,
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
    renameProjectError,
    newProjectNumberError,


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
    <PopupInputVer
      title='Rename Project Details'
      subtext=''
      inputs={2}
      inputTitle={['Project Name', 'Client Name']}
      placeholder={['Enter project name', 'Enter client name']}
      value={[newName, newClient]}
      onChangeText={[setNewName, setNewClient]}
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
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: Device.deviceType===2 ? getResponsiveTabletHeight(48) : getResponsiveHeight(52),
        }}>
        <EcoButton
          subtext='Cancel'
          borderColor='#707070'
          border={true}
          onPress={() => {setEditing(false); setNewClient(''); setNewName(''); setNewNumber('')}}
        />
        <EcoButton
          onPress={async () => await handleSubmit()}
          disabled={!newName.length && !newClient.length && !newNumber.length}
          subtext='Save'
          color= '#76B1CC'
          textColor={!newName.length && !newClient.length && !newNumber.length ? "#727272" : "#F1F1F1"}
        />
        </View>

    </PopupInputVer>
  )
};


export default Rename;
