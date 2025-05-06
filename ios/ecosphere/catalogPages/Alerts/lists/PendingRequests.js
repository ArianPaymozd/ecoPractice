import { Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../../../Context';
import EcoTrashRed from '../../../assets/icons/EcoTrashRed.svg';
import { useGlobalState } from '../../../Context';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import SvgButton from '../../../../ecoUI/SvgButton';

const PendingRequests = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    userEmail,
  } = useUniversalState();

  const {
    setSelectedRequest,
    setWithdrawing,
    requests,



    returnPendingRequests,
  } = useAlertHelpers



  return (
    <>
      {requests.filter(i => i.userEmail === userEmail).map((request) => {
        return (
          <View
            style={{
              paddingHorizontal: getResponsiveWidth(16),
              // height: getResponsiveHeight(121),
              paddingVertical: getResponsiveHeight(16),
              borderTopWidth: 1,
              borderColor: 'rgba(204, 204, 204, 0.24)',
            }}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(15),
                // marginTop: getResponsiveHeight(16),
              }}
            >
              {request.destination === 'project' ? 'Copy' : 'Merge'} Request
            </Text>
            <Text
              numberOfLines={1}
              style={{
                color: '#EDEDED',
                fontFamily: 'Poppins-Regular',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(4),
                maxWidth: getResponsiveWidth(323),
              }}
            >
              {request.originalOrgName}
            </Text>
            {request.destination === 'project' &&
              <Text
                numberOfLines={2}
                style={{
                  fontSize: getResponsiveHeight(13),
                  fontFamily: 'Poppins-SemiBold',
                  color: '#F1F1F1',
                  marginTop: getResponsiveHeight(24),
                  maxWidth: getResponsiveWidth(323),
                }}
              >
                Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Copying</Text> {request.assetName}{' '}
                <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text> {request.projectName}
              </Text>
            }
            {request.destination !== 'project' && 
              <Text
                numberOfLines={2}
                style={{
                  fontSize: getResponsiveHeight(13),
                  fontFamily: 'Poppins-SemiBold',
                  color: '#F1F1F1',
                  marginTop: getResponsiveHeight(24),
                  maxWidth: getResponsiveWidth(323),
                }}
              >
                Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Merging</Text> {request.assetName}{' '}
                <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text> {request.newAssetName}
              </Text>
            }
            <View
              style={{
                height: getResponsiveHeight(121),
                position: 'absolute',
                top: 0,
                right: getResponsiveWidth(16),
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <SvgButton
                onPress={() => {
                  setSelectedRequest(request);
                  setShowMainNav(false);
                  setWithdrawing(true);
                }}
              >
                <EcoTrashRed width={getResponsiveWidth(19)} height={getResponsiveHeight(25)} />
              </SvgButton>
            </View>
          </View>
        );
      })}
    </>
  );
};

export default PendingRequests;
