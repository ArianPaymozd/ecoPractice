import {
  Text,
  View,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useUniversalState } from '../../../../Context';

import EcoBack from '../../../assets/icons/EcoBack.svg';

import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';

const SphereGuide = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    setSelectedSetting,

    styles,
  } = useSettingsHelpers;

  return (
    <SlideUp toggler={() => setSelectedSetting('')} padding={true}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(56),
          marginBottom: getResponsiveHeight(26),
        }}
      >
        <View style={{ marginRight: getResponsiveWidth(14) }}>
          <SvgButton
            onPress={() => {
              setSelectedSetting('');
            }}
          >
            <EcoBack />
          </SvgButton>
        </View>
        <Text style={{ ...styles.header }}>ecoSphere Guide</Text>
      </View>
      <ScrollView style={{ height: getResponsiveHeight(700) }}>
        <Pressable>
          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(40), marginBottom: getResponsiveHeight(12) }}>
            Welcome to ecoSphere, a project management tool for your organization! Let{'’'}s do a rundown of its
            features:{'\n'}
          </Text>
          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Starting Note: Navigation Bar Feature
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            Present on every main page on ecoSphere is a navigation bar, allowing you to navigate freely through
            the app. The navigation bar offers 4 main pages to explore:{'\n\n'}
            <Text style={{ paddingLeft: getResponsiveWidth(40) }}>
              {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Projects</Text>:
              Contains projects within your organization.{'\n'}
            </Text>
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Organization</Text>:
            Information regarding your organization and licensing information.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Data</Text>: An upcoming
            feature on ecoSphere; currently a work in progress.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Profile</Text>: Your
            account{'’'}s profile with designated user settings and app information.{'\n'}
            {'\n\n'}
            Alongside the 4 main pages to navigate to, the navigation bar has a blue plus (“+”) button that
            expands, revealing 3 creation options:{'\n\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>New Asset</Text>: Assets
            are contents from an Eco app that holds app-specific data in it. Present within projects.
            App-specific.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>New Folder</Text>: Folders
            hold projects within them{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>New Project</Text>:
            *Projects are what contain all the contents of your endeavors within it, organized by app. Contains
            assets.{'\n\n\n'}A <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>refresh</Text>{' '}
            feature is also present throughout the app, allowing you to refresh the page at any time to update any
            incoming changes. Simply pull down on a page until a loading circle appears to initate a refresh.
            {'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Projects Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            The Projects tab is your project management tool, holding all of your work. There are many layers to
            this tab, so let's go through them one by one.{'\n\n'}
            Starting off, the main projects page is dedicated to holding all of your projects. The features are as
            follows:{'\n\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Search</Text>: Selecting
            the magnifying glass at the top right allows you to search for projects.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Grid/Row View</Text>:
            Selecting on the grid/row icon at the top right allows you to change the view on how projects are
            displayed.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Filter</Text>: A filter
            bar is present, allowing you to filter through various options to locate your project easier.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Project component</Text>:
            A project holds all the contents of your work for every Eco app. From an initial glance, a project
            will display the name of your project, client name, and project number on it. A “…” pressable icon is
            also present, where clicking it expands to reveal 4 additional options:{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Manage Access</Text>:
            Owners and admins are able to manage project access rights for members of their organization. This
            includes the ability to merge/copy, create, and edit assets.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Favorite</Text>: Favorite
            any project to reference back to them at any time. Has its own designated filter option on the
            Projects page.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Rename</Text>: Rename your
            project.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Move</Text>: Move your
            project to an existing folder.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Delete</Text>: Permanently
            delete your project. This action is irreversible.{'\n\n'}
          </Text>

          <Text style={{ ...styles.guideSubHeader, textDecorationLine: 'underline' }}>App Page</Text>
          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(8) }}>
            Moving forward, clicking on a project will take you to an App page. Since each project holds all the
            content from every Eco app, that information is then separated/organized into its respective Eco app.
            Due to this, you{'’'}ll first be prompted to select the Eco app you want to access content (assets)
            from.{'\n\n\n'}
            <Text style={{ ...styles.guideSubHeader, textDecorationLine: 'underline' }}>Asset Page</Text>
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(8) }}>
            After selecting an Eco app, you{'’'}ll then be able to see the Assets page. So what are “assets”?
            Within ecoSphere, assets are contents from an Eco app that holds app-specific data in it. For example,
            ecoSnap, EcoAnalytics{'’'} photo-taking app, will have photo stations as its asset component which
            will then contain photos as part of said component.{'\n\n'}
            Selecting an asset will allow access to that content and send you into the respective Eco app
            previously selected.{'\n\n'}
            Aside from its main purpose, the Assets page is also equipped with a search feature and grid/row view
            toggle at the top right much like the main Projects page. Their functionality remains the same.
            {'\n\n'}
            To create a new asset for your project, simply press on the blue “New Asset” button present near the
            top of the screen or interact with the blue plus icon on the navigation bar below to do so.{'\n\n'}
            Depending on access rights, users will be able to edit, request copies, request merges, delete, and
            favorite assets. For clarification purposes, sending in a copy request will allow you to request your
            asset be copied into another project while a merge request allows you to merge an asset into another
            asset.{'\n\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Organization Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            The Organization tab is designated for managing your organizations and licenses for each Eco app. At
            the top of the Organization page is the option to switch between organizations you{'’'}re a part of by
            interacting with the dropdown menu under the “Organization” text header.{'\n\n'}
            Organization roles do exist and determine privileges and access rights within the organization. The 3
            roles include:{'\n\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Owner</Text>: The highest
            tier in the organization. This role has access to everything the Organization page has to offer.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Admin</Text>: Mid tier in
            the organization. The Admin will typically act as a stand-in for the owner and share similar
            privileges to the owner.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Member</Text>: The lowest
            organization tier. Privileges include viewing available licenses, viewing organization members list,
            and leaving organization.{'\n\n\n'}
            In general (and regardless of role), users will be presented with the ability to create a new
            organization (denoted by a blue plus icon) and a “…” icon that expands, revealing options based on
            your role. Both icons are located on the top right of the Organization page.{'\n\n'}
            *Please note that the “…” icon is only present within organizations that are not your personal one.
            {'\n\n\n'}
            Expanding the “…” will reveal 3 possible options:{'\n\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Invite</Text>: This allows
            you to invite others to your organization by entering their email. (Feature available to: Owners,
            Admins){'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Members list</Text>: View
            who{'’'}s in your organization. (Feature available to: Owners, Admins, Members) *Owners and Admins:
            Additional power to kick members from organization on this page.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Leave organization</Text>:
            Leave your organization.{'\n\n'}
          </Text>

          <Text style={{ ...styles.guideSubHeader, textDecorationLine: 'underline' }}>Managing Licenses</Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(8) }}>
            For owners and admins, pressing on an Eco app on the organizations page will allow you to manage the
            distribution of licenses to organization members.{'\n\n'}
            You{'’'}ll be able to view the total quantity of licenses owned per Eco app and how many are currently
            assigned at the top. To assign licenses to members, simply click on their name. A confirmed assignment
            will appear as a blue checkmark next to a member's name.{'\n\n'}
            Pressing the blue “Manage” button on the top right of the same screen will allow you to remove a
            number of licenses to prevent getting charged for said amount of licenses during the nexty we payment
            period. Simply choose the quantity you wish to remove during the next payment period and confirm.
            {'\n\n'}
            *For regular members, this component is not interactable. Instead, regular members can only see what
            licenses are assigned to them (denoted by an active Eco app look) and the timeline for their license
            period.{'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Alerts Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            The Alerts tab is dedicated to holding all notification/alert related material. To start off, we{'’'}
            ve included the “Requests” section within the Alerts tab, with future section expansions in place.
            {'\n\n'}
            For owners and admins, the Requests section is dedicated to copy and merge requests made by members
            within an organization. Requests are made by members to have their personal assets integrated into
            their organization{'’'}s projects. A copy request means a user is requesting to integrate a copy of
            their asset into their organization{'’'}s selected project. This copied asset acts as a brand new copy
            of the original within the selected project, and future changes to the integrated asset will leave the
            original copy unaffected.{'\n\n'}A merge request means a member is asking to merge the contents of
            their personal asset into the asset of an organization{'’'}s project, much like a fusion of the two.
            {'\n\n'}
            Owners and administrators are able to approve and deny such requests by expanding each request tab and
            selecting the appropriate option.{'\n\n'}
            Members are able to send in requests by selecting the asset they wish to send a request to and
            selecting the appropriate option. Their Request section will appear to display the status of their
            requests instead.{'\n\n'}
          </Text>

          <View style={{ borderWidth: 0.5, borderColor: 'rgba(204,204,204,0.6)' }}></View>

          <Text
            style={{ ...styles.guideHeader, textAlign: 'center', marginTop: getResponsiveHeight(36), textDecorationLine: 'underline' }}
          >
            Profile Tab
          </Text>

          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(28) }}>
            The Profile tab contains the details of a personal profile as well as important app-related
            information. The features are as follows:{'\n\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Edit Profile</Text>:
            Interacting with the blue pencil icon on the Profile page will allow you to edit your profile. This
            includes changing your account{'’'}s profile picture, first name, and last name.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Switch organization</Text>
            : Switch between organizations you{'’'}re a part of.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Organization Logo</Text>:
            Upload your organization{'’'}s logo which will appear on export documents on ecoSnap.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Change password</Text>:
            Update your account{'’'}s password.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Disable account</Text>:
            Disabling your account will temporarily pause your activities within your organization and return your
            existing licenses to your organization{'’'}s owner/administrator. You can reactivate your account at
            any time by logging back in. Requires password confirmation.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Delete account</Text>:
            Deleting your account is a permanent action. You will no longer be able to access your account or its
            contents. This action is irreversible. Requires password confirmation.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Support/Help Desk</Text>:
            The Support/Help Desk allows you to send in a form/requests to our team to assist in any issues you
            {'’'}re encountering or simply wish to report.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Privacy Policy</Text>:
            EcoAnalytics{'’'} privacy policy.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Terms of Service</Text>:
            EcoAnalytics{'’'} Terms of Service.{'\n'}
            {'\u2022'} <Text style={{ fontFamily: 'Poppins-Medium', color: '#ededed' }}>Log out</Text>: Log out of
            your ecoSphere account.{'\n'}
          </Text>
        </Pressable>
      </ScrollView>
    </SlideUp>
  );
};

export default SphereGuide;
