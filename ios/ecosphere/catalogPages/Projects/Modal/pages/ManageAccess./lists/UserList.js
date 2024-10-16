import { useEffect, useState } from 'react';
import { useGlobalState } from '../../../../../../Context';
import { gridArea } from '../../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../../Context';
import { Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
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

const UserList = ({ useManageAccessHelpers }) => {
  const { 
    modalProjectID
  } = useGlobalState();

  const { 
    orgs, 
    orgCode, 
    getResponsiveHeight, 
    getResponsiveWidth, 
    setProjects, 
    projects,
    userEmail,
    permissions
  } = useUniversalState();


  const {
    assigned, setAssigned,
    selectedMember, setSelectedMember,
    showMemberControl, setShowMemberControl,
    deleting, setDeleting,


  } = useManageAccessHelpers;


  return (
    <ScrollView style={{ marginTop: getResponsiveHeight(44), height: getResponsiveHeight(575) }}>
      {assigned
        .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
        .map((user, idx) => {
          return (
            <View
              style={{
                paddingVertical: getResponsiveHeight(16),
                borderBottomWidth: 1,
                borderColor: 'rgba(204, 204, 204, 0.24)',
                paddingHorizontal: getResponsiveWidth(16),
              }}
            >
              <Text
                numberOfLines={1}
                style={{
                  fontSize: getResponsiveHeight(14),
                  color: '#F1F1F1',
                  fontFamily: 'Poppins-Medium',
                  maxWidth: getResponsiveWidth(276),
                }}
              >
                {user.name}
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: '#CCCCCC',
                  fontFamily: 'Poppins-Medium',
                  marginTop: getResponsiveHeight(4),
                  maxWidth: getResponsiveWidth(276),
                }}
              >
                {user.email}
              </Text>
              <View
                style={{
                  position: 'absolute',
                  right: getResponsiveWidth(17),
                  top: getResponsiveHeight(27),
                  width: getResponsiveWidth(64),
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  flexDirection: 'row',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    setShowMemberControl(true);
                    setSelectedMember(user);
                  }}
                  style={{ marginRight: getResponsiveWidth(0) }}
                >
                  <EcoManageSettings height={getResponsiveHeight(23)} width={getResponsiveWidth(23)} />
                </TouchableOpacity>
              </View>
            </View>
          );
        })
      }
    </ScrollView>
  );
};

export default UserList;
