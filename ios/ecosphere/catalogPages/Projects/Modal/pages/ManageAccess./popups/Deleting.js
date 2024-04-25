import { useEffect, useState } from 'react';
import { useGlobalState } from '../../../../../../Context';
import { gridArea } from '../../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../../Context';
import { Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EcoBack from '../../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../../assets/icons/EcoSearch.svg';
import EcoManageSettings from '../../../../../../assets/icons/EcoManageSettings.svg';
import EcoRemove from '../../../../../../assets/icons/EcoRemove.svg';
import EcoGiveAccess from '../../../../../../assets/icons/EcoGiveAccess.svg';
import Fuse from 'fuse.js';
import Config from '../../../../../../../Config';
import { getProjects } from '../../../../../../helpers/fetchHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../../universalComponents/SlideUp';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const Deleting = ({ useManageAccessHelpers }) => {
  const { 
    modalProjectID
  } = useGlobalState();

  const { 
    orgs, 
    orgCode, 
    getResponsiveHeight, 
    getResponsiveWidth, 
    setProjects, 
    projects 
  } = useUniversalState();


  const {
    assigned, setAssigned,
    unassigned, setUnassigned,
    filtered, setFiltered,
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
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)' }} />
      <View
        style={{
          ...gridArea(844, 9, [288, 1, 555, 8]),
          backgroundColor: '#1E1E1E',
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text numberOfLines={1} style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
          Remove {selectedMember.name}?
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(14),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Are you sure you want to revoke access for{' '}
          <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>
            {projects.find((project) => project.projectID === modalProjectID).projectName}
          </Text>{' '}
          from <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>{selectedMember.name}</Text>?
          Doing so will deny them access to viewing and accessing{' '}
          <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>
            {projects.find((project) => project.projectID === modalProjectID).projectName}
          </Text>
          .
        </Text>
        <View
          style={{
            width: getResponsiveWidth(326),
            position: 'absolute',
            bottom: getResponsiveHeight(24),
            left: getResponsiveWidth(16),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setDeleting(false);
            }}
            style={{
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              borderWidth: 1.5,
              borderColor: '#5D5D5D',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold',
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleRemove();
            }}
            style={{
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              backgroundColor: '#CF6679',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold',
              }}
            >
              Kick
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default Deleting;
