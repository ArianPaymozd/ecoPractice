import {
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  View,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useGlobalState } from '../../../../../Context';
import { useUniversalState } from '../../../../../../Context';
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoBlueCheck from '../../../../../../assets/EcoBlueCheck.svg';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import { ScrollView } from 'react-native-gesture-handler';
import SvgButton from '../../../../../../ecoUI/SvgButton';

const TransferList = ({ useOrgModalHelpers }) => {
  const { 
    getOrgFolders, 
    setShowMainNav, 
    setHasRequest 
  } = useGlobalState();

  const {
    orgCode,
    setOrgCode,
    setOrgs,
    orgs,
    deviceHeight,
    deviceWidth,
    setLogo,
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth,
    org,
    transferRequests,
    roles
  } = useUniversalState();

  const {
    selectedRequester, setSelectedRequester,
    leaving, setLeaving,
    inviting, setInviting,
    transfering, setTransfering,
    showMembers, setShowMembers,
    kicking, setKicking,
    deleting, setDeleting,
    showMemberControl, setShowMemberControl,
    showRoleControl, setShowRoleControl,
    inviteRecipient, setInviteRecipient,
    orgInviteErrMsg, setOrgInviteErrMsg,
    searchFocusState, setSearchFocusState,
    filteredUsers, setFilteredUsers,
    users, setUsers,
    selectedMember, setSelectedMember,
    userSearch, setUserSearch,
    showTransferList, setShowTransferList,
    setShowForceTransfer,
    confirmingTransfer, setConfirmingTransfer,




    fuseOptions,
    fuseProject,
    popupButtonDimentions,
    emailRegex,




    getOrgAtribute,
    setMemberNames,
    updateSelectedMember,




    handleUserSearch,
    handleInvite,
    handleLeave,
    handleKick,
    handleTransfer,
    handleUpdateRole,
    handleSetRecipient,
    handleSendRequest,
    handleAcceptRequest,
    handleDenyRequest,



    
    styles,
    passedStyles,
  } = useOrgModalHelpers;

  return (
    <SlideUp
      toggler={() => {
        setShowTransferList(false);
        setTransfering(false);
      }}
      zIndex={20}
      padding={true}
    >
      <View
        style={{
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(28),
        }}
      >
        <SvgButton
          style={{
            marginRight: getResponsiveWidth(20)
          }}
          onPress={() => {
            setShowTransferList(false);
            setTransfering(false);
          }}  
        >
          <EcoBack />
        </SvgButton>
        <Text
          style={{
            fontFamily: 'Poppins-SemiBold',
            fontSize: getResponsiveHeight(16.5),
            color: '#F1F1F1'
          }}
        >
          Transfer Ownership
        </Text>
      </View>
      <View 
        style={{
          height: 1,
          backgroundColor: '#5A5A5A',
          marginTop: getResponsiveHeight(20),
        }}
      />
      { roles.filter(i => i.email !== userEmail).length > 0 ?
        <ScrollView 
          style={{
            height: getResponsiveHeight(roles.length - 1 > 11 ? 740 : (roles.length - 1) * 51),
            marginTop: getResponsiveHeight(28),
          }}
        >
          { roles.filter(i => i.email !== userEmail).map((requester, index) => {
            return (
              <TouchableOpacity
                style={{
                  marginBottom: getResponsiveHeight(28)
                }}
                onPress={() => {setSelectedRequester(requester)}}
              >
                <Text
                  style={{
                    fontFamily: selectedRequester && selectedRequester.email === requester.email ? 'Poppins-SemiBold' : 'Poppins-Regular',
                    fontSize: getResponsiveHeight(15),
                    color: selectedRequester && selectedRequester.email === requester.email ? '#F1F1F1' : "#CCCCCC"
                  }}
                >
                  {requester.name}{" "}
                  <Text style={{fontFamily: selectedRequester && selectedRequester.email === requester.email ? 'Poppins-Medium' : 'Poppins-Regular', color: "#CCCCCC"}}>{`(${requester.email})`}</Text>
                </Text>
                {
                  selectedRequester && selectedRequester.email === requester.email && 
                  <View
                    style={{
                      position: 'absolute',
                      right: 0
                    }}
                  >
                    <EcoBlueCheck />
                  </View>
                }
              </TouchableOpacity>
            )
          })}
        </ScrollView>
          :
          <View style={{
            marginTop: getResponsiveHeight(36),
            alignItems: 'center',
          }}>
            <Text style={{
              color: '#cccccc',
              fontFamily: 'Poppins-Italic',
              fontSize: getResponsiveHeight(14),
            }}>
              No members to transfer ownership to...
            </Text>
          </View>
        }
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: getResponsiveHeight(44),
        }}
      >
        <TouchableOpacity
          style={{
            borderColor: '#5D5D5D',
            borderWidth: 1,
            borderRadius: 29,
            height: getResponsiveHeight(42),
            width: getResponsiveWidth(171),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => {setShowTransferList(false); setTransfering(false); setShowForceTransfer(false)}}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(14),
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
            
            }}
          >
            Cancel
          </Text>
        </TouchableOpacity>

        {roles.filter(i => i.email !== userEmail).length < 1 ?
          <View
            style={{
              backgroundColor: '#3f3f3f',
              borderWidth: 1,
              borderRadius: 29,
              height: getResponsiveHeight(42),
              width: getResponsiveWidth(171),
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {setConfirmingTransfer(true); setShowTransferList(false); setTransfering(false)}}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(15),
                color: '#727272',
                fontFamily: 'Poppins-SemiBold',
              
              }}
            >
              Transfer
            </Text>
          </View>
        :
          <TouchableOpacity
            style={{
              backgroundColor: '#76B1CC',
              borderWidth: 1,
              borderRadius: 29,
              height: getResponsiveHeight(42),
              width: getResponsiveWidth(171),
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {setConfirmingTransfer(true); setShowTransferList(false); setTransfering(false)}}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(15),
                color: '#F1F1F1',
                fontFamily: 'Poppins-SemiBold',
              
              }}
            >
              Transfer
            </Text>
          </TouchableOpacity>
        }
      </View>
    </SlideUp>
  );
};

export default TransferList;
