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
    <SlideUp toggler={() => setEditing(false)} zIndex={15} padding={true}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(28),
          marginBottom: getResponsiveHeight(32),
        }}
      >
        <TouchableOpacity
          onPress={() => setEditing(false)}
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
          Rename Project
        </Text>
      </View>
      <Text
        style={{
          marginBottom: getResponsiveHeight(12),
          fontSize: getResponsiveHeight(14),
          color: '#EDEDED',
          fontFamily: 'Poppins-Regular',
        }}
      >
        Project Name
      </Text>
      <TextInput
        value={newName}
        style={[{
          ...styles.inputBox,
          ...styles.inputText,
          fontSize: getResponsiveHeight(14),
          paddingVertical: getResponsiveHeight(15),
          paddingHorizontal: getResponsiveWidth(16),
        },
        renameProjectError && {
          borderColor: "#CF6679",
          borderWidth: 2.5
        }
        ]}
        onChangeText={setNewName}
        placeholderTextColor={styles.placeholderInputText.color}
        placeholderStyle={styles.placeholderInputText.fontFamily}
        onFocus={() => {if (newName === selected.projectName) setNewName('')}}
        onBlur={() => {if (newName.length === 0) setNewName(selected.projectName)}}
      />
      {renameProjectError && 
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
            A project with this name already exists
          </Text>
        </View>
      }
      <Text
        style={{
          marginBottom: getResponsiveHeight(12),
          fontSize: getResponsiveHeight(14),
          color: '#EDEDED',
          fontFamily: 'Poppins-Regular',
          marginTop: getResponsiveHeight(44)
        }}
      >
        Client Name
      </Text>
      <TextInput
        value={newClient}
        style={{
          ...styles.inputBox,
          ...styles.inputText,
          fontSize: getResponsiveHeight(14),
          paddingVertical: getResponsiveHeight(15),
          paddingHorizontal: getResponsiveWidth(16),
        }}
        onChangeText={setNewClient}
        placeholderTextColor={styles.placeholderInputText.color}
        placeholderStyle={styles.placeholderInputText.fontFamily}
        onFocus={() => {if (newClient === selected.projectClient) setNewClient('')}}
        onBlur={() => {if (newClient.length === 0) setNewClient(selected.projectClient)}}
      />
      <Text
        style={{
          marginBottom: getResponsiveHeight(12),
          fontSize: getResponsiveHeight(14),
          color: '#EDEDED',
          fontFamily: 'Poppins-Regular',
          marginTop: getResponsiveHeight(44)
        }}
      >
        Project Number
      </Text>
      <TextInput
        value={newNumber}
        keyboardType='number-pad'
        style={[{
          ...styles.inputBox,
          ...styles.inputText,
          fontSize: getResponsiveHeight(14),
          paddingVertical: getResponsiveHeight(15),
          paddingHorizontal: getResponsiveWidth(16),
        },
        newProjectNumberError && {
          borderColor: "#CF6679",
          borderWidth: 2.5
        }
        ]}
        onChangeText={setNewNumber}
        placeholderTextColor={styles.placeholderInputText.color}
        placeholderStyle={styles.placeholderInputText.fontFamily}
        onFocus={() => {if (newNumber === selected.projectNumber) setNewNumber('')}}
        onBlur={() => {if (newNumber.length === 0) setNewNumber(selected.projectNumber)}}
      />
      {newProjectNumberError && 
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
            A project with this number already exists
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
          onPress={() => {setEditing(false); setNewClient(''); setNewName(''); setNewNumber('')}}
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
            backgroundColor: !newName.length && !newClient.length && !newNumber.length ? "#3F3F3F" : '#76b1cc',
            flexDirection: 'row',
            height: getResponsiveHeight(47),
            width: getResponsiveWidth(171),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          disabled={!newName.length && !newClient.length && !newNumber.length}
        >
          <Text style={{ ...styles.buttonText, fontSize: getResponsiveHeight(16), color: !newName.length && !newClient.length && !newNumber.length ? "#727272" : "#F1F1F1" }}>Save</Text>
        </TouchableOpacity>
      </View>
    </SlideUp>
  )
};


export default Rename;
