import {
  Text,
  View,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import User from './components/User';
import { gridArea } from '../../../layoutHelpers';
import { useUniversalState } from '../../../Context';

import EcoUserProfileEdit from '../../assets/icons/EcoUserProfileEdit.svg';
import EcoUPArrow from '../../assets/icons/EcoUPArrow.svg';
import EcoSupport from '../../assets/icons/EcoSupport.svg';
import EcoUPSwitchOrganization from '../../assets/icons/EcoUPSwitchOrganization.svg';
import EcoUPChangePass from '../../assets/icons/EcoUPChangePass.svg';
import EcoTrashRed from '../../assets/icons/EcoTrashRed.svg';
import EcoUPDisable from '../../assets/icons/EcoUPDisable.svg';
import EcoUPDocs from '../../assets/icons/EcoUPDocs.svg';
import EcoUPOrgLogo from '../../assets/icons/EcoUPOrgLogo.svg';

import Picker from '../../../universalComponents/Picker';
import useSettingsHelpers from './useSettingsHelpers';
import ProfilePage from './pages/ProfilePage';
import LogoPage from './pages/LogoPage';
import SupportPage from './pages/SupportPage';
import PasswordPage from './pages/PasswordPage';
import Disable from './popups/Disable';
import Delete from './popups/Delete';
import SphereGuide from './guides/SphereGuide';
import SnapGuide from './guides/SnapGuide';
import TOSPage from './pages/TOSPage';
import PrivacyPage from './pages/PrivacyPage';
import Logout from './popups/Logout';
import SvgButton from '../../../ecoUI/SvgButton';

const Settings = () => {

  const {
    orgCode,
    deviceHeight,
    deviceWidth,
    orgs,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const helpers = useSettingsHelpers();

  const {
    selectedSetting, setSelectedSetting,
    showOrgPicker, setShowOrgPicker,
    issueSelectedApp, setIssueSelectedApp,
    issueCategory, setIssueCategory,
    showAppDropdown, setShowAppDropdown,
    showCategoryDropdown, setShowCategoryDropdown,



    issueCategories,



    handleOrgSwitch,



    styles,
  } = helpers;


  return (
    <>
      <View style={{ ...gridArea(844, 9, [0, 1, 740, 8]) }}>
        <ScrollView style={{ backgroundColor: '#1e1e1e', zIndex: 5 }}>
          <Pressable>
            <View style={{ marginTop: getResponsiveHeight(76) }}>
              <Text style={{ ...styles.header }}>Profile</Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(36) }}>
              <User />
              <SvgButton
                onPress={() => setSelectedSetting('profile')}
                style={{ ...styles.blueIcon, position: 'absolute', right: getResponsiveWidth(20), bottom: getResponsiveHeight(20) }}
              >
                <EcoUserProfileEdit />
              </SvgButton>
            </View>
            <View style={{ marginTop: getResponsiveHeight(48) }}>
              <Text style={{ ...styles.sectionHeader }}>ACCOUNT</Text>
              <TouchableOpacity onPress={() => setShowOrgPicker(true)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.topBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPSwitchOrganization />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>Switch Organization</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedSetting('logo')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.bottomBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPOrgLogo />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>Organization Logo</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: getResponsiveHeight(48) }}>
              <Text style={{ ...styles.sectionHeader }}>ACCOUNT MANAGEMENT</Text>
              <TouchableOpacity onPress={() => setSelectedSetting('password')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.topBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPChangePass />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>Change Password</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedSetting('disable')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.middleBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDisable />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>Disable Account</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedSetting('delete')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.bottomBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoTrashRed 
                        width={getResponsiveWidth(20)}
                        height={getResponsiveHeight(20)}
                      />
                    </View>
                    <Text style={{ ...styles.redText, marginLeft: getResponsiveWidth(16) }}>Delete Account</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: getResponsiveHeight(48) }}>
              <Text style={{ ...styles.sectionHeader }}>SUPPORT</Text>
              <TouchableOpacity onPress={() => setSelectedSetting('support')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 8,
                    backgroundColor: 'rgba(0,0,0,0.3)',
                    paddingVertical: getResponsiveHeight(20),
                    paddingHorizontal: getResponsiveWidth(24),
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoSupport />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>Support/Help Desk</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: getResponsiveHeight(48) }}>
              <Text style={{ ...styles.sectionHeader }}>GUIDES</Text>
              <TouchableOpacity onPress={() => setSelectedSetting('sphereGuide')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.topBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDocs />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>ecoSphere Guide</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedSetting('snapGuide')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.bottomBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDocs />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>ecoSnap Guide</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: getResponsiveHeight(48) }}>
              <Text style={{ ...styles.sectionHeader }}>LEGAL</Text>
              <TouchableOpacity onPress={() => setSelectedSetting('tos')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.topBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDocs />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveWidth(16) }}>Terms of Service</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedSetting('privacy')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...styles.bottomBox,
                    top: getResponsiveHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveHeight(20), width: getResponsiveWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDocs />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveHeight(16) }}>Privacy Policy</Text>
                  </View>
                  <View style={{ justifyContent: 'flex-end' }}>
                    <EcoUPArrow />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: getResponsiveHeight(36), flexDirection: 'row', justifyContent: 'center' }}>
              <TouchableOpacity hitSlop={getResponsiveHeight(10)} onPress={() => setSelectedSetting('logout')}>
                {/* <TouchableOpacity onPress={() => handleLogout()}> */}
                <Text style={{ ...styles.redText }}>Logout</Text>
              </TouchableOpacity>
            </View>
            <View style={{ height: getResponsiveHeight(50) }}></View>
          </Pressable>
        </ScrollView>
      </View>
      {selectedSetting.length > 0 &&
        <>
          <View
            style={{
              height: deviceHeight,
              width: deviceWidth,
              backgroundColor: 'black',
              paddingTop: getResponsiveHeight(50),
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: 0.5,
              zIndex: 15
            }}
          />
          
          {selectedSetting === 'profile' &&
            <ProfilePage useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'logo' &&
            <LogoPage useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'support' &&
            <SupportPage useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'password' &&
            <PasswordPage useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'disable' &&
            <Disable useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'delete' &&
            <Delete useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'sphereGuide' &&
            <SphereGuide useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'snapGuide' &&
            <SnapGuide useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'tos' &&
            <TOSPage useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'privacy' &&
            <PrivacyPage useSettingsHelpers={helpers} />
          }
          {selectedSetting === 'logout' &&
            <Logout useSettingsHelpers={helpers} />
          }
        </>
      }

      {showOrgPicker &&
        <Picker
          name='Switch Organization'
          toggler={setShowOrgPicker}
          set={handleOrgSwitch}
          selected={orgCode}
          items={orgs.map((org, idx) => {
            return { label: org.orgName, value: org.orgCode };
          })}
        />
      }
      {showAppDropdown &&
        <Picker
          name='Select App'
          toggler={setShowAppDropdown}
          set={setIssueSelectedApp}
          selected={issueSelectedApp}
          items={[
            { label: 'EcoSphere', value: 'ecoSphere' },
            { label: 'EcoSnap', value: 'ecoSnap' },
          ]}
        />
      }
      {showCategoryDropdown &&
        <Picker
          name={`Category - ${issueSelectedApp}`}
          toggler={setShowCategoryDropdown}
          set={setIssueCategory}
          selected={issueCategory}
          items={issueCategories()}
        />
      }
    </>
  );
};

export default Settings;
