import { useEffect, useState } from 'react';
import { useGlobalState } from '../../../../../../Context';
import { gridArea } from '../../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../../Context';
import { Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EcoBack from '../../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../../assets/icons/EcoSearch.svg';
import EcoManageSettings from '../../../../../../assets/icons/EcoManageSettings.svg';
import EcoRemove from '../../../../../../assets/icons/EcoRemove.svg';
import EcoLocked from '../../../../../../assets/icons/EcoLocked.svg';
import EcoGiveAccess from '../../../../../../assets/icons/EcoGiveAccess.svg';
import Fuse from 'fuse.js';
import Config from '../../../../../../../Config';
import { getProjects } from '../../../../../../helpers/fetchHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../../universalComponents/SlideUp';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const MemberControl = ({ useManageAccessHelpers }) => {
  const { 
    modalProjectID
  } = useGlobalState();

  const { 
    orgs, 
    orgCode, 
    getResponsiveHeight, 
    getResponsiveWidth, 
    projects,
    userRole
  } = useUniversalState();


  const {
    assigned, setAssigned,
    unassigned, setUnassigned,
    filtered, 
    searching, setSearching,
    search, setSearch,
    searchFocusState, setSearchFocusState,
    selectedMember, setSelectedMember,
    showMemberControl, setShowMemberControl,
    deleting, setDeleting,




    fuseOptions,
    fuseMembers,




    handleMemberSearch,
    handleUpdatePermissions,
    handleRemove,
    handleAdd,
  } = useManageAccessHelpers;


  return (
    <>
      <SlideUp padding={true} toggler={setShowMemberControl}>
        <View
          style={{
            marginTop: getResponsiveHeight(20),
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(204,204,204,0.6)',
            paddingBottom: getResponsiveHeight(16),
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              numberOfLines={1}
              style={{
                fontSize: getResponsiveHeight(16),
                fontFamily: 'Poppins-Medium',
                color: '#f1f1f1',
                maxWidth: getResponsiveWidth(358),
              }}
            >
              {selectedMember.name}
            </Text>
          </View>
          <View style={{ marginTop: getResponsiveHeight(8), flexDirection: 'row', alignItems: 'center' }}>
            <Text
              numberOfLines={1}
              style={{
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Medium',
                color: '#cccccc',
                maxWidth: getResponsiveWidth(358),
              }}
            >
              {selectedMember.email}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: selectedMember[`${modalProjectID}_merge`] ? 'Poppins-SemiBold' : 'Poppins-Regular',
                fontSize: getResponsiveHeight(14),
              }}
            >
              Can Merge/Copy Assets
            </Text>
            <Text
              style={{
                color: '#CCCCCC',
                fontFamily: 'Poppins-Italic',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(310),
              }}
            >
              Integrate or make copies of your assets within shared projects
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => handleUpdatePermissions(selectedMember.email, 'merge', !selectedMember[`${modalProjectID}_merge`])}
            style={{
              height: getResponsiveHeight(16),
              width: getResponsiveWidth(28),
              backgroundColor: selectedMember[`${modalProjectID}_merge`] ? '#7da632' : '#171717',
              borderWidth: selectedMember[`${modalProjectID}_merge`] ? 0 : 2,
              borderColor: '#F1F1F1',
              borderRadius: 25,
              justifyContent: 'center',
              alignItems: selectedMember[`${modalProjectID}_merge`] ? 'flex-end' : 'flex-start',
              paddingHorizontal: getResponsiveWidth(2),
            }}
          >
            <View
              style={{
                height: getResponsiveHeight(8),
                width: getResponsiveWidth(8),
                backgroundColor: selectedMember[`${modalProjectID}_merge`] ? '#F1F1F1' : '#171717',
                borderWidth: 2,
                borderColor: '#F1F1F1',
                borderRadius: 25,
              }}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: selectedMember[`${modalProjectID}_create`] ? 'Poppins-SemiBold' : 'Poppins-Regular',
                fontSize: getResponsiveHeight(14),
              }}
            >
              Can Create Data
            </Text>
            <Text
              style={{
                color: '#CCCCCC',
                fontFamily: 'Poppins-Italic',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(310),
              }}
            >
              Create brand new assets within shared projects
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => handleUpdatePermissions(selectedMember.email, 'create', !selectedMember[`${modalProjectID}_create`])}
            style={{
              height: getResponsiveHeight(16),
              width: getResponsiveWidth(28),
              backgroundColor: selectedMember[`${modalProjectID}_create`] ? '#7da632' : '#171717',
              borderWidth: selectedMember[`${modalProjectID}_create`] ? 0 : 2,
              borderColor: '#F1F1F1',
              borderRadius: 25,
              justifyContent: 'center',
              alignItems: selectedMember[`${modalProjectID}_create`] ? 'flex-end' : 'flex-start',
              paddingHorizontal: getResponsiveWidth(2),
            }}
          >
            <View
              style={{
                height: getResponsiveHeight(8),
                width: getResponsiveWidth(8),
                backgroundColor: selectedMember[`${modalProjectID}_create`] ? '#F1F1F1' : '#171717',
                borderWidth: 2,
                borderColor: '#F1F1F1',
                borderRadius: 25,
              }}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: selectedMember[`${modalProjectID}_edit`] ? 'Poppins-SemiBold' : 'Poppins-Regular',
                fontSize: getResponsiveHeight(14),
              }}
            >
              Can Edit Data
            </Text>
            <Text
              style={{
                color: '#CCCCCC',
                fontFamily: 'Poppins-Italic',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(310),
              }}
            >
              Edit and manage asset information. Note: this option must be enabled to access enabled merge and copy
              request privileges
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => handleUpdatePermissions(selectedMember.email, 'edit', !selectedMember[`${modalProjectID}_edit`])}
            style={{
              height: getResponsiveHeight(16),
              width: getResponsiveWidth(28),
              backgroundColor: selectedMember[`${modalProjectID}_edit`] ? '#7da632' : '#171717',
              borderWidth: selectedMember[`${modalProjectID}_edit`] ? 0 : 2,
              borderColor: '#F1F1F1',
              borderRadius: 25,
              justifyContent: 'center',
              alignItems: selectedMember[`${modalProjectID}_edit`] ? 'flex-end' : 'flex-start',
              paddingHorizontal: getResponsiveWidth(2),
            }}
          >
            <View
              style={{
                height: getResponsiveHeight(8),
                width: getResponsiveWidth(8),
                backgroundColor: selectedMember[`${modalProjectID}_edit`] ? '#F1F1F1' : '#171717',
                borderWidth: 2,
                borderColor: '#F1F1F1',
                borderRadius: 25,
              }}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <Text
                style={{
                  color: selectedMember.role === 2 ? '#rgba(204,204,204,0.8)' : '#f1f1f1',
                  fontFamily: selectedMember[`${modalProjectID}_delete`] ? 'Poppins-SemiBold' : 'Poppins-Regular',
                  fontSize: getResponsiveHeight(14),
                  marginRight: getResponsiveWidth(12),
                }}
              >
                Can Delete Data
              </Text>
              {selectedMember.role === 2 ? <EcoLocked /> : <View/>}
            </View>
            <Text
              style={{
                color: selectedMember.role === 2 ? '#rgba(204,204,204,0.8)' : '#f1f1f1',
                fontFamily: 'Poppins-Italic',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(310),
              }}
            >
              Available to Owners/Admins only
            </Text>
          </View>
          {selectedMember.role === 2 ?
            <View
              style={{
                height: getResponsiveHeight(16),
                width: getResponsiveWidth(28),
                backgroundColor: '#171717',
                borderWidth: 1.5,
                borderColor: '#afafaf',
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingHorizontal: getResponsiveWidth(2),
              }}
            >
              <View
                style={{
                  height: getResponsiveHeight(8),
                  width: getResponsiveWidth(8),
                  backgroundColor: '#171717',
                  borderWidth: 1.5,
                  borderColor: '#afafaf',
                  borderRadius: 25,
                }}
              />
            </View> :
            <TouchableOpacity
              onPress={() => handleUpdatePermissions(
                selectedMember.email, 
                'delete', 
                !selectedMember[`${modalProjectID}_delete`]
              )}
              style={{
                height: getResponsiveHeight(16),
                width: getResponsiveWidth(28),
                backgroundColor: selectedMember[`${modalProjectID}_delete`] ? '#7da632' : '#171717',
                borderWidth: selectedMember[`${modalProjectID}_delete`] ? 0 : 2,
                borderColor: '#F1F1F1',
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: selectedMember[`${modalProjectID}_delete`] ? 'flex-end' : 'flex-start',
                paddingHorizontal: getResponsiveWidth(2),
              }}
            >
              <View
                style={{
                  height: getResponsiveHeight(8),
                  width: getResponsiveWidth(8),
                  backgroundColor: selectedMember[`${modalProjectID}_delete`] ? '#f1f1f1' : '#171717',
                  borderWidth: 2,
                  borderColor: '#F1F1F1',
                  borderRadius: 25,
                }}
              />
            </TouchableOpacity>
          }
        </View>

        
        {/* <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <Text
                style={{
                  color: selectedMember.role === 2 ? '#rgba(204,204,204,0.8)' : '#f1f1f1',
                  fontFamily: selectedMember[`${modalProjectID}_export`] ? 'Poppins-SemiBold' : 'Poppins-Regular',
                  fontSize: getResponsiveHeight(14),
                  marginRight: getResponsiveWidth(12),
                }}
              >
                Can Export Assets
              </Text>
              {selectedMember.role === 2 ? <EcoLocked /> : <View/>}
            </View>
            <Text
              style={{
                color: selectedMember.role === 2 ? '#rgba(204,204,204,0.8)' : '#f1f1f1',
                fontFamily: 'Poppins-Italic',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(310),
              }}
            >
              Available to Owners/Admins only
            </Text>
          </View>
          {selectedMember.role === 2 ?
            <View
              style={{
                height: getResponsiveHeight(16),
                width: getResponsiveWidth(28),
                backgroundColor: '#171717',
                borderWidth: 1.5,
                borderColor: '#afafaf',
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingHorizontal: getResponsiveWidth(2),
              }}
            >
              <View
                style={{
                  height: getResponsiveHeight(8),
                  width: getResponsiveWidth(8),
                  backgroundColor: '#171717',
                  borderWidth: 1.5,
                  borderColor: '#afafaf',
                  borderRadius: 25,
                }}
              />
            </View> :
            <TouchableOpacity
              onPress={() => handleUpdatePermissions(selectedMember.email, 'export', !selectedMember[`${modalProjectID}_export`])}
              style={{
                height: getResponsiveHeight(16),
                width: getResponsiveWidth(28),
                backgroundColor: selectedMember[`${modalProjectID}_export`] ? '#7da632' : '#171717',
                borderWidth: selectedMember[`${modalProjectID}_export`] ? 0 : 2,
                borderColor: '#F1F1F1',
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: selectedMember[`${modalProjectID}_export`] ? 'flex-end' : 'flex-start',
                paddingHorizontal: getResponsiveWidth(2),
              }}
            >
              <View
                style={{
                  height: getResponsiveHeight(8),
                  width: getResponsiveWidth(8),
                  backgroundColor: selectedMember[`${modalProjectID}_export`] ? '#f1f1f1' : '#171717',
                  borderWidth: 2,
                  borderColor: '#F1F1F1',
                  borderRadius: 25,
                }}
              />
            </TouchableOpacity>
          }
        </View> */}


        <View
          style={{
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <Text
                style={{
                  color: '#rgba(204,204,204,0.8)',
                  fontFamily: 'Poppins-Regular',
                  fontSize: getResponsiveHeight(14),
                  marginRight: getResponsiveWidth(12),
                }}
              >
                Can View Assets
              </Text>
              <EcoLocked />
            </View>
            <Text
              style={{
                color: '#rgba(204,204,204,0.8)',
                fontFamily: 'Poppins-Italic',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(310),
              }}
            >
              Automatically enabled. View contents of a project.
            </Text>
          </View>
          <View
            style={{
              height: getResponsiveHeight(16),
              width: getResponsiveWidth(28),
              backgroundColor: '#678333',
              borderWidth: 2,
              borderColor: '#678333',
              borderRadius: 25,
              justifyContent: 'center',
              alignItems: 'flex-end',
              paddingHorizontal: getResponsiveWidth(2),
            }}
          >
            <View
              style={{
                height: getResponsiveHeight(8),
                width: getResponsiveWidth(8),
                backgroundColor: '#afafaf',
                borderWidth: 2,
                borderColor: '#afafaf',
                borderRadius: 25,
              }}
            />
          </View>
        </View>
        <View style={{ height: getResponsiveHeight(56) }} />
      </SlideUp>
    </>
  );
};

export default MemberControl;
