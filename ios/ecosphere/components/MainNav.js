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
import { replaceProjectID } from '../../slices/globalDataSlice';
import { useDispatch } from 'react-redux';
import { closeUnsorted, closeUnsortedDataAction } from '../slices/projectRenderSlice';

const MainNav = ({ setOmnibarSelectionState, omnibarSelectionState }) => {
  const { 
    isConnected, 
    getResponsiveWidth, 
    getResponsiveHeight,
    projectID,
  } = useUniversalState();

  const { 
    setShowCreatePage, 
    setSelectedApp, 
    setShowLicensePage, 
    setShowStripe,
  } = useGlobalState();

  const dispatch = useDispatch();

  return (
    <View style={{ ...gridArea(844, 9, [762, 0, 844, 9]), ...styles.mainNavBar }}>
      {!projectID.length &&
        <View style={{ ...gridArea(109, 9, [-30, 3, 30, 6]), flexDirection: 'row', justifyContent: 'center' }}>
          <TouchableOpacity style={{...styles.createPageBtn, height: getResponsiveHeight(52)}} onPress={() => setShowCreatePage((prev) => !prev)}>
            <EcoCreateAdd width={getResponsiveWidth(24)} height={getResponsiveHeight(21)}/>
          </TouchableOpacity>
        </View>
      }
      <View style={{ ...gridArea(844, 9, [0, 1, 844, 2]), justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => {
            setOmnibarSelectionState('projects');
            dispatch(replaceProjectID('')), setSelectedApp(''); 
            dispatch(closeUnsorted());
            dispatch(closeUnsortedDataAction());
          }}
          style={{ alignItems: 'center' }}
        >
          <EcoFolder
            width={getResponsiveWidth(20)}
            style={{ marginBottom: getResponsiveHeight(5) }}
            stroke={omnibarSelectionState !== 'projects' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'projects' ?
                { color: '#5A5A5A', fontSize: getResponsiveHeight(13) }
              : { ...styles.selected, fontSize: getResponsiveHeight(13) }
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
            dispatch(replaceProjectID('')), setSelectedApp('');
          }}
          style={{ alignItems: 'center' }}
          disabled={!isConnected}
        >
          {!isConnected && (
            <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
              <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
            </View>
          )}
          <EcoOrgGroup
            width={getResponsiveWidth(25)}
            style={{ marginBottom: getResponsiveHeight(6) }}
            fill={omnibarSelectionState !== 'org' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'org' ?
                { color: '#5A5A5A', fontSize: getResponsiveHeight(13) }
              : { ...styles.selected, fontSize: getResponsiveHeight(13) }
            }
          >
            Organization
          </Text>
        </TouchableOpacity>
      </View>
      <View 
        style={{ ...gridArea(844, 9, [0, 5, 844, 6]), 
        justifyContent: 'center',
        marginLeft: getResponsiveWidth(8)
      }}>
        <TouchableOpacity
          onPress={() => {setOmnibarSelectionState('alerts'); dispatch(replaceProjectID('')), setSelectedApp('');}}
          style={{ alignItems: 'center' }}
          disabled={!isConnected}
        >
          {!isConnected && (
            <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
              <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
            </View>
          )}
          <EcoDataGraph
            width={getResponsiveWidth(22)}
            style={{ marginBottom: getResponsiveHeight(6) }}
            fill={omnibarSelectionState !== 'alerts' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'alerts' ?
                { color: '#5A5A5A', fontSize: getResponsiveHeight(13) }
              : { ...styles.selected, fontSize: getResponsiveHeight(13) }
            }
          >
            Alerts
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [0, 7, 844, 8]), justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => {setOmnibarSelectionState('settings'); dispatch(replaceProjectID('')), setSelectedApp('');}}
          style={{ alignItems: 'center' }}
          disabled={!isConnected}
        >
          {!isConnected && (
            <View style={{ position: 'absolute', top: getResponsiveHeight(-10), left: getResponsiveWidth(20) }}>
              <EcoLocked width={getResponsiveWidth(11)} height={getResponsiveHeight(13)} stroke={'#818181'} />
            </View>
          )}
          <EcoProfile
            width={getResponsiveWidth(20)}
            style={{ marginBottom: getResponsiveHeight(5) }}
            fill={omnibarSelectionState !== 'settings' ? '#5A5A5A' : '#F1F1F1'}
          />
          <Text
            style={
              omnibarSelectionState !== 'settings' ?
                { color: '#5A5A5A', fontSize: getResponsiveHeight(13) }
              : { ...styles.selected, fontSize: getResponsiveHeight(13) }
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
    backgroundColor: '#2A2A2A',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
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

export default MainNav;
