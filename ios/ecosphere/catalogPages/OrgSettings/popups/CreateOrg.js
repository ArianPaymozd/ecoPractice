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
import EcoButton from '../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../ecoUI/PopupInputVer';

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
    isTablet,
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
    <PopupInputVer
      title='New Organization'
      inputTitle='New Organization Name *'
      placeholder={'Enter organization name'}
      value={newOrgName}
      onChangeText={setNewOrgName}
    >
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}>
        <EcoButton
          subtext='Cancel'
          borderColor='#707070'
          border={true}
          onPress={() => {
            setShowMainNav(true);
            setShowNewOrg(false);
          }}
        />
        <EcoButton
          subtext='Create'
          color= {newOrgName.length ? '#76B1CC' : '#3F3F3F'}
          textColor={newOrgName.length ? '#f1f1f1' : '#727272'}
          disabled={!newOrgName.length}
          onPress={() => {
            handleCreateOrg();
          }}
        />
      </View>
    </PopupInputVer>

  );
};

export default CreateOrg;
