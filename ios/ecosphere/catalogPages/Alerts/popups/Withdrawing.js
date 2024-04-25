import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';


const Withdrawing = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    setSelectedRequest,
    setWithdrawing,



    
    handleWithdrawRequest,
  } = useAlertHelpers



  return (
    <>
      <View
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          backgroundColor: 'rgba(0, 0, 0, 0.83)',
        }}
      />
      <View
        style={{
          ...gridArea(844, 9, [298, 1, 545, 8]),
          backgroundColor: '#1E1E1E',
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text
          style={{
            fontFamily: 'Poppins-SemiBold',
            fontSize: getResponsiveHeight(16),
            color: '#F1F1F1',
          }}
        >
          Withdraw Request
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(13.5),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Are you sure you want to withdraw your request? Doing so will require a new request submittal for future
          merge or copy attempts.
        </Text>
        <View
          style={{
            width: getResponsiveWidth(327),
            position: 'absolute',
            bottom: getResponsiveHeight(24),
            left: getResponsiveWidth(16),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setWithdrawing(false);
              setShowMainNav(true);
              setSelectedRequest(null);
            }}
            style={{
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              borderWidth: 1.5,
              borderColor: '#5D5D5D',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold',
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleWithdrawRequest();
            }}
            style={{
              height: getResponsiveHeight(47),
              width: getResponsiveWidth(155),
              borderRadius: 29,
              backgroundColor: '#CF6679',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Poppins-Bold',
              }}
            >
              Withdraw
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default Withdrawing;
