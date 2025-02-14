import {
  Image,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import { useUniversalState } from '../../../../Context';

import EcoUPCamera from '../../../assets/icons/EcoUPCamera.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoError from '../../../assets/icons/EcoError.svg';

import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoButton from '../../../../ecoUI/EcoButton';

const TabletProfilePage = ({useSettingsHelpers}) => {

  const {
    firstName,
    lastName,
    profilePicture,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    userEmail,
    org
  } = useUniversalState();

  const {
    setSelectedSetting,
    newFirstName, setNewFirstName,
    newLastName, setNewLastName,
    newProfilePicture, setNewProfilePicture,
    setNewLogo,
    changeNameError, 
    changeNameErrorMessage,
    avoidanceOffset, setAvoidanceOffset,



    fullPageButtonDimentions,



    handleDocumentSelection,
    handleUpdateUser,



    styles,
  } = useSettingsHelpers;


  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        paddingHorizontal: getResponsiveTabletWidth(24),
      }}
    >
      <Text style={{ color: "#F1F1F1", fontFamily: "Poppins-SemiBold", fontSize: getResponsiveTabletHeight(20), marginTop: getResponsiveTabletHeight(40) }}>Edit Profile</Text>
      <View
        style={{
          height: getResponsiveTabletHeight(186),
          width: getResponsiveTabletWidth(441),
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          borderRadius: 5,
          flexDirection: 'row',
          paddingHorizontal: getResponsiveTabletWidth(24),
        }}
        marginTop={getResponsiveTabletHeight(40)}
      >
        <View>
          <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveTabletHeight(22), marginTop: getResponsiveTabletHeight(36) }}>
            {firstName} {lastName}
          </Text>
          <Text style={{ color: '#CCCCCC', fontFamily: 'Poppins-Medium', fontSize: getResponsiveTabletHeight(15), marginTop: getResponsiveTabletHeight(27) }}>
            {userEmail}
          </Text>
          <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveTabletHeight(16), marginTop: getResponsiveTabletHeight(8) }}>
            {org.orgName}
          </Text>
        </View>
        <View 
          style={{
            position: "absolute",
            height: getResponsiveTabletHeight(138),
            width: getResponsiveTabletHeight(138),
            top: getResponsiveTabletHeight(24),
            right: getResponsiveTabletHeight(24),
          }}
        >
          {newProfilePicture &&
            <Image
              source={{ uri: newProfilePicture.uri }}
              style={{ width: getResponsiveTabletHeight(138), height: getResponsiveTabletHeight(138), borderRadius: 9999 }}
            />
          }
          {!newProfilePicture && profilePicture &&
            <Image source={{ uri: profilePicture }} style={{ width: getResponsiveTabletHeight(138), height: getResponsiveTabletHeight(138), borderRadius: 9999 }} />
          }
          <SvgButton
            style={{
              position: 'absolute',
              right: 0,
              bottom: 0,
              height: getResponsiveTabletHeight(41),
              width: getResponsiveTabletHeight(41),
              borderRadius: 100,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#76B1CC',
            }}
            onPress={() => handleDocumentSelection()}
          >
            <EcoUPCamera
              width={getResponsiveTabletWidth(19)}
              height={getResponsiveTabletHeight(17)}
            />
          </SvgButton>
        </View>
      </View>
      <Text style={{ color: "#CCCCCC", fontFamily: "Poppins-Medium", fontSize: getResponsiveTabletHeight(14), marginTop: getResponsiveTabletHeight(32) }}>First Name *</Text>
      <View
        style={{
          marginTop: getResponsiveTabletHeight(20),
          ...(!newFirstName.length && changeNameError ? styles.errorLine : styles.inputLine),
        }}
      >
        <TextInput
          placeholder='First Name'
          value={newFirstName}
          onChangeText={setNewFirstName}
          style={{ ...styles.inputText, flex: 1, fontSize: getResponsiveTabletHeight(16) }}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={{ ...styles.placeInputText.fontFamily }}
          onFocus={() => {setAvoidanceOffset(-400)}}
          keyboardAppearance="dark"
        />
      </View>
      {!newFirstName.length && changeNameError &&
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: getResponsiveTabletHeight(8) }}>
          <EcoError />
          <Text style={{ fontSize: getResponsiveTabletHeight(12), fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: getResponsiveTabletWidth(8) }}>
            {changeNameErrorMessage}
          </Text>
        </View>
      }
      <Text style={{ color: "#CCCCCC", fontFamily: "Poppins-Medium", fontSize: getResponsiveTabletHeight(14), marginTop: getResponsiveTabletHeight(32) }}>Last Name *</Text>
      <View
        style={{
          marginTop: getResponsiveTabletHeight(20),
          ...(!newLastName.length && changeNameError ? styles.errorLine : styles.inputLine),
        }}
      >
        <TextInput
          placeholder='Last Name'
          value={newLastName}
          onChangeText={setNewLastName}
          style={{ ...styles.inputText, flex: 1, fontSize: getResponsiveTabletHeight(16) }}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={{ ...styles.placeInputText.fontFamily }}
          onFocus={() => {setAvoidanceOffset(-275)}}
          keyboardAppearance="dark"
        />
      </View>

      {!newLastName.length && changeNameError &&
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: getResponsiveTabletHeight(8) }}>
          <EcoError />
          <Text style={{ fontSize: getResponsiveTabletHeight(12), fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: getResponsiveTabletWidth(8) }}>
            {changeNameErrorMessage}
          </Text>
        </View>
      }

      <View
        style={{
          flexDirection: 'row',
          marginTop: getResponsiveTabletHeight(84),
        }}
      >
        <TouchableOpacity
          style={{
            height: getResponsiveTabletHeight(36),
            width: getResponsiveTabletWidth(212),
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#5E5E5E',
            borderRadius: 29,
          }}
          onPress={() => {
            setSelectedSetting('');
            setNewFirstName(firstName);
            setNewLastName(lastName);
            setNewProfilePicture(null);
          }}
        >
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveTabletHeight(14),
              color: '#ABABAB',
            }}
          >
            Reset
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            height: getResponsiveTabletHeight(36),
            width: getResponsiveTabletWidth(212),
            marginLeft: getResponsiveTabletWidth(17),
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#76B1CC',
            borderRadius: 29,
          }}
          disabled={newProfilePicture == null && firstName == newFirstName && lastName == newLastName}
          onPress={() => handleUpdateUser()}
        >
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveTabletHeight(14),
              color: '#F1F1F1',
            }}
          >
            Save
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TabletProfilePage;
