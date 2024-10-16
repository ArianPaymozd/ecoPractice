import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUniversalState } from '../../../../Context';

import EcoSubLicense from '../../../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../../../assets/icons/EcoAddLicense.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoBlueCheck from '../../../../assets/EcoBlueCheck.svg';
import EcoClearAll from '../../../../assets/EcoClearAll.svg';
import CancelingSub from '../popups/CancelingSub';
import CanceledSub from '../popups/CanceledSub';

const Licenses = ({useOrgSettingshelpers}) => {
  const {
    setPageState,
    setHasRequest,
    getOrgFolders,
    setShowMainNav,
    showLicensePage,
    setShowLicensePage,
    showStripe,
    setShowStripe,
  } = useGlobalState();
  const {
    setOrgs,
    orgs,
    orgCode,
    setOrgCode,
    deviceHeight,
    deviceWidth,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    setLogo,
    getResponsiveHeight,
    getResponsiveWidth,
    firstName,
    lastName,
    projects,
    org,
    userRole
  } = useUniversalState();

  const {
    openDropdown, setOpenDropdown,
    dropdownItems, setDropdownItems,
    selectedApp, setSelectedApp,
    cancelingSub, setCancelingSub,
    canceledSub, setCanceledSub,
    newOrgName, setNewOrgName,
    filteredUsers, setFilteredUsers,
    userList, setUserList,
    assignedUsers, setAssignedUsers,
    searchFocusState, setSearchFocusState,
    userSearch, setUserSearch,
    quantity, setQuantity,
    showModal, setShowModal,
    showNewOrg, setShowNewOrg,



    fuseOptions,
    fuseProject,
    buttonDimentions,




    getPixelsFromRow,
    timeConverter,
    setOrgInfo,




    handleUserSearch,
    handleOrgSwitch,
    handleCheckUser,
    handleCreateOrg,




    styles,
  } = useOrgSettingshelpers

  return (
  <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e', zIndex: 5 }}>
    <View
      style={{
        ...gridArea(844, 9, [76, 1, 118, 8]),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setShowLicensePage(false);
            setSearchFocusState(false);
            setShowMainNav(true);
          }}
          style={{ width: getResponsiveWidth(37) }}
        >
          <EcoBack />
        </TouchableOpacity>
        <Text style={{ ...styles.header }}>{selectedApp}</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          setCancelingSub(true);
          setShowMainNav(false);
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(15),
            fontFamily: 'Poppins-SemiBold',
            color: '#93ddff',
          }}
        >
          Manage
        </Text>
      </TouchableOpacity>
    </View>

    <View
      style={{
        ...gridArea(844, 9, [126, 1, 144, 8]),
        flexDirection: 'row',
      }}
    >
      <View style={{ width: getResponsiveWidth(37) }}></View>
      <Text
        style={{
          fontSize: getResponsiveHeight(13),
          fontFamily: 'Poppins-Italic',
          color: '#cccccc',
        }}
      >
        Select names below to assign licenses
      </Text>
    </View>

    <View
      style={{
        ...gridArea(844, 9, [184, 1, 224, 8]),
        ...styles.searchBarView,
        borderColor: searchFocusState ? '#3886C7' : '#696969',
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <Pressable
        onPress={() => {
          setFiltered(projects);
          setProjectSearch('');
          setSearching(false);
          setShowMainNav(true);
        }}
        style={{ ...styles.searchButtonPadding }}
      >
        <EcoSearch />
      </Pressable>
      <TextInput
        onBlur={() => setSearchFocusState(false)}
        onFocus={() => setSearchFocusState(true)}
        placeholder='Search'
        placeholderTextColor={styles.searchBarPlaceholderText.color}
        placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
        style={{ ...styles.searchBar, ...styles.searchBarInputText }}
        value={userSearch}
        onChangeText={handleUserSearch}
      />
      {userSearch.length > 0 &&
        <Pressable
          onPress={() => {
            handleUserSearch('');
          }}
          style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
        >
          <EcoClearAll />
        </Pressable>
      }
    </View>
    <View
      style={{
        ...gridArea(844, 9, [260, 1, 283, 8]),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View style={{ flexDirection: 'row' }}>
        <Text style={{ ...styles.quantityText }}>Quantity: </Text>
        <Text style={{ ...styles.quantityNumberText }}>{org[`licenses_total_${selectedApp}`]}</Text>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <Text style={{ ...styles.quantityText }}>Remaining: </Text>
        {assignedUsers && (
          <Text style={{ ...styles.quantityNumberText }}>
            {org[`licenses_available_${selectedApp}`]}
          </Text>
        )}
      </View>
    </View>
    <ScrollView
      style={{
        position: 'absolute',
        height: getPixelsFromRow(380),
        top: getPixelsFromRow(299),
        width: getResponsiveWidth(358),
        left: getResponsiveWidth(16),
      }}
    >
      <Pressable>
        {filteredUsers
        .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
        .map((user, idx) => {
          return (
            <Pressable onPress={async () => await handleCheckUser(user)} style={{ marginBottom: getResponsiveHeight(16) }}>
              <View
                key={idx}
                style={{
                  borderWidth: 1,
                  borderColor: 'rgba(204, 204, 204, 0.55)',
                  backgroundColor: '#2A2A2A',
                  borderRadius: 9,
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  // height: getPixelsFromRow(51),
                  paddingVertical: getResponsiveHeight(15),
                  paddingHorizontal: getResponsiveWidth(18),
                }}
              >
                <Text numberOfLines={1} style={{ ...styles.userNameText, maxWidth: getResponsiveWidth(279) }}>
                  {user.name}
                </Text>
                {selectedApp.length > 0 && user[`assignedUser_${selectedApp}`] &&
                  <View
                    style={{
                      borderWidth: 1.75,
                      borderColor: '#93DDFF',
                      height: getResponsiveHeight(23),
                      width: getResponsiveWidth(23),
                      borderRadius: 50,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <EcoBlueCheck width={getResponsiveWidth(14)} />
                  </View>
                }
                {selectedApp.length === 0 || !user[`assignedUser_${selectedApp}`] && 
                  <View
                    style={{
                      borderWidth: 1.75,
                      borderColor: 'rgba(204, 204, 204, 0.55)',
                      height: getResponsiveHeight(23),
                      width: getResponsiveWidth(23),
                      borderRadius: 50,
                    }}
                  />
                }
              </View>
            </Pressable>
          );
        })}
      </Pressable>
    </ScrollView>
    {cancelingSub &&
      <CancelingSub useOrgSettingshelpers={useOrgSettingshelpers} />
    }
    {canceledSub &&
      <CanceledSub useOrgSettingshelpers={useOrgSettingshelpers} />
    }
  </View>
  );
};

export default Licenses;
