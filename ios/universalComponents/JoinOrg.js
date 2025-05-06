import { View, Text, TouchableOpacity } from 'react-native';
import { useUniversalState } from '../Context';
import { gridArea } from '../layoutHelpers';
import { joinOrg } from '../ecosphere/helpers/fetchHelpers';
import { useDispatch } from 'react-redux';
import { closeJoinOrg, replacePopupMsg, triggerPopupMsgClear } from '../slices/globalValuesSlice';
import { replaceInviteOrgCode, replaceInviteOrgName, replaceInviteRole, replaceOrgJoined } from '../slices/orgDataSlice';

const JoinOrg = () => {
  const {
    showJoinOrg,
    getResponsiveHeight,
    getResponsiveWidth,
    userEmail,
    inviteOrgCode,
    inviteOrgName,
    inviteRole,
  } = useUniversalState();
  if (!showJoinOrg) return;

  const dispatch = useDispatch();

  const handleJoinOrg = async () => {
    try {
      await joinOrg(userEmail, inviteOrgCode, inviteRole);
      dispatch(replaceOrgJoined(true));
      dispatch(closeJoinOrg());
      dispatch(replacePopupMsg({ message: `Success: You have joined ${inviteOrgName}`, success: true }));
      dispatch(triggerPopupMsgClear());
      dispatch(replaceInviteOrgCode(null));
      dispatch(replaceInviteRole(parseInt(r)))
      dispatch(replaceInviteOrgName(""))
    } catch (error) {
      dispatch(replacePopupMsg({ message: `Error: Failed to join ${inviteOrgName}, please try again`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };
  return (
    <>
      <View
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          backgroundColor: 'rgba(0, 0, 0, 0.83)',
          position: 'absolute',
          zIndex: 99999999999,
        }}
      ></View>
      <View
        style={{
          ...gridArea(844, 9, [298, 1, 545, 8]),
          backgroundColor: '#171717',
          borderRadius: 7,
          paddingVertical: getResponsiveHeight(24),
          paddingHorizontal: getResponsiveWidth(16),
          zIndex: 999999999999,
        }}
      >
        <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#F1F1F1' }}>
          Organization Invite
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            marginTop: getResponsiveHeight(16),
            fontFamily: 'Poppins-Regular',
            color: '#F1F1F1',
          }}
        >
          <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{inviteOrgName}</Text> has sent you a request to join their
          organization. Please respond to their request below.
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52) }}>
          <TouchableOpacity
            onPress={() => dispatch(closeJoinOrg())}
            style={{
              borderColor: '#707070',
              borderWidth: 1.5,
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
            }}
          >
            <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Bold', fontSize: getResponsiveHeight(14) }}>
              Reject
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleJoinOrg()}
            style={{
              backgroundColor: '#76B1CC',
              borderRadius: 29,
              justifyContent: 'center',
              alignItems: 'center',
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
            }}
          >
            <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-Bold', fontSize: getResponsiveHeight(14) }}>
              Accept
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};
export default JoinOrg;
