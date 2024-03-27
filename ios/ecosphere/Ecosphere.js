import { Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { ContextProvider } from './Context';
import RenderPage from './pages/RenderPage';
import { useCallback, useState } from 'react';
import { useUniversalState } from '../Context';
import { checkOrg } from './helpers/fetchHelpers';

function Ecosphere() {
  const {deviceHeight, deviceWidth, setLogo, userEmail, setOrgCode, setOrgs, orgCode} = useUniversalState();
  const [hasRequest, setHasRequest] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode)
    setRefreshing(false);
  }

  const onRefresh = useCallback(async () => {
    handleRefresh()
  }, []);


  return (
    <ContextProvider>

      <ScrollView
        style={{
          height: deviceHeight,
          width: deviceWidth,
        }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Pressable>
          <View
            style={{
              height: deviceHeight,
              width: deviceWidth,
            }}
          >
            <RenderPage />
          </View>
        </Pressable>
      </ScrollView>
    </ContextProvider>
  );
}

export default Ecosphere;
