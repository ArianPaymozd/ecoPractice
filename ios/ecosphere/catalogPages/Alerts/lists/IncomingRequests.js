import { Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../../../Context';
import EcoRightArrow from '../../../../assets/EcoRightArrow.svg';

const IncomingRequests = ({useAlertHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    returnIncomingRequests,




    handleSelectRequest,
  } = useAlertHelpers



  return (
    <>
      {returnIncomingRequests().map((request) => {
        return (
          <TouchableOpacity
            onPress={() => handleSelectRequest(request)}
            style={{
              paddingHorizontal: getResponsiveWidth(16),
              // height: getResponsiveHeight(144),
              paddingVertical: getResponsiveHeight(16),
              borderTopWidth: 1,
              borderColor: 'rgba(204, 204, 204, 0.24)',
            }}
          >
            <Text
              numberOfLines={1}
              style={{
                color: '#F1F1F1',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(15),
                // marginTop: getResponsiveHeight(16),
                maxWidth: getResponsiveWidth(323),
              }}
            >
              {request.user.name}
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
              {request.org.orgName}
            </Text>
            <Text
              numberOfLines={1}
              style={{
                maxWidth: getResponsiveWidth(323),
                color: '#F1F1F1',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(14),
                marginTop: getResponsiveHeight(24),
              }}
            >
              {request.assetName}
            </Text>
            <Text
              style={{
                color: '#F1F1F1',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(12),
                marginTop: getResponsiveHeight(4),
              }}
            >
              Incoming {request.destination === 'project' ? 'copy' : 'merge'} request
            </Text>
            <View
              style={{
                height: getResponsiveHeight(144),
                position: 'absolute',
                top: 0,
                right: getResponsiveWidth(16),
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <EcoRightArrow width={getResponsiveWidth(10)} height={getResponsiveHeight(17)} />
            </View>
          </TouchableOpacity>
        );
      })}
    </>
  );
};

export default IncomingRequests;
