import { useEffect, useState } from 'react';
import { useGlobalState } from '../../../../Context';
import { gridArea } from '../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../Context';
import { Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EcoBack from '../../../../assets/icons/EcoBack.svg';
import EcoSearch from '../../../../assets/icons/EcoSearch.svg';
import EcoManageSettings from '../../../../assets/icons/EcoManageSettings.svg';
import EcoRemove from '../../../../assets/icons/EcoRemove.svg';
import EcoGiveAccess from '../../../../assets/icons/EcoGiveAccess.svg';
import Fuse from 'fuse.js';
import Config from '../../../../../Config';
import { getProjects } from '../../../../helpers/fetchHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlideUp from '../../../../../SlideUp';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const ManageAccess = ({ toggler }) => {
  const [assigned, setAssigned] = useState([]);
  const [unassigned, setUnassigned] = useState([]);
  const { modalProjectID } = useGlobalState();
  const { orgs, orgCode, getResponsiveHeight, getResponsiveWidth, setProjects, projects } = useUniversalState();
  const [filtered, setFiltered] = useState([]);
  const [searching, setSearching] = useState(false);
  const [search, setSearch] = useState('');
  const [searchFocusState, setSearchFocusState] = useState(false);
  const [selectedMember, setSelectedMember] = useState({});
  const [showMemberControl, setShowMemberControl] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const fuseOptions = {
    keys: ['email', 'name'],
  };

  const fuseMembers = new Fuse(unassigned, fuseOptions);

  const handleMemberSearch = (name) => {
    const result = fuseMembers.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFiltered(newFiltered);
    setSearch(name);
  };

  const handleUpdatePermissions = async (email, key, status) => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/update-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        key: key,
        value: status,
        email: email,
        projectID: modalProjectID,
      }),
    });
    const projects = await getProjects(orgCode);
    projects[0].projObj && setProjects(projects[0].projObj);
  };

  const handleRemove = async (email) => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/remove-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: selectedMember.email,
        projectID: modalProjectID,
      }),
    });
    const projects = await getProjects(orgCode);
    projects[0].projObj && setProjects(projects[0].projObj);
    setDeleting(false);
    setSelectedMember({});
  };

  const handleAdd = async (email, name) => {
    const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/project/add-user`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        name: name,
        projectID: modalProjectID,
      }),
    });
    const projects = await getProjects(orgCode);
    projects[0].projObj && setProjects(projects[0].projObj);
  };

  useEffect(() => {
    const newUnassigned = [];
    const users = orgs.find((org) => org.orgCode === orgCode).userList;
    const projectUsers = projects.find((project) => project.projectID === modalProjectID).users;
    for (const user of users) {
      if (!projectUsers.some((i) => i.email === user.email)) {
        newUnassigned.push(user);
      }
    }
    fuseMembers.setCollection(newUnassigned);
    setFiltered(newUnassigned);
    setUnassigned(newUnassigned);
    setAssigned(projectUsers);
    if (selectedMember) {
      setSelectedMember(projectUsers.find((i) => i.email === selectedMember.email));
    }
  }, [JSON.stringify(projects.find((project) => project.projectID === modalProjectID).users)]);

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
          {searching ?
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
          : <EcoSearch height={getResponsiveHeight(19)} />}
        </View>
        <TextInput
          placeholder='Add people'
          style={{
            height: '100%',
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
      <ScrollView style={{ marginTop: getResponsiveHeight(44), height: getResponsiveHeight(575) }}>
        {searching ?
          filtered.map((user, idx) => {
            return (
              <View
                style={{
                  paddingVertical: getResponsiveHeight(16),
                  borderBottomWidth: 1,
                  borderColor: 'rgba(204, 204, 204, 0.24)',
                  paddingHorizontal: getResponsiveWidth(16),
                }}
              >
                <Text style={{ fontSize: getResponsiveHeight(14), color: '#F1F1F1', fontFamily: 'Poppins-Medium' }}>
                  {user.name}
                </Text>
                <Text
                  style={{
                    fontSize: getResponsiveHeight(12),
                    color: '#CCCCCC',
                    fontFamily: 'Poppins-Medium',
                    marginTop: getResponsiveHeight(4),
                  }}
                >
                  {user.email}
                </Text>
                <TouchableOpacity
                  onPress={() => handleAdd(user.email, user.name)}
                  style={{
                    position: 'absolute',
                    right: getResponsiveWidth(16),
                    top: getResponsiveHeight(27),
                    width: getResponsiveWidth(22),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <EcoGiveAccess height={getResponsiveHeight(22)} width={getResponsiveWidth(22)} />
                </TouchableOpacity>
              </View>
            );
          })
        : assigned.map((user, idx) => {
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
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      setShowMemberControl(true);
                      setSelectedMember(user);
                    }}
                    style={{ marginRight: getResponsiveWidth(20) }}
                  >
                    <EcoManageSettings height={getResponsiveHeight(23)} width={getResponsiveWidth(23)} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setDeleting(true), setSelectedMember(user);
                    }}
                  >
                    <EcoRemove height={getResponsiveHeight(23)} width={getResponsiveWidth(23)} />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        }
      </ScrollView>
      {showMemberControl && (
        <>
          <SlideUp padding={true} toggler={setShowMemberControl}>
            <View
              style={{
                marginTop: getResponsiveHeight(28),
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
              onPress={() => handleUpdateRole(1)}
            >
              <View>
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontFamily: selectedMember.role === 1 ? 'Poppins-SemiBold' : 'Poppins-Regular',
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
                onPress={() => handleUpdatePermissions(selectedMember.email, 'merge', !selectedMember.merge)}
                style={{
                  height: getResponsiveHeight(16),
                  width: getResponsiveWidth(28),
                  backgroundColor: selectedMember.merge ? '#7da632' : '#1E1E1E',
                  borderWidth: selectedMember.merge ? 0 : 2,
                  borderColor: '#F1F1F1',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: selectedMember.merge ? 'flex-end' : 'flex-start',
                  paddingHorizontal: getResponsiveWidth(2),
                }}
              >
                <View
                  style={{
                    height: getResponsiveHeight(8),
                    width: getResponsiveWidth(8),
                    backgroundColor: selectedMember.merge ? '#F1F1F1' : '#1E1E1E',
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
              onPress={() => handleUpdateRole(2)}
            >
              <View>
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontFamily: selectedMember.role === 2 ? 'Poppins-SemiBold' : 'Poppins-Regular',
                    fontSize: getResponsiveHeight(14),
                  }}
                >
                  Can Create Assets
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
                onPress={() => handleUpdatePermissions(selectedMember.email, 'create', !selectedMember.create)}
                style={{
                  height: getResponsiveHeight(16),
                  width: getResponsiveWidth(28),
                  backgroundColor: selectedMember.create ? '#7da632' : '#1E1E1E',
                  borderWidth: selectedMember.create ? 0 : 2,
                  borderColor: '#F1F1F1',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: selectedMember.create ? 'flex-end' : 'flex-start',
                  paddingHorizontal: getResponsiveWidth(2),
                }}
              >
                <View
                  style={{
                    height: getResponsiveHeight(8),
                    width: getResponsiveWidth(8),
                    backgroundColor: selectedMember.create ? '#F1F1F1' : '#1E1E1E',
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
              onPress={() => handleUpdateRole(2)}
            >
              <View>
                <Text
                  style={{
                    color: '#F1F1F1',
                    fontFamily: selectedMember.role === 2 ? 'Poppins-SemiBold' : 'Poppins-Regular',
                    fontSize: getResponsiveHeight(14),
                  }}
                >
                  Can Edit Assets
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
                onPress={() => handleUpdatePermissions(selectedMember.email, 'edit', !selectedMember.edit)}
                style={{
                  height: getResponsiveHeight(16),
                  width: getResponsiveWidth(28),
                  backgroundColor: selectedMember.edit ? '#7da632' : '#1E1E1E',
                  borderWidth: selectedMember.edit ? 0 : 2,
                  borderColor: '#F1F1F1',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: selectedMember.edit ? 'flex-end' : 'flex-start',
                  paddingHorizontal: getResponsiveWidth(2),
                }}
              >
                <View
                  style={{
                    height: getResponsiveHeight(8),
                    width: getResponsiveWidth(8),
                    backgroundColor: selectedMember.edit ? '#F1F1F1' : '#1E1E1E',
                    borderWidth: 2,
                    borderColor: '#F1F1F1',
                    borderRadius: 25,
                  }}
                />
              </TouchableOpacity>
            </View>
            <View style={{ height: getResponsiveHeight(56) }} />
          </SlideUp>
        </>
      )}
      {deleting ?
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
            <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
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
                width: '100%',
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
      : null}
    </View>
  );
};

export default ManageAccess;
