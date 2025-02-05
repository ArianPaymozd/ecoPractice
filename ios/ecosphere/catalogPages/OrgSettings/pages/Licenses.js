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
import { LinearGradient } from 'expo-linear-gradient';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceFiltered } from '../../../../slices/globalDataSlice';

const Licenses = ({ useOrgSettingshelpers }) => {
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
    orgs,
    getResponsiveHeight,
    getResponsiveWidth,
    firstName,
    lastName,
    projects,
    org,
    userRole, 
    deviceHeight,
    deviceWidth,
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
    assignedAll, setAssignedAll,



    fuseOptions,
    fuseProject,
    buttonDimentions,
    roleMap,




    getPixelsFromRow,
    timeConverter,
    setOrgInfo,




    handleUserSearch,
    handleOrgSwitch,
    handleCheckUser,
    handleCreateOrg,
    handleAssignAllLicenses,
    handleUnassignAllLicenses,




    styles,
  } = useOrgSettingshelpers

  return (
    <View style={{ 
      position: 'absolute',
      top: 0,
      left: 0,
      width: deviceWidth,
      height: deviceHeight,
      backgroundColor: '#1e1e1e', 
      zIndex: 5 
    }}>
      <View style={{
        
      }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: getResponsiveHeight(68),
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <SvgButton
              onPress={() => {
                setShowLicensePage(false);
                setSearchFocusState(false);
                setShowMainNav(true);
              }}
              style={{ 
                marginRight: getResponsiveWidth(16) 
              }}
            >
              <EcoBack 
                width={getResponsiveWidth(10)}
                height={getResponsiveHeight(18)}
                strokeWidth={3}
              />
            </SvgButton>
            <Text style={{
              ...styles.header,
              fontSize: getResponsiveHeight(17),
            }}>
              {selectedApp}
            </Text>
          </View>
          <TouchableOpacity
            hitSlop={getResponsiveHeight(10)}
            onPress={() => {
              setCancelingSub(true);
              setShowMainNav(false);
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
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
            flexDirection: 'row',
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12.5),
              fontFamily: 'Poppins-Italic',
              color: '#cccccc',
              marginTop: getResponsiveHeight(8),
              marginLeft: getResponsiveWidth(27)
            }}
          >
            Select names below to assign licenses
          </Text>
        </View>

        <View
          style={{
            borderWidth: 0.5,
            borderColor: 'rgba(204, 204, 204, 0.35)',
            marginTop: getResponsiveHeight(28),
          }}
        />

        {/* <View
          style={{
            ...gridArea(844, 9, [166, 1, 204, 8]),
            ...styles.searchBarView,
            borderColor: searchFocusState ? '#3886C7' : '#696969',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Pressable
            onPress={() => {
              dispatch(replaceFiltered(projects));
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
        </View> */}
        <View
          style={{
            //...gridArea(844, 9, [238, 1, 290, 8]),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(16),
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <View style={{
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ ...styles.quantityText }}>Quantity: </Text>
              <Text style={{ ...styles.quantityNumberText }}>{org[`licenses_total_${selectedApp}`]}</Text>
            </View>
            <View style={{
              flexDirection: 'row',
              marginTop: getResponsiveHeight(8),
            }}>
              <Text style={{ ...styles.quantityText }}>Remaining: </Text>
              {assignedUsers && (
                <Text style={{ ...styles.quantityNumberText }}>
                  {org[`licenses_available_${selectedApp}`]}
                </Text>
              )}
            </View>
          </View>
          {!assignedAll ?
            <TouchableOpacity
              hitSlop={{ top: getResponsiveHeight(10), left: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
              onPress={() => { handleAssignAllLicenses(); setAssignedAll(true) }}
              style={{
                alignItems: 'center',
                marginTop: getResponsiveHeight(13),
              }}>
              <Text style={{
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Medium',
                color: '#93ddff',
              }}>
                {filteredUsers.length > org[`licenses_total_${selectedApp}`] ? 'Assign Remaining' : 'Assign All'}
              </Text>
            </TouchableOpacity> :
            <TouchableOpacity
              hitSlop={{ top: getResponsiveHeight(10), left: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
              onPress={() => { handleUnassignAllLicenses(); setAssignedAll(false) }}
              style={{
                alignItems: 'center',
                marginTop: getResponsiveHeight(13),
              }}>
              <Text style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Medium',
                color: '#93ddff',
              }}>
                Unassign All
              </Text>
            </TouchableOpacity>
          }
        </View>
        <ScrollView
          style={{
            position: 'absolute',
            height: getPixelsFromRow(600),
            top: getPixelsFromRow(228),
            width: getResponsiveWidth(390),
          }}
        >
          <Pressable>
            {[...filteredUsers]
              .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
              .map((user, idx) => {
                return (
                  <Pressable onPress={async () => await handleCheckUser(user)} style={{ marginBottom: getResponsiveHeight(16) }}>
                    <View
                      key={idx}
                      style={{
                        borderTopWidth: 1,
                        borderColor: 'rgba(204, 204, 204, 0.24)',
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: getResponsiveHeight(16),
                      }}
                    >
                      <View style={{
                        flexDirection: 'column',
                        paddingHorizontal: getResponsiveWidth(16),
                      }}>
                        <Text numberOfLines={1} style={{ ...styles.userNameText, maxWidth: getResponsiveWidth(279) }}>
                          {user.name}
                        </Text>
                        <Text style={{
                          fontSize: getResponsiveHeight(12),
                          fontFamily: 'Poppins-Medium',
                          color: '#cccccc',
                          marginTop: getResponsiveHeight(4),
                        }}>
                          {roleMap[user.role]}
                        </Text>
                      </View>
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
                            right: getResponsiveWidth(16),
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
                            right: getResponsiveWidth(16),
                          }}
                        />
                      }
                    </View>
                  </Pressable>
                );
              })}
          </Pressable>
          <View
            style={{
              height: getResponsiveHeight(64),
            }}
          />
        </ScrollView>
      </View>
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
