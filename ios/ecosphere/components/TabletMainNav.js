import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useGlobalState } from '../Context';

import { gridArea } from '../../layoutHelpers';

import EcoFolder from '../assets/icons/EcoFolder.svg';
import EcoOrgGroup from '../assets/icons/EcoOrgGroup.svg';
import EcoDataGraph from '../assets/icons/EcoDataGraph.svg';
import EcoProfile from '../assets/icons/EcoProfile.svg';
import EcoLocked from '../../assets/EcoLocked.svg';
import EcoCreateAdd from '../assets/icons/EcoCreateAdd.svg';
import { useUniversalState } from '../../Context';
import SvgButton from '../../ecoUI/SvgButton';
import { replaceProjectID } from '../../slices/globalDataSlice';
import { useDispatch } from 'react-redux';

const TabletMainNav = ({ setOmnibarSelectionState, omnibarSelectionState }) => {
  const { isConnected, getResponsiveWidth, getResponsiveHeight, getResponsiveTabletHeight, getResponsiveTabletWidth } = useUniversalState();
  const { setShowCreatePage, setSelectedApp, setShowLicensePage, setShowStripe, setShowMainNav, setLastOmnibarState } = useGlobalState();
  const dispatch = useDispatch();
  return (
    <View 
      style={{
        position: 'absolute',
        height: getResponsiveTabletHeight(90),
        width: getResponsiveTabletWidth(415),
        flexDirection: 'row',
        backgroundColor: '#434343',
        borderRadius: 100,
        bottom: getResponsiveTabletHeight(40),
        left: getResponsiveTabletWidth(177),
      }}
    >
      <SvgButton 
        style={{
          height: getResponsiveTabletHeight(62),
          width: getResponsiveTabletWidth(62),
          borderRadius: 100,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#76B1CC',
          top: getResponsiveTabletHeight(-31),
          left: getResponsiveTabletWidth(176),
        }} 
        onPress={() => setShowCreatePage((prev) => !prev)}
      >
        {/* <Text style={{ color: 'white', fontSize: getResponsiveHeight(40), height: getResponsiveHeight(54) }}>+</Text> */}
        <EcoCreateAdd width={getResponsiveWidth(24)} height={getResponsiveHeight(24)}/>
      </SvgButton>
      <View style={{ ...gridArea(844, 9, [0, 1, 844, 2]), justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => {
            setOmnibarSelectionState('projects');
            dispatch(replaceProjectID('')), setSelectedApp('');
          }}
          style={{ alignItems: 'center' }}
        >
          <EcoFolder
            width={getResponsiveTabletWidth(26)}
            height={getResponsiveTabletHeight(21)}
            style={{ marginBottom: getResponsiveHeight(8) }}
            stroke={omnibarSelectionState !== 'projects' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'projects' ?
                { color: '#5A5A5A', fontSize: getResponsiveTabletHeight(14) }
              : { color: '#F1F1F1', fontSize: getResponsiveTabletHeight(14) }
            }
          >
            Projects
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [0, 3, 844, 4]), justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => {
            setOmnibarSelectionState('org');
            setShowLicensePage(false);
            setShowStripe(false);
          }}
          style={{ alignItems: 'center' }}
          disabled={!isConnected}
        >
          {!isConnected && (
            <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
              <EcoLocked 
                width={getResponsiveWidth(11)} 
                height={getResponsiveHeight(13)} 
                stroke={'#818181'} 
              />
            </View>
          )}
          <EcoOrgGroup
            width={getResponsiveTabletWidth(31)}
            height={getResponsiveTabletHeight(22)}
            style={{ marginBottom: getResponsiveHeight(10) }}
            fill={omnibarSelectionState !== 'org' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'org' ?
              { color: '#5A5A5A', fontSize: getResponsiveTabletHeight(14) }
            : { color: '#F1F1F1', fontSize: getResponsiveTabletHeight(14) }
            }
          >
            Organization
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [0, 5, 844, 6]), justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => setOmnibarSelectionState('alerts')}
          style={{ alignItems: 'center' }}
          disabled={!isConnected}
        >
          {!isConnected && (
            <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
              <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
            </View>
          )}
          <EcoDataGraph
            width={getResponsiveTabletWidth(26)}
            height={getResponsiveTabletHeight(21)}
            style={{ marginBottom: getResponsiveHeight(10) }}
            fill={omnibarSelectionState !== 'alerts' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'alerts' ?
              { color: '#5A5A5A', fontSize: getResponsiveTabletHeight(14) }
            : { color: '#F1F1F1', fontSize: getResponsiveTabletHeight(14) }
            }
          >
            Alerts
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [0, 7, 844, 8]), justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => {setLastOmnibarState(omnibarSelectionState); setOmnibarSelectionState('settings'); setShowMainNav(false);}}
          style={{ alignItems: 'center' }}
          disabled={!isConnected}
        >
          {!isConnected && (
            <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
              <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
            </View>
          )}
          <EcoProfile
            width={getResponsiveTabletHeight(25)}
            height={getResponsiveTabletHeight(25)}
            style={{ marginBottom: getResponsiveHeight(8) }}
            fill={omnibarSelectionState !== 'settings' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'settings' ?
              { color: '#5A5A5A', fontSize: getResponsiveTabletHeight(14) }
            : { color: '#F1F1F1', fontSize: getResponsiveTabletHeight(14) }
            }
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainNavBar: {
    backgroundColor: '#282828',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    zIndex: 10,
  },
  createPageBtn: {
    aspectRatio: 1,
    backgroundColor: '#76B1CC',
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selected: {
    color: '#F1F1F1',
  },
});

export default TabletMainNav;
