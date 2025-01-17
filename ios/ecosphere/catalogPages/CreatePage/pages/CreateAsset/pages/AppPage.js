import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { gridArea } from '../../../../../../layoutHelpers';
import { LinearGradient } from 'expo-linear-gradient';

import { useGlobalState } from '../../../../../Context';
import { useUniversalState } from '../../../../../../Context';

import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import AppPageItem from '../../../../../components/AppPageItem';
import SvgButton from '../../../../../../ecoUI/SvgButton';
import { useDispatch } from 'react-redux';
import { replaceAppState } from '../../../../../../slices/globalValuesSlice';
import { replaceDocID } from '../../../../../../slices/globalDataSlice';

const AppPage = ({useCreatePageHelpers}) => {
  const {
    filteredAAs,
  } = useGlobalState();

  const {
    orgs,
    orgCode,
    getResponsiveHeight,
    getResponsiveWidth,
    deviceWidth,
    userRole,
  } = useUniversalState();

  const {
    setSelectedProjectID,
    stations,
    setShowAppPage,




    closePage,




    styles
  } = useCreatePageHelpers

  const dispatch = useDispatch();

  return (
    <View style={{ ...gridArea(844, 9, [64, 0, 844, 9]), ...styles.slideUp, zIndex: 20 }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: getResponsiveHeight(32),
          marginLeft: getResponsiveWidth(16),
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <SvgButton
            onPress={() => {
              setSelectedProjectID('');
              setShowAppPage(false);
            }}
          >
            <EcoBack />
          </SvgButton>
          <Text style={{ ...styles.header, marginLeft: getResponsiveWidth(20) }}>Select an app</Text>
        </View>
      </View>

      <Text
        style={{
          ...styles.subtitle,
          marginTop: getResponsiveHeight(8),
          marginLeft: getResponsiveWidth(50.5),
        }}
      >
        Select an app to add an asset to.
      </Text>
      <View
        style={{ ...gridArea(844, 9, [130, 1, 240, 8]), flexDirection: 'row', justifyContent: 'space-between' }}
      >
        <AppPageItem
          showArrow={false}
          showPlus={false}
          app='ecoscan'
          appName='ecoScan'
          assetObj={filteredAAs}
          appColor='#A9C7E1'
          locked={true}
        />
        <AppPageItem
          showArrow={false}
          showPlus={false}
          locked={userRole[`assignedUser_ecoSnap`] !== true}
          app='ecosnap'
          appName='ecoSnap'
          assetObj={stations}
          appColor='#BFACE4'
        />
      </View>
      <TouchableOpacity
        disabled={userRole[`assignedUser_ecoDocs`] !== true}
        style={{
          ...gridArea(844, 9, [250, 1, 380, 4]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: getResponsiveHeight(24),
          alignSelf: 'flex-start',
        }}
        onPress={() => {
          dispatch(replaceDocID(''));
          dispatch(replaceAppState(2));
        }}
      >
        <View
          style={{
            pointerEvents: "none",
          }}
        >
          <AppPageItem
            showArrow={false}
            showPlus={false}
            app='ecodocs'
            appName='ecoDocs'
            assetObj={filteredAAs}
            appColor='#DCC38C'
            locked={userRole[`assignedUser_ecoDocs`] !== true}
          />
        </View>
      </TouchableOpacity>

      <LinearGradient
        start={[0, 0]}
        end={[0, 1]}
        colors={['transparent', '#222222']}
        style={{ ...gridArea(844, 9, [732, 0, 844, 9]) }}
      >
        <View
          style={{
            flexDirection: 'row',
            ...gridArea(844, 9, [0, 1, 844, 8]),
            paddingTop: getResponsiveHeight(24),
            paddingBottom: getResponsiveHeight(36),
          }}
        >
          <TouchableOpacity
            style={{
              ...styles.closeButton,
              alignItems: 'center',
              justifyContent: 'center',
              width: deviceWidth - getResponsiveWidth(32),
            }}
            onPress={() => {
              closePage();
            }}
          >
            <Text style={{ ...styles.buttonText }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

export default AppPage;
