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
import { useGlobalState } from '../../../Context';
import { fillProjects } from '../../../helpers/catalogHelpers';
import {
  editAA,
  editStation,
  favoriteAA,
  favoriteProject,
  favoriteStation,
  moveProject,
} from '../../../helpers/fetchHelpers';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import { useUniversalState } from '../../../../Context';

import EcoManageAccess from '../../../assets/icons/EcoManageAccess.svg';
import EcoStarOpen from '../../../assets/icons/EcoStarOpen.svg';
import EcoUserProfileEdit from '../../../assets/icons/EcoUserProfileEdit.svg';
import EcoMove from '../../../assets/icons/EcoMove.svg';
import EcoTrashcan from '../../../assets/icons/EcoTrashcan.svg';
import EcoLocked from '../../../../assets/EcoLocked.svg';

import Picker from '../../../../universalComponents/Picker';
import ManageAccess from './pages/ManageAccess./ManageAccess';
import MergeAsset from './pages/MergeAsset/MergeAsset';
import CopyAsset from './pages/CopyAsset/CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../universalComponents/SlideUp';
import useModalHelpers from './useModalHelpers';
import Rename from './popups/Rename';
import Deleting from './popups/Deleting';
import RenameAsset from './popups/RenameAsset';

const Modal = ({useCatalogHelpers}) => {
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
    permissions,
    userRole,
  } = useUniversalState();

  const helpers = useModalHelpers(useCatalogHelpers)

  const {
    selected,
    selectedImages,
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
  } = helpers


  return (
    <>
      <SlideUp toggler={handleCloseModal} zIndex={15}>
        <View
          style={{
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          {!deleting&& !editing &&
            <>
              <View
                style={{
                  marginTop: getResponsiveHeight(28),
                  borderBottomWidth: 1,
                  borderBottomColor: 'rgba(204,204,204,0.6)',
                  paddingBottom: getResponsiveHeight(16),
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: getResponsiveHeight(16),
                    fontFamily: 'Poppins-Medium',
                    color: '#f1f1f1',
                    maxWidth: getResponsiveWidth(358),
                  }}
                >
                  {selected && getProjectName()}
                </Text>
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: getResponsiveHeight(13),
                    fontFamily: 'Poppins-Medium',
                    color: '#cccccc',
                    marginTop: getResponsiveHeight(8),
                    maxWidth: getResponsiveWidth(358),
                  }}
                >
                  {selected && getSubtitle()}
                </Text>
              </View>
              {app === 'ecosphere' && (
                <Pressable
                  style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                  onPress={() => handleFavoriteProject()}
                  disabled={!isConnected}
                >
                  <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                    {isConnected &&
                      <EcoStarOpen
                        fill={selected && selected.favorite === true ? '#fdcc0d' : '#1e1e1e'}
                        stroke={selected && selected.favorite === true ? '#fdcc0d' : '#c4c4c4'}
                      />
                    }
                    {!isConnected && 
                      <EcoLocked
                        width={getResponsiveWidth(17)}
                        height={getResponsiveHeight(19)}
                        stroke={'#c4c4c4'}
                      />
                    }
                  </View>
                  <Text
                    style={{
                      color: isConnected ? '#F1F1F1' : '#A7A7A7',
                      fontFamily: isConnected ? 'Poppins-SemiBold' : 'Poppins-Medium',
                      fontSize: getResponsiveHeight(15),
                    }}
                  >
                    Favorite
                  </Text>
                </Pressable>
              )}
              {app === 'ecosnap' &&
                permissions[`${projectID}_merge`]
                && selectedImages
                && selectedImages.length > 0 
                && !selected.oneOff
                &&
                (
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => setMerging(true)}
                    disabled={!isConnected}
                  >
                    <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                      {isConnected &&
                        <EcoManageAccess />
                      }
                      {!isConnected && 
                        <EcoLocked
                          width={getResponsiveWidth(17)}
                          height={getResponsiveHeight(19)}
                          stroke={'#c4c4c4'}
                        />
                      }
                    </View>
                    <Text
                      style={{
                        color: isConnected ? '#F1F1F1' : '#A7A7A7',
                        fontFamily: isConnected ? 'Poppins-SemiBold' : 'Poppins-Medium',
                        fontSize: getResponsiveHeight(15),
                      }}
                    >
                      Merge Asset
                    </Text>
                  </Pressable>
                )}
              {app === 'ecosnap' &&
                permissions[`${projectID}_merge`] 
                && selectedImages 
                && selectedImages.length > 0 
                && (
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => setCopying(true)}
                    disabled={!isConnected}
                  >
                    <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                      {isConnected &&
                        <EcoManageAccess />
                      }
                      {!isConnected && 
                        <EcoLocked
                          width={getResponsiveWidth(17)}
                          height={getResponsiveHeight(19)}
                          stroke={'#c4c4c4'}
                        />
                      }
                    </View>
                    <Text
                      style={{
                        color: isConnected ? '#F1F1F1' : '#A7A7A7',
                        fontFamily: isConnected ? 'Poppins-SemiBold' : 'Poppins-Medium',
                        fontSize: getResponsiveHeight(15),
                      }}
                    >
                      Copy Asset
                    </Text>
                  </Pressable>
                )}
              {app === 'ecosphere' &&
                userRole.role < 2 
                && (
                  <Pressable
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => setManagingAccess(true)}
                    disabled={!isConnected}
                  >
                    <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                      {isConnected &&
                        <EcoManageAccess />
                      }
                      {!isConnected && 
                        <EcoLocked
                          width={getResponsiveWidth(17)}
                          height={getResponsiveHeight(19)}
                          stroke={'#c4c4c4'}
                        />
                      }
                    </View>
                    <Text
                      style={{
                        color: isConnected ? '#F1F1F1' : '#A7A7A7',
                        fontFamily: isConnected ? 'Poppins-SemiBold' : 'Poppins-Medium',
                        fontSize: getResponsiveHeight(15),
                      }}
                    >
                      Manage Access
                    </Text>
                  </Pressable>
                )}
              <Pressable
                style={{ 
                  flexDirection: 'row', 
                  marginTop: getResponsiveHeight(28), 
                  alignItems: 'center',
                  marginBottom: permissions[`${projectID}_delete`] === false ? getResponsiveHeight(30) : 0,
                }}
                onPress={() => {
                  if (app === 'ecosphere') {
                    setEditing(true);
                  } else {
                    setRenamingAsset(true);
                  }
                }}
                disabled={!isConnected}
              >
                <View style={{ 
                  width: getResponsiveWidth(40), 
                  justifyContent: 'center', 
                }}>
                  {isConnected &&
                    <EcoUserProfileEdit />
                  }
                  {!isConnected &&  
                    <EcoLocked width={getResponsiveWidth(17)} height={getResponsiveHeight(19)} stroke={'#c4c4c4'} />
                  }
                </View>
                <Text
                  style={{
                    color: isConnected ? '#F1F1F1' : '#A7A7A7',
                    fontFamily: isConnected ? 'Poppins-SemiBold' : 'Poppins-Medium',
                    fontSize: getResponsiveHeight(15),
                  }}
                >
                  Rename
                </Text>
              </Pressable>
              {app === 'ecosphere' &&
                <Pressable
                  style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                  onPress={() => {
                    setMoving(true);
                  }}
                  disabled={!isConnected}
                >
                  <View style={{ width: getResponsiveHeight(40), justifyContent: 'center' }}>
                    {isConnected &&
                      <EcoMove />
                    }
                    {!isConnected &&  
                      <EcoLocked
                        width={getResponsiveWidth(17)}
                        height={getResponsiveHeight(19)}
                        stroke={'#c4c4c4'}
                      />
                    }
                  </View>
                  <Text
                    style={{
                      color: isConnected ? '#F1F1F1' : '#A7A7A7',
                      fontFamily: isConnected ? 'Poppins-SemiBold' : 'Poppins-Medium',
                      fontSize: getResponsiveHeight(15),
                    }}
                  >
                    Move
                  </Text>
                </Pressable>
              }
              {app === 'ecosnap' 
                && permissions[`${projectID}_delete`]
                &&
                <Pressable
                  style={{
                    flexDirection: 'row',
                    marginTop: getResponsiveHeight(28),
                    alignItems: 'center',
                    marginBottom: getResponsiveHeight(30),
                  }}
                  onPress={() => {
                    setDeleting(true);
                  }}
                >
                  <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                    <EcoTrashcan />
                  </View>
                  <Text
                    style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
                  >
                    Archive
                  </Text>
                </Pressable>
              }
              {app === 'ecodocs' 
                && permissions[`${projectID}_delete`]
                &&
                <Pressable
                  style={{
                    flexDirection: 'row',
                    marginTop: getResponsiveHeight(28),
                    alignItems: 'center',
                    marginBottom: getResponsiveHeight(30),
                  }}
                  onPress={() => {
                    setDeleting(true);
                  }}
                >
                  <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                    <EcoTrashcan />
                  </View>
                  <Text
                    style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
                  >
                    Archive
                  </Text>
                </Pressable>
              }
              {app === 'ecosphere' &&
                <Pressable
                  style={{
                    flexDirection: 'row',
                    marginTop: getResponsiveHeight(28),
                    alignItems: 'center',
                    marginBottom: getResponsiveHeight(30),
                  }}
                  onPress={() => {
                    setDeleting(true);
                  }}
                >
                  <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
                    <EcoTrashcan />
                  </View>
                  <Text
                    style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
                  >
                    Archive
                  </Text>
                </Pressable>
              }
              {
                !permissions[`${projectID}_delete`] 
                  ? <View style={{ height: getResponsiveHeight(20) }} /> 
                  : <View />
              }
            </>
          }
        </View>
      </SlideUp>
      {editing && 
        <Rename useModalHelpers={helpers} />
      }
      {renamingAsset &&
        <RenameAsset useModalHelpers={helpers} />
      }
      {deleting &&
        <Deleting useModalHelpers={helpers} />
      }

      {moving &&
        <Picker
          name='Move Project'
          toggler={setMoving}
          items={folders.map((folder) => {
            return { label: folder.folder, value: folder.folder };
          })}
          selected={selected && selected.folder}
          set={handleMove}
        />
      }
      {managingAccess && <ManageAccess toggler={setManagingAccess} />}
      {merging && <MergeAsset toggler={setMerging} />}
      {copying && <CopyAsset toggler={setCopying} />}
    </>
  );
};


export default Modal;
