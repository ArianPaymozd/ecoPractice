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
    requestIndex, setRequestIndex,
    showTransferRequests, setShowTransferRequests,



    fuseOptions,
    fuseProject,
    buttonDimentions,




    getPixelsFromRow,
    timeConverter,
    setOrgInfo,
    getDaysRemaining,




    handleUserSearch,
    handleOrgSwitch,
    handleCheckUser,
    handleCreateOrg,
    handleAcceptRequest,
    handleDenyRequest,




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
            onPress={() => setShowTransferRequests(false)}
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
            Transfer Request {transferRequests.length > 1 ? `(${requestIndex + 1} of ${transferRequests.length})` : ''}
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
            <Text style={{fontFamily: "Poppins-Bold"}}>{transferRequests[requestIndex].name}</Text> is requesting ownership of <Text style={{fontFamily: "Poppins-Bold"}}>{org.orgName}</Text>.
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Medium',
              marginTop: getResponsiveHeight(24),
            }}
          >
            You currently have <Text style={{fontFamily: "Poppins-Bold"}}>{getDaysRemaining(transferRequests[requestIndex].transferRequests)}</Text> to respond. Failing to do so will result in ownership being transferred to <Text style={{fontFamily: "Poppins-Bold"}}>{transferRequests[requestIndex].name}</Text> automatically.
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-Medium',
              marginTop: getResponsiveHeight(24),
            }}
          >
            Please select your response below
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
              borderWidth: 1.5,
              borderColor: '#5D5D5D',
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => handleAcceptRequest()}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                color: '#F1F1F1',
                fontFamily: 'Poppins-Bold',
              }}
            >
              Accept Request
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
              backgroundColor: "#CF6679",
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => handleDenyRequest()}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                color: '#F1F1F1',
                fontFamily: 'Poppins-Bold',
              }}
            >
              Deny Request
            </Text>
          </TouchableOpacity>
        </View>
        {transferRequests.length > 1 && 
          <View
            style={{
              flexDirection: 'row',
              marginTop: getResponsiveHeight(44),
              width: "100%",
              justifyContent: 'center',
            }}
          >
            <TouchableOpacity
              style={{
                width: getResponsiveWidth(21),
                justifyContent: 'center',
                marginRight : getResponsiveWidth(29),
              }}
              disabled={requestIndex === 0}
              onPress={() => setRequestIndex(requestIndex - 1)}
            >
              <EcoBack />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: getResponsiveWidth(21),
                justifyContent: 'center',
                transform: [{rotate: '180deg'}],
              }}
              disabled={requestIndex === transferRequests.length - 1}
              onPress={() => setRequestIndex(requestIndex + 1)}
            >
              <EcoBack />
            </TouchableOpacity>

          </View>
        }
      </View>
    </>
  )
}

export default TransferRequests