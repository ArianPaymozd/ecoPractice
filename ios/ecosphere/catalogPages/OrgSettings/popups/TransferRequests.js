import { useUniversalState } from "../../../../Context";
import { useGlobalState } from "../../../Context";
import EcoBack from "../../../assets/icons/EcoBack.svg";
import { Text, TouchableOpacity, View } from "react-native";

const TransferRequests = ({useOrgSettingshelpers}) => {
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
    transferRequests,
    org, 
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
    requestIndex, serRequestIndex,
    showTransferRequests, setShowTransferRequests,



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
    <>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: deviceWidth,
          height: deviceHeight,
          backgroundColor: 'rgba(0,0,0,0.83)',
          zIndex: 20,
        }}
      />
      <View
        style={{
          marginTop: getResponsiveHeight(231),
          marginHorizontal: getResponsiveWidth(16),
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
          borderRadius: 7,
          backgroundColor: '#1E1E1E',
          zIndex: 20,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            style={{
              width: getResponsiveWidth(27),
              justifyContent: 'flex-start',
            }}
          >
            <EcoBack />
          </TouchableOpacity>
          <Text
            style={{
              fontSize: getResponsiveHeight(16),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Bold',
            }}
          >
            Transfer Request
          </Text>
        </View>
        <View
          style={{
            padding: getResponsiveWidth(16),
            width: "100%",
            backgroundColor: '#CF6679',
            borderRadius: 5,
            marginTop: getResponsiveHeight(20),
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Medium',
            }}
          >
            {transferRequests[requestIndex].name} is requesting ownership of {org.orgName}.
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Medium',
              marginTop: getResponsiveHeight(24),
            }}
          >
            {transferRequests[requestIndex].name} is requesting ownership of {org.orgName}.
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Medium',
              marginTop: getResponsiveHeight(24),
            }}
          >
            {transferRequests[requestIndex].name} is requesting ownership of {org.orgName}.
          </Text>
        </View>
      </View>
    </>
  )
}

export default TransferRequests