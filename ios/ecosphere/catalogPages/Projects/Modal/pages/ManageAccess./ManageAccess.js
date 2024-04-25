import { useEffect, useState } from 'react';
import { useGlobalState } from '../../../../../Context';
import { gridArea } from '../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../Context';
import { Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../../assets/icons/EcoSearch.svg';
import EcoManageSettings from '../../../../../assets/icons/EcoManageSettings.svg';
import EcoRemove from '../../../../../assets/icons/EcoRemove.svg';
import EcoGiveAccess from '../../../../../assets/icons/EcoGiveAccess.svg';
import Fuse from 'fuse.js';
import Config from '../../../../../../Config';
import { getProjects } from '../../../../../helpers/fetchHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import useManageAccessHelpers from './useManageAccessHelpers';
import UserList from './lists/UserList';
import MemberControl from './popups/MemberControl';
import Deleting from './popups/Deleting';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const ManageAccess = ({ toggler }) => {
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


  const helpers = useManageAccessHelpers(toggler);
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
  } = helpers;


  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 99999999999, backgroundColor: '#1E1E1E' }}>
      <View
        style={{
          flexDirection: 'row',
          marginTop: getResponsiveHeight(82),
          height: getResponsiveHeight(30),
          alignItems: 'center',
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <TouchableOpacity onPress={() => toggler(false)} style={{ width: getResponsiveWidth(27) }}>
          <EcoBack />
        </TouchableOpacity>
        <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(20) }}>
          Manage Access
        </Text>
      </View>
      <View
        style={{
          backgroundColor: '#0D0D0D',
          height: getResponsiveHeight(40),
          borderRadius: 4.5,
          borderWidth: 1.25,
          borderColor: searchFocusState ? '#3886C7' : '#696969',
          marginTop: getResponsiveHeight(32),
          alignItems: 'center',
          flexDirection: 'row',
          paddingLeft: getResponsiveWidth(5),
          marginHorizontal: getResponsiveWidth(16),
        }}
      >
        <View
          style={{
            width: getResponsiveWidth(36),
            alignItems: 'flex-end',
            justifyContent: 'center',
            marginRight: getResponsiveWidth(9),
          }}
        >
          {searching &&
            <TouchableOpacity
              style={{ marginRight: getResponsiveWidth(8) }}
              onPress={() => {
                setSearching(false);
                setSearchFocusState(false);
                Keyboard.dismiss();
              }}
            >
              <EcoBack height={getResponsiveHeight(19)} />
            </TouchableOpacity>
          }
          {!searching && 
            <EcoSearch height={getResponsiveHeight(19)} />
          }
        </View>
        <TextInput
          placeholder='Add people'
          style={{
            height: getResponsiveHeight(358),
            width: getResponsiveWidth(276),
            color: '#f1f1f1',
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
          }}
          onBlur={() => {
            setSearchFocusState(false);
          }}
          onFocus={() => {
            setSearchFocusState(true);
            setSearching(true);
          }}
          placeholderTextColor={'#7C7C7C'}
          onChangeText={handleMemberSearch}
          value={search}
        />
      </View>
      <UserList useManageAccessHelpers={helpers} />
      {showMemberControl && 
        <MemberControl useManageAccessHelpers={helpers} />
      }
      {deleting &&
        <Deleting useManageAccessHelpers={helpers} />
      }
    </View>
  );
};

export default ManageAccess;
