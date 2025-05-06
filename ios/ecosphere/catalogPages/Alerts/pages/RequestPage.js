import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import IncomingRequests from '../lists/IncomingRequests';
import PendingRequests from '../lists/PendingRequests';
import Withdrawing from '../popups/Withdrawing';
import Clearing from '../popups/Clearing';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import SvgButton from '../../../../ecoUI/SvgButton';



const RequestPage = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    clearing, setClearing,
    withdrawing,
    requestState, setRequestState,
    showRequests, setShowRequests,
    requests,
  } = useAlertHelpers



  return (
    <>
      <View
        style={{
          ...gridArea(844, 9, [0, 0, 844, 9]),
          zIndex: 15,
          backgroundColor: '#171717',
        }}
      >
        <View
          style={{
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: getResponsiveHeight(48),
            }}
          >
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <SvgButton 
              onPress={() => {
                setShowRequests(false);
              }}
            >
              <EcoBack 
                height={getResponsiveHeight(16)}
                width={getResponsiveWidth(10)}
              />
            </SvgButton>
            <Text
              style={{
                fontSize: getResponsiveHeight(17),
                fontFamily: 'Poppins-SemiBold',
                color: '#F1F1F1',
                marginLeft: getResponsiveWidth(12),
              }}
            >
              Requests
            </Text>
            </View>

            <TouchableOpacity
              hitSlop={getResponsiveHeight(10)}
              onPress={() => {
                setClearing(true);
                setShowMainNav(false);
              }}
            >
              <Text style={{ fontSize: getResponsiveHeight(15), color: '#CF6679', fontFamily: 'Poppins-SemiBold' }}>
                Clear All
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
              marginTop: getResponsiveHeight(32),
            }}
          >
            <TouchableOpacity
              hitSlop={getResponsiveHeight(10)}
              style={{
                borderBottomWidth: requestState === 'pending' ? 2 : 0,
                borderColor: '#EDEDED',
                paddingBottom: getResponsiveHeight(4),
              }}
              onPress={() => setRequestState('pending')}
            >
              <Text
                style={{
                  fontSize: getResponsiveHeight(15),
                  color: requestState === 'pending' ? '#F1F1F1' : '#cccccc',
                  fontFamily: requestState === 'pending' ? 'Poppins-Bold' : 'Poppins-Regular',
                }}
              >
                Pending Requests
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              hitSlop={getResponsiveHeight(10)}
              style={{
                borderBottomWidth: requestState === 'incoming' ? 2 : 0,
                borderColor: '#EDEDED',
                paddingBottom: getResponsiveHeight(4),
              }}
              onPress={() => setRequestState('incoming')}
            >
              <Text
                style={{
                  fontSize: getResponsiveHeight(15),
                  color: requestState === 'incoming' ? '#F1F1F1' : '#cccccc',
                  fontFamily: requestState === 'incoming' ? 'Poppins-Bold' : 'Poppins-Regular',
                }}
              >
                Incoming Requests
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView
          style={{
            marginTop: getResponsiveHeight(16),
            height: getResponsiveHeight(518),
          }}
        >
          <Pressable>
            {requestState === 'incoming' && 
              <IncomingRequests useAlertHelpers={useAlertHelpers} /> 
            }
            {requestState === 'pending' && 
              <PendingRequests useAlertHelpers={useAlertHelpers} />
            }
          </Pressable>
        </ScrollView>
        <View
          style={{
            height: getResponsiveHeight(108),
          }}
        />
        {withdrawing && <Withdrawing useAlertHelpers={useAlertHelpers} />}
        {clearing && <Clearing useAlertHelpers={useAlertHelpers} />}
      </View>
    </>
  );
};

export default RequestPage;
