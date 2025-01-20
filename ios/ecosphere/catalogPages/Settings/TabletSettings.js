import {
  Text,
  View,
  TouchableOpacity,
  Pressable,
  Image,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import User from '../TabletSettings/components/User';
import { gridArea } from '../../../layoutHelpers';
import { useUniversalState } from '../../../Context';

import EcoUserProfileEdit from '../../assets/icons/EcoUserProfileEdit.svg';
import EcoUPArrow from '../../assets/icons/EcoUPArrow.svg';
import EcoSupport from '../../assets/icons/EcoSupport.svg';
import EcoUPSwitchOrganization from '../../assets/icons/EcoUPSwitchOrganization.svg';
import EcoUPChangePass from '../../assets/icons/EcoUPChangePass.svg';
import EcoUPDelete from '../../assets/icons/EcoUPDelete.svg';
import EcoUPDisable from '../../assets/icons/EcoUPDisable.svg';
import EcoUPDocs from '../../assets/icons/EcoUPDocs.svg';
import EcoUPOrgLogo from '../../assets/icons/EcoUPOrgLogo.svg';
import EcoBack from '../../assets/icons/EcoBack.svg';

import Picker from '../../../universalComponents/Picker';
import useSettingsHelpers from '../TabletSettings/useSettingsHelpers';
import ProfilePage from '../TabletSettings/pages/ProfilePage';
import LogoPage from '../TabletSettings/pages/LogoPage';
import SupportPage from '../TabletSettings/pages/SupportPage';
import PasswordPage from '../TabletSettings/pages/PasswordPage';
import Disable from '../TabletSettings/popups/Disable';
import Delete from '../TabletSettings/popups/Delete';
import SphereGuide from '../TabletSettings/guides/SphereGuide';
import SnapGuide from '../TabletSettings/guides/SnapGuide';
import TOSPage from '../TabletSettings/pages/TOSPage';
import PrivacyPage from '../TabletSettings/pages/PrivacyPage';
import Logout from '../TabletSettings/popups/Logout';
import SvgButton from '../../../ecoUI/SvgButton';
import { useGlobalState } from '../../Context';
import TabletProfilePage from './pages/TabletProfilePage';

const TabletSettings = () => {

  const {
    orgCode,
    deviceHeight,
    deviceWidth,
    orgs,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    profilePicture,
    firstName,
    lastName,
    org
  } = useUniversalState();

  const {
    lastOmnibarState,
    setShowMainNav,
    setOmnibarSelectionState, 
  } = useGlobalState();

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
      <View 
        style={{ 
          position: 'absolute',
          left: 0,
          top: 0,
          width: deviceWidth,
          height: deviceHeight,
          flexDirection: 'row',
        }}
      >
        <View 
          style={{ 
            position: 'absolute',
            left: 0,
            backgroundColor: 'rgba(0,0,0,0.3)', 
            zIndex: 5,
            height: deviceHeight,
            width: getResponsiveTabletWidth(279),
            paddingHorizontal: getResponsiveTabletWidth(24),
          }}
        >
          <View>
            <View 
              style={{ 
                marginTop: getResponsiveTabletHeight(40),
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <SvgButton
                style={{
                  marginRight: getResponsiveTabletWidth(20),
                }}
                onPress={() => {
                  setShowMainNav(true);
                  setOmnibarSelectionState(lastOmnibarState);
                }}
              >
                <EcoBack 
                  height={getResponsiveTabletHeight(17)}
                  width={getResponsiveTabletWidth(9)}
                />
              </SvgButton>
              <Text 
                style={{ 
                  fontSize: getResponsiveTabletHeight(20),
                  color: '#F1F1F1',
                  fontFamily: 'Poppins-SemiBold',
                }}
              >
                Profile
              </Text>
            </View>
            <View 
              style={{ 
                marginTop: getResponsiveTabletHeight(20),
                width: getResponsiveTabletWidth(231),
                height: 1,
                backgroundColor: '#5A5A5A',
              }}
            />
            <TouchableOpacity 
              style={{ marginTop: getResponsiveTabletHeight(36) }}
              onPress={() => setSelectedSetting('profile')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPSwitchOrganization
                      height={getResponsiveTabletHeight(21)}
                      width={getResponsiveTabletWidth(27)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Profile</Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={{ marginTop: getResponsiveTabletHeight(36) }}
              onPress={() => setShowOrgPicker(true)}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPSwitchOrganization
                      height={getResponsiveTabletHeight(21)}
                      width={getResponsiveTabletWidth(27)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Switch Organization</Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={{ marginTop: getResponsiveTabletHeight(36) }}
              onPress={() => setSelectedSetting('logo')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPOrgLogo
                      height={getResponsiveTabletHeight(20)}
                      width={getResponsiveTabletHeight(20)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Organization Logo</Text>
                </View>
              </View>
            </TouchableOpacity>
            <View 
              style={{ 
                marginVertical: getResponsiveTabletHeight(28),
                width: getResponsiveTabletWidth(231),
                height: 1,
                backgroundColor: '#5A5A5A',
              }}
            />
            <TouchableOpacity 
              onPress={() => setSelectedSetting('password')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPChangePass
                      height={getResponsiveTabletHeight(23)}
                      width={getResponsiveTabletWidth(20)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Change Password</Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={{ marginTop: getResponsiveTabletHeight(36) }}
              onPress={() => setSelectedSetting('disable')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPDisable
                      height={getResponsiveTabletHeight(20)}
                      width={getResponsiveTabletHeight(20)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Disable Account</Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={{ marginTop: getResponsiveTabletHeight(36) }}
              onPress={() => setSelectedSetting('delete')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPDelete 
                      stroke="#CF6679"
                      height={getResponsiveTabletHeight(20)}
                      width={getResponsiveTabletWidth(24)}
                    />
                  </View>
                  <Text style={{color: "#CF6679",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Delete Account</Text>
                </View>
              </View>
            </TouchableOpacity>
            <View 
              style={{ 
                marginVertical: getResponsiveTabletHeight(28),
                width: getResponsiveTabletWidth(231),
                height: 1,
                backgroundColor: '#5A5A5A',
              }}
            />
            {/* <TouchableOpacity onPress={() => setSelectedSetting('support')}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoSupport />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Support/Help Desk</Text>
                </View>
              </View>
            </TouchableOpacity> */}
{/* 
            <View style={{ marginTop: getResponsiveTabletHeight(48) }}>
              <Text style={{ ...styles.sectionHeader }}>GUIDES</Text>
              <TouchableOpacity onPress={() => setSelectedSetting('sphereGuide')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    top: getResponsiveTabletHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDocs />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveTabletWidth(16) }}>ecoSphere Guide</Text>
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedSetting('snapGuide')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    top: getResponsiveTabletHeight(8),
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                      <EcoUPDocs />
                    </View>
                    <Text style={{ ...styles.sectionText, marginLeft: getResponsiveTabletWidth(16) }}>ecoSnap Guide</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View> */}
            <TouchableOpacity
              onPress={() => setSelectedSetting('tos')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPDocs 
                      height={getResponsiveTabletHeight(20)}
                      width={getResponsiveTabletWidth(17)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Terms of Service</Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{ marginTop: getResponsiveTabletHeight(36) }}
              onPress={() => setSelectedSetting('privacy')}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ height: getResponsiveTabletHeight(20), width: getResponsiveTabletWidth(28), justifyContent: 'center', flexDirection: 'row' }}>
                    <EcoUPDocs 
                      height={getResponsiveTabletHeight(20)}
                      width={getResponsiveTabletWidth(17)}
                    />
                  </View>
                  <Text style={{color: "#CCCCCC",fontFamily: "Poppins-Regular", fontSize: getResponsiveTabletHeight(16), marginLeft: getResponsiveTabletWidth(16) }}>Privacy Policy</Text>
                </View>
              </View>
            </TouchableOpacity>
            <View style={{ height: getResponsiveTabletHeight(50) }}></View>
          </View>
        </View>
        <View 
          style={{ 
            position: "absolute", 
            bottom: 0, 
            alignItems: 'center',
            width: getResponsiveTabletWidth(279),
          }}
        >
          <TouchableOpacity 
            hitSlop={getResponsiveTabletHeight(10)} 
            onPress={() => setSelectedSetting('logout')}
          >
            <Text style={{ ...styles.redText }}>Logout</Text>
          </TouchableOpacity>
          <View 
            style={{ 
              marginVertical: getResponsiveTabletHeight(28),
              width: getResponsiveTabletWidth(231),
              height: 1,
              backgroundColor: '#5A5A5A',
            }}
          />
          <View
            style={{
              width: "100%",
              flexDirection: 'row',
              marginBottom: getResponsiveTabletHeight(40),
              paddingHorizontal: getResponsiveTabletWidth(24),
            }}
          >
            <Image 
              source={{uri: profilePicture}} 
              style={{ 
                height: getResponsiveTabletHeight(69),
                width: getResponsiveTabletHeight(69),
                borderRadius: 100,
              }}
            />
            <View
              style={{
                marginLeft: getResponsiveTabletWidth(24),
              }}
            >
              <Text
                style={{
                  color: '#F1F1F1',
                  fontFamily: 'Poppins-SemiBold',
                  fontSize: getResponsiveTabletHeight(16),
                  marginTop: getResponsiveTabletHeight(7),
                }}
              >
                {firstName} {lastName}
              </Text>
              <Text
                style={{
                  color: '#CCCCCC',
                  fontFamily: 'Poppins-Medium',
                  fontSize: getResponsiveTabletHeight(15),
                  marginTop: getResponsiveTabletHeight(8),
                }}
              >
                {org.orgName}
              </Text>
            </View>
          </View>
        </View>
        {selectedSetting.length > 0 &&
          <View
            style={{
              position: 'absolute',
              right: 0,
              width: getResponsiveTabletWidth(489),
              height: deviceHeight,
              backgroundColor: '#222222',
            }}
          >
            {selectedSetting === 'profile' &&
              <TabletProfilePage useSettingsHelpers={helpers} />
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
          </View>
        }
      </View>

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

export default TabletSettings;
