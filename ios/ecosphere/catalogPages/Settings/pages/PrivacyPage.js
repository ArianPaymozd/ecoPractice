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

const PrivacyPage = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth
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
        <Text style={{ ...styles.header }}>Privacy Policy</Text>
      </View>
      <ScrollView style={{ height: getResponsiveHeight(700) }}>
        <Pressable>
          <Text style={{ ...styles.guideText, marginTop: getResponsiveHeight(40), marginBottom: getResponsiveHeight(20) }}>
            Effective as of February 2, 2023. EcoAnalytics Corp. (alternatively, “EcoAnalytics”, “we”, “us”, or
            “our”) respects your privacy and is committed to protecting it as set forth in this privacy policy
            (“Privacy Policy”). This Privacy Policy describes what personal information we collect about you,
            including how we collect it, how we use it, and with whom we may share it. This Privacy Policy applies
            to personal information collected on our website located at https://ecoanalytics.com (the “Website”),
            personal information collected on mobile application (the “Mobile Application”), as well as personal
            information collected in or through our stores, products, services, and programs, or otherwise through
            any interaction you have with us (collectively, together with the Website and Mobile Application, the
            “Services”). Changes to Our Privacy Policy EcoAnalytics may change this Privacy Policy at any time.
            The most recent version of the Privacy Policy is reflected by the effective date at the top of this
            Privacy Policy. All amendments to this Privacy Policy will be effective immediately upon notice
            thereof, which we may give by any means, including by posting a revised version of the Privacy Policy
            or other notice on the Website. What Is Personal Information? By using the term “personal information”
            in this Privacy Policy, we mean any information that can be used to directly or indirectly identify a
            specific individual. What Personal Information Do We Collect? EcoAnalytics collects personal
            information from a variety of sources, including information that you provide directly and information
            that we automatically collect when you access and use the Services. Personal Information You Provide.
            You may provide personal information to us and our third-party service providers through the Services,
            when you use the Services to apply for a license or permit, when you apply for or inquire about
            employment with us, or when you e-mail, call, or otherwise communicate with us. The types of personal
            information you provide differ depending on how you choose to interact with us, but may include name,
            email, organization name and phone number, or any other personal information you choose to provide to
            us. Information Collected Automatically. We and our third-party service providers may collect
            information automatically from you when you access and use the Services. Such information may include
            personal information and includes the following: Usage Information. We do not track your interaction
            with our website, nor do we use Google Analytics to gather information about your interaction with our
            website. In some cases, we may collect information through cookies and similar technologies. To learn
            more about these technologies, please see the “Cookies and Similar Technologies” section below. Device
            Information. We may collect information about the devices you use to access the Services, including
            your device make and model, IP address, inferred geolocation information, operating system, and unique
            device identifiers. Cookies and Similar Technologies When you visit our Services, we may obtain
            certain information by automated means, such as cookies, web beacons, and other similar technologies
            and techniques. A “cookie” is a text file that websites send to a visitor’s computer or other
            Internet-connected device to uniquely identify the visitor’s browser or to store information or
            settings in the browser. A “web beacon”, also known as an Internet tag, pixel tag, or clear GIF, links
            web pages to web servers and cookies and may be used to transmit information collected through cookies
            back to a web server. The information that we and our third-party service providers may collect
            through cookies is limited to “Essential cookies”. In other words, the only Cookies we deploy are
            those that are strictly necessary for the website to function correctly. Most popular Internet browser
            applications will allow you to adjust the browser so as not to accept cookies. For mobile devices, you
            can manage how your device and browser share certain data by adjusting the privacy and security
            settings on your mobile device. However, making such adjustments may, in certain instances, prevent
            you from taking full advantage of the Services (or some portion thereof) and its capabilities, or
            cause some features of the Services to function improperly or more slowly. Correspondence EcoAnalytics
            appreciates your questions and comments about the Services and welcome your messages through our or
            “Contact Us / Feedback” page. If you correspond with us, we may collect personal information,
            including the content of, and metadata regarding, any correspondence you may provide us. We may share
            your messages with those within our organization to address the issues contained in your message. How
            Can I Opt-Out of Promotional Correspondence? EcoAnalytics or our third-party service providers may
            send you e-mails with promotional offers. If you would no longer like to receive this information from
            us, please click the unsubscribe link at the bottom of any such e-mail you receive from us and follow
            the instructions. Please allow us a reasonable amount of time in order to satisfy your request, as
            some communications may already be in process. Online Account Management If you elect to subscribe to
            certain services available on the Services, including the ability to access any password-protected
            areas of the Services through your account, you may be required to submit personal information for the
            purposes such as verifying your identity and your authority to manage the account. How Do We Use the
            Personal Information That We Collect? EcoAnalytics and our third-party service providers collect and
            use personal information for reasons that include, but are not limited to: 1. providing our Services
            to you; 2. operating and providing the Website; 3. improving our Services, user experience, and our
            business; 4. security purposes, including monitoring, risk assessment, addressing integrity and
            security issues related to the Services, and fraud and crime prevention/detention; 5. sending
            information that you request from us, including responding to inquiries or requests for information
            about or from EcoAnalytics; 6. other business purposes, including, without limitation, verifying your
            identity, age, and/or payment details, investigating complaints about the Services, research and
            analysis, and dispute resolution; 7. in connection with a merger or similar consolidation of
            EcoAnalytics into or with another entity; 8. complying with law enforcement, government agencies, or a
            governmental mandate; 9. complying with or as permitted by any EcoAnalytics policies and any
            applicable legal requirements; and 10. engaging in other activities discussed under this Privacy
            Policy or by EcoAnalytics in its discretion. With Whom Do We Share Personal Information That We
            Collect? In addition to the uses mentioned or described elsewhere in this Privacy Policy, we may add
            personal information to our database. We may share personal information with our affiliated entities
            or third parties, such as trusted business partners and service providers, to help provide the
            Services, deliver our products and services, process payments, perform statistical analysis, protect
            against potential fraud, or perform any other functions consistent with the operation of the Services.
            We may also share personal information with professional advisors, such as lawyers, auditors, bankers,
            regulatory authorities, and insurers, in the course of the professional services they render to us. We
            may also disclose personal information if we become subject to a subpoena or court order, or if we are
            otherwise legally required to disclose information. We may also use and disclose personal information
            to establish or exercise our legal rights, to assert and defend against legal claims, or if we believe
            such disclosure is necessary to investigate, prevent, or take other action regarding actual or
            suspected illegal or fraudulent activities or potential threats to the physical safety or well-being
            of any person. As EcoAnalytics grows and develops its business, it is possible that its corporate
            structure or organization might change or that it might merge or otherwise combine with, or that it or
            portions of its business might be acquired by, another company. In any such transactions, personal
            information generally is, and should be expected to be, one of the transferred business assets. Also,
            if any bankruptcy, liquidation or reorganization proceeding is brought by or against us, your personal
            information may be considered a company asset that may be sold or transferred to third parties. How Do
            We Protect Personal Information Collected About You? EcoAnalytics takes commercially reasonable
            measures to secure and protect personal information on the Services. EcoAnalytics restricts access to
            personal information to employees, contractors, and agents who need to know that information in order
            to process it for us, and who are subject to appropriate confidentiality obligations. Nevertheless, no
            security system is impenetrable. We cannot guarantee that personal information that users of the
            Services transmit or otherwise supply will be secure. How Long Do We Keep Your Personal Information?
            EcoAnalytics will only keep your personal information for so long as it is necessary for the purposes
            set out in this Privacy Policy, unless a longer retention period is permitted or required by law (such
            as tax, accounting, or other legal requirements). Linked Websites For your convenience, some
            hyperlinks may be posted on the Services that link to other websites not under our control. We are not
            responsible for, and this Privacy Policy does not apply to, the privacy practices of those websites or
            pages not under our control or of any companies that we do not own or control. We do not endorse any
            of those websites or pages, the services or products described or offered on such sites or pages, or
            any of the content contained on those sites or pages. User-Provided Content Except as expressly set
            forth in this Privacy Policy, any information, communications, or material that you submit to the
            Services is done at your own risk and without any expectation of privacy. Social Media Platforms Any
            information, communications, or material that you submit to any pages associated with EcoAnalytics on
            social media platforms is done at your own risk and without any expectation of privacy. All such
            submissions are subject to the terms of use and privacy policy of such social media platforms.
            Children The Services are intended for a general audience and are not intended for use by children
            under 13 years of age. We do not knowingly collect information about children or sell products to
            children. Consistent with the Children’s Online Privacy Protection Act, we will not knowingly collect
            any information from children under the age of 13. Visiting The Services from Outside of the United
            States If you are visiting the Services, or any part thereof, from outside of the United States, your
            personal information may be transferred to, stored and processed in the United States. The data
            protection and other laws of the United States may not be as comprehensive as those in your country.
            By using any portion of the Services, you consent to the transfer of your personal information to our
            servers and databases in the United States and those third parties with whom we share such personal
            information as described in this Privacy Policy. Do Not Track Requests Certain state laws require that
            we indicate whether we honor “Do Not Track” settings in your browser concerning targeted advertising.
            We adhere to the standards set out in this Privacy Policy and do not monitor or follow any Do Not
            Track browser requests. Whom Can You Contact for More Information? If you have any questions regarding
            this Privacy Policy, please contact us at info@ecoanalytics.com.
          </Text>
        </Pressable>
      </ScrollView>
    </SlideUp>
  );
};

export default PrivacyPage;
