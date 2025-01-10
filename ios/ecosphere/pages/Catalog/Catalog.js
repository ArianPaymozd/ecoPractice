import React from 'react';
import { useGlobalState } from '../../Context';
import { View } from 'react-native';
import Projects from '../../catalogPages/Projects/Projects';
import OrgSettings from '../../catalogPages/OrgSettings/OrgSettings';
import Alerts from '../../catalogPages/Alerts/Alerts';
import CreatePage from '../../catalogPages/CreatePage/CreatePage';
import Settings from '../../catalogPages/Settings/Settings';
import MainNav from '../../components/MainNav';
import RefreshContainer from '../../../universalComponents/RefreshContainer';
import useCatalogHelpers from './useCatalogHelpers';
import { useUniversalState } from '../../../Context';
import TabletMainNav from '../../components/TabletMainNav';
import TabletSettings from '../../catalogPages/TabletSettings/TabletSettings';

const Catalog = () => {
  const {
    deviceHeight, 
    deviceWidth,
    isTablet
  } = useUniversalState();

  const { 
    showMainNav, 
    showCreatePage,
  } = useGlobalState();


  const helpers = useCatalogHelpers();
  const {
    omnibarSelectionState, setOmnibarSelectionState,
    handleRefresh,
  } = helpers;


  return (
    <RefreshContainer onRefresh={handleRefresh}>
      <View style={{ height: deviceHeight, width: deviceWidth }}>
      {omnibarSelectionState === 'projects' &&
        <Projects useCatalogHelpers={helpers} setOmnibarSelectionState={setOmnibarSelectionState} />
      }
      {omnibarSelectionState === 'org' &&
        <OrgSettings />
      }
      {omnibarSelectionState === 'alerts' &&
        <Alerts />
      }
      {omnibarSelectionState === 'settings' && !isTablet &&
        <Settings />
      }
      {omnibarSelectionState === 'settings' && isTablet &&
        <TabletSettings />
      }
      {showMainNav && !isTablet &&
        <MainNav setOmnibarSelectionState={setOmnibarSelectionState} omnibarSelectionState={omnibarSelectionState} />
      }
      {showMainNav && isTablet &&
        <TabletMainNav setOmnibarSelectionState={setOmnibarSelectionState} omnibarSelectionState={omnibarSelectionState} />
      }
      {showCreatePage &&
        <CreatePage />
      }
      </View>
    </RefreshContainer>
  );
};

export default Catalog;
