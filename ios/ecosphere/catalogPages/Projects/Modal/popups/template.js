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

import Picker from '../../../../../Picker';
import ManageAccess from '../pages/ManageAccess';
import MergeAsset from '../pages/MergeAsset';
import CopyAsset from '../pages/CopyAsset';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../SlideUp';
import useModalHelpers from '../useModalHelpers';

const ______ = ({useModalHelpers}) => {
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
    <View style={{ ...styles.modalStyle, top: 0, left: 0, width: deviceWidth, height: deviceHeight }}>
      <SlideUp toggler={handleCloseModal} zIndex={99999999999}>
        <View
          style={{
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          {!deleting &&
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
              {!editing &&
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
                    projects.find((i) => i.projectID === projectID).users.find((user) => user.email === userEmail)
                      .merge && (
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
                    projects.find((i) => i.projectID === projectID).users.find((user) => user.email === userEmail)
                      .merge && (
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
                    orgs.find((org) => org.orgCode === orgCode).userList.find((i) => i.email === userEmail).role <
                      2 && (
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
                    style={{ flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center' }}
                    onPress={() => {
                      setEditing(true);
                      setNewName(getProjectName());
                    }}
                    disabled={!isConnected}
                  >
                    <View style={{ width: getResponsiveWidth(40), justifyContent: 'center' }}>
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
                      Delete
                    </Text>
                  </Pressable>
                </>
              }
              {editing && 
                <>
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
                </>
              }
            </KeyboardAvoidingView>
          }
        </View>
      </SlideUp>
      {deleting &&
        <View
          style={{
            // ...gridArea(844, 9, [299, 1, 546, 8]),
            ...gridArea(844, 9, [0, 0, 844, 9]),
            zIndex: 999999999999999,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View style={{ ...gridArea(844, 9, [299, 1, 546, 8]) }}>
            <View
              style={{
                ...styles.popup,
                paddingVertical: getResponsiveHeight(24),
                paddingHorizontal: getResponsiveWidth(16),
              }}
            >
              <Text style={{ ...styles.headerText, fontSize: getResponsiveHeight(16) }}>Delete {names[app]}</Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(14),
                  fontFamily: 'Poppins-Regular',
                  color: '#cccccc',
                  marginTop: getResponsiveHeight(16),
                }}
              >
                Are you sure you want to delete{' '}
                <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Medium', color: '#f1f1f1' }}>
                  {getProjectName()}
                </Text>
                ? This action is irreversible and will permanently delete its contents.
                {/* {projects.filter((proj) => proj.projectID === modalProjectID)[0].projectName} */}
              </Text>

              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52) }}
              >
                <TouchableOpacity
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
                </TouchableOpacity>
                <TouchableOpacity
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
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      }

      {moving &&
        <Picker
          name='Move Project'
          toggler={setMoving}
          items={folders.map((folder) => {
            return { label: folder, value: folder };
          })}
          selected={selected && selected.folder}
          set={handleMove}
        />
      }
      {managingAccess && <ManageAccess toggler={setManagingAccess} />}
      {merging && <MergeAsset toggler={setMerging} />}
      {copying && <CopyAsset toggler={setCopying} />}
    </View>
  );
};


export default ______;
