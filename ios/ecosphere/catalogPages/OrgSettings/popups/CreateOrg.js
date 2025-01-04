import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';

import EcoBack from '../../../assets/icons/EcoBack.svg';
import SlideUp from '../../../../universalComponents/SlideUp';
import { useGlobalState } from '../../../Context';
import SvgButton from '../../../../ecoUI/SvgButton';

const CreateOrg = ({useOrgSettingshelpers}) => {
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
  } = useUniversalState();

  const {
    openDropdown, setOpenDropdown,
    dropdownItems, setDropdownItems,
    selectedApp, setSelectedApp,
    cancelingSub, setCancelingSub,
    canceledSub, setCanceledSub,
    newOrgName, setNewOrgName,
    org, setOrg,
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
    <SlideUp 
      toggler={() => {
        setShowMainNav(true);
        setShowNewOrg(false);
        setNewOrgName('');
      }}
      padding={true}
      zIndex={10}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
        <SvgButton
          onPress={() => {
            setShowNewOrg(false);
            setShowMainNav(true);
            setNewOrgName('');
          }}
        >
          <EcoBack />
        </SvgButton>
        <View style={{ marginLeft: getResponsiveWidth(20) }}>
          <Text style={{ ...styles.inviteHeader }}>New Organization</Text>
        </View>
      </View>
      <View>
        <View style={{ marginTop: getResponsiveHeight(36) }}>
          <Text style={{ ...styles.popupDescriptionText, marginBottom: getResponsiveHeight(12), fontSize: getResponsiveHeight(13) }}>
            Organization Name *
          </Text>
          <TextInput
            placeholder={`Enter Organization Name`}
            value={newOrgName}
            onChangeText={setNewOrgName}
            style={{ ...styles.inputBox, ...styles.inputText }}
            placeholderTextColor={styles.placeholderInputText.color}
            placeholderStyle={styles.placeholderInputText.fontFamily}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(56),
            marginBottom: getResponsiveHeight(36),
          }}
        >
          <TouchableOpacity
            style={{ ...styles.backButton, ...buttonDimentions }}
            onPress={() => {
              setShowMainNav(true);
              setShowNewOrg(false);
            }}
          >
            <Text style={{ ...styles.buttonText }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleCreateOrg();
            }}
            style={{ ...styles.createButton, ...buttonDimentions }}
          >
            <Text style={{ ...styles.buttonText }}>Create</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SlideUp>
  );
};

export default CreateOrg;
