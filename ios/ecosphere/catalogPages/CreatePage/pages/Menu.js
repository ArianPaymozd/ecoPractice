import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { gridArea } from '../../../../layoutHelpers';

import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';

import EcoCloseX from '../../../assets/icons/EcoCloseX.svg';
import EcoNewProject from '../../../assets/icons/EcoNewProject.svg';
import EcoNewFolder from '../../../assets/icons/EcoNewFolder.svg';
import EcoNewAsset from '../../../assets/icons/EcoNewAsset.svg';
import EcoLocked from '../../../../assets/EcoLocked.svg';

const Menu = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isConnected,
  } = useUniversalState();

  const {
    setSelectingAsset,
    setCreatingFolder,
    setShowCreateProject,
    setShowCreateAsset,




    closePage,




    styles
  } = useCreatePageHelpers



  return (
    <View style={{ ...gridArea(844, 9, [530, 0, 844, 9]), flexDirection: 'column', alignItems: 'flex-start', zIndex: 15 }}>
      {/* <Button title="New Asset" onPress={() => {setSelectingAsset(true)}} /> */}
      <TouchableOpacity
        style={{
          marginLeft: getResponsiveWidth(108),
        }}
        onPress={() => {setSelectingAsset(true); setShowCreateAsset(true)}}
      >
        <View
          style={{
            height: getResponsiveHeight(37),
            flexDirection: 'row',
            marginBottom: getResponsiveHeight(19),
          }}
        >
          <View style={{ width: getResponsiveHeight(37), alignItems: 'center' }}>
            <View style={{...styles.closeCreatePageBtn, width: getResponsiveHeight(37), height: getResponsiveHeight(37),  }}>
              <EcoNewAsset
                height={getResponsiveHeight(16)}
              />
            </View>
          </View>
          <View style={{...styles.createPageOption, marginLeft: getResponsiveWidth(19)}}>
            <Text style={{ ...styles.caption, }}>New Asset</Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          marginLeft: getResponsiveWidth(108),
        }}
        disabled={!isConnected} 
        onPress={() => setCreatingFolder(true)}
      >
        <View
          style={{
            height: getResponsiveHeight(37),
            flexDirection: 'row',
            marginBottom: getResponsiveHeight(12),
          }}
        >
          <View style={{ width: getResponsiveHeight(37), alignItems: 'center' }}>
            <View style={{...styles.closeCreatePageBtn, width: getResponsiveHeight(37), height: getResponsiveHeight(37),  }}>
              <EcoNewFolder 
                height={getResponsiveHeight(14)}
                stroke={isConnected ? '#93DDFF' : '#A7A7A7'}
              />
            </View>
          </View>
          <View style={{ ...styles.createPageOption, marginLeft: getResponsiveWidth(19), flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[{ ...styles.caption }, !isConnected && { color: '#A7A7A7' }]}>New Folder</Text>

            {!isConnected && (
              <View style={{ marginLeft: getResponsiveHeight(8) }}>
                <EcoLocked
                  width={getResponsiveWidth(14)}
                  height={getResponsiveHeight(16)}
                  stroke={'#818181'}
                />
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity 
        style={{
          marginLeft: getResponsiveWidth(100),
        }}
        onPress={() => {setShowAddAssetState('ecosphere'); setShowCreateProject(true)}}
      >
        <View
          style={{
            height: getResponsiveHeight(52),
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: getResponsiveHeight(19),
          }}
        >
          <View>
            <View style={{ ...styles.closeCreatePageBtn, width: getResponsiveWidth(52), height: getResponsiveHeight(52), }}>
              <EcoNewProject
                height={getResponsiveHeight(18)}
              />
            </View>
          </View>
          <View style={styles.createPageOption}>
            <Text style={{ ...styles.caption }}>New Project</Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity 
        style={{
          marginLeft: getResponsiveWidth(166),
        }}
        onPress={() => closePage()}
      >
        <View style={{ height: getResponsiveHeight(58), flexDirection: 'row', justifyContent: 'center' }}>
          <View style={{  ...styles.closeCreatePageBtn, width: getResponsiveWidth(58), height: getResponsiveHeight(58), }}>
            <EcoCloseX />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Menu;
