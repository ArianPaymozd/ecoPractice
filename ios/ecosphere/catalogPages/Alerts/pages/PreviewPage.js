import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { LinearGradient } from 'expo-linear-gradient';
import PreviewImages from '../lists/PreviewImages';
import Denying from '../popups/Denying';
import SvgButton from '../../../../ecoUI/SvgButton';

const PreviewPage = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    selectedRequest,
    previewAsset,
    setShowPreview,
    denying, setDenying,



    handleAcceptRequest,
  } = useAlertHelpers


  return (
    <View
      style={{
        ...gridArea(844, 9, [0, 0, 844, 9]),
        backgroundColor: '#1E1E1E',
        zIndex: 15,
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
            marginTop: getResponsiveHeight(82),
            alignItems: 'center',
          }}
        >
          <SvgButton
            style={{
              width: getResponsiveWidth(30),
            }}
            onPress={() => {
              setShowPreview(false);
              setShowMainNav(true);
            }}
          >
            <EcoBack width={getResponsiveWidth(10)} height={getResponsiveHeight(17)} />
          </SvgButton>
          <Text
            style={{
              color: '#F1F1F1',
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveHeight(20),
            }}
          >
            {selectedRequest && selectedRequest.destination === 'project' ? 'Copy' : 'Merge'} Request
          </Text>
        </View>
        <Text
          numberOfLines={1}
          style={{
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-SemiBold',
            color: '#F1F1F1',
            marginTop: getResponsiveHeight(37),
            maxWidth: getResponsiveWidth(358),
          }}
        >
          {selectedRequest && selectedRequest.userName}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Regular',
            color: '#EDEDED',
            marginTop: getResponsiveHeight(4),
            maxWidth: getResponsiveWidth(358),
          }}
        >
          {selectedRequest && selectedRequest.originalOrgName}
        </Text>
        {selectedRequest && selectedRequest.destination === 'project' &&
          <Text
            numberOfLines={2}
            style={{
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
              marginTop: getResponsiveHeight(20),
              maxWidth: getResponsiveWidth(358),
            }}
          >
            Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Copying</Text> {selectedRequest.assetName}{' '}
            <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text> {selectedRequest.projectName}
          </Text>
        }
        {selectedRequest && selectedRequest.destination !== 'project' && 
          <Text
            numberOfLines={2}
            style={{
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
              marginTop: getResponsiveHeight(20),
              maxWidth: getResponsiveWidth(358),
            }}
          >
            Request: <Text style={{ fontFamily: 'Poppins-Regular' }}>Merging</Text>{' '}
            {selectedRequest && selectedRequest.assetName} <Text style={{ fontFamily: 'Poppins-Regular' }}>into</Text>{' '}
            {selectedRequest && selectedRequest.newAssetName}
          </Text>
        }
      </View>
      <View
        style={{
          height: getResponsiveHeight(1),
          backgroundColor: '#CCCCCC',
          opacity: 0.24,
          marginTop: getResponsiveHeight(10),
        }}
      />
      <ScrollView
        style={{
          paddingHorizontal: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(24),
        }}
      >
        <Pressable>
          {previewAsset && 
            <PreviewImages useAlertHelpers={useAlertHelpers} />
          }
          </Pressable>
        <View
          style={{
            height: getResponsiveHeight(108),
          }}
        />
      </ScrollView>
      <LinearGradient
        start={[0, 0]}
        end={[0, 1]}
        colors={['transparent', '#222222']}
        style={{
          height: getResponsiveHeight(108),
          paddingHorizontal: getResponsiveWidth(16),
          width: getResponsiveWidth(390),
          position: 'absolute',
          bottom: 0,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setShowMainNav(false);
            setDenying(true);
          }}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: getResponsiveHeight(48),
            width: getResponsiveWidth(171),
            backgroundColor: '#CF6679',
            marginRight: getResponsiveWidth(16),
            borderRadius: 29,
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(16),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
            }}
          >
            Deny
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAcceptRequest()}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: getResponsiveHeight(48),
            width: getResponsiveWidth(171),
            backgroundColor: '#76B1CC',
            borderRadius: 29,
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(16),
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
            }}
          >
            Approve
          </Text>
        </TouchableOpacity>
      </LinearGradient>
      {denying && <Denying useAlertHelpers={useAlertHelpers} />}
    </View>
  );
};

export default PreviewPage;
