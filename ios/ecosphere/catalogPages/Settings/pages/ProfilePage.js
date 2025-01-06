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

const ProfilePage = ({useSettingsHelpers}) => {

  const {
    firstName,
    lastName,
    profilePicture,
    getResponsiveHeight,
    getResponsiveWidth,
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
    <SlideUp
      toggler={() => {
        setSelectedSetting('');
        setNewLogo(null);
      }}
      padding={true}
      offset={avoidanceOffset}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(32) }}>
        <View style={{ marginRight: getResponsiveWidth(14) }}>
          <SvgButton
            onPress={() => {
              setSelectedSetting('');
              setNewLogo(null);
            }}
          >
            <EcoBack />
          </SvgButton>
        </View>
        <Text style={{ ...styles.header }}>Edit Profile</Text>
      </View>
      <View style={{ alignItems: 'center' }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            width: getResponsiveWidth(140),
            height: getResponsiveHeight(140),
            marginTop: getResponsiveHeight(40),
          }}
        >
          <TouchableOpacity onPress={() => handleDocumentSelection()}>
            {newProfilePicture &&
              <Image
                source={{ uri: newProfilePicture.uri }}
                style={{ width: getResponsiveWidth(140), height: getResponsiveHeight(140), borderRadius: 9999 }}
              />
            }
            {!newProfilePicture && profilePicture &&
              <Image source={{ uri: profilePicture }} style={{ width: getResponsiveWidth(140), height: getResponsiveHeight(140), borderRadius: 9999 }} />
            }
            {!newProfilePicture && !profilePicture && 
              <View
                style={{
                  backgroundColor: '#3f3f3f',
                  borderRadius: 9999,
                  width: getResponsiveWidth(140),
                  height: getResponsiveHeight(140),
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(40) }}>
                  {firstName[0]}
                  {lastName[0]}
                </Text>
              </View>
            }
          </TouchableOpacity>
          <SvgButton
            style={{ ...styles.blueIcon, position: 'absolute', right: 0, bottom: 0 }}
            onPress={() => handleDocumentSelection()}
          >
            <EcoUPCamera />
          </SvgButton>
        </View>
      </View>
      <View style={{ marginTop: getResponsiveHeight(32) }}>
        <Text style={{ ...styles.inputQuestion }}>First Name *</Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(20),
          ...(!newFirstName.length && changeNameError ? styles.errorLine : styles.inputLine),
        }}
      >
        <TextInput
          placeholder='First Name'
          value={newFirstName}
          onChangeText={setNewFirstName}
          style={{ ...styles.inputText, flex: 1 }}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={{ ...styles.placeInputText.fontFamily }}
          onFocus={() => {setAvoidanceOffset(-400)}}
        />
      </View>
      {!newFirstName.length && changeNameError &&
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: getResponsiveHeight(8) }}>
          <EcoError />
          <Text style={{ fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: getResponsiveWidth(8) }}>
            {changeNameErrorMessage}
          </Text>
        </View>
      }
      <View style={{ marginTop: getResponsiveHeight(48) }}>
        <Text style={{ ...styles.inputQuestion }}>Last Name *</Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(20),
          ...(!newLastName.length && changeNameError ? styles.errorLine : styles.inputLine),
        }}
      >
        <TextInput
          placeholder='Last Name'
          value={newLastName}
          onChangeText={setNewLastName}
          style={{ ...styles.inputText, flex: 1 }}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={{ ...styles.placeInputText.fontFamily }}
          onFocus={() => {setAvoidanceOffset(-275)}}
        />
      </View>

      {!newLastName.length && changeNameError &&
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: getResponsiveHeight(8) }}>
          <EcoError />
          <Text style={{ fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-SemiBold', color: '#cf6679', marginLeft: getResponsiveWidth(8) }}>
            {changeNameErrorMessage}
          </Text>
        </View>
      }

      <View
        style={{
          justifyContent: 'space-between',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(220),
          marginBottom: getResponsiveHeight(44),
        }}
      >
        <TouchableOpacity
          style={{ ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions }}
          onPress={() => {
            setSelectedSetting('');
            setNewFirstName(firstName);
            setNewLastName(lastName);
            setNewProfilePicture(null);
          }}
        >
          <Text style={{ ...styles.buttonText }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={newProfilePicture == null && firstName == newFirstName && lastName == newLastName}
          style={{
            ...styles.blueButton,
            alignItems: 'center',
            ...fullPageButtonDimentions,
            backgroundColor:
              newProfilePicture == null && firstName == newFirstName && lastName == newLastName ?
                '#3F3F3F'
              : '#76B1CC',
          }}
          onPress={() => handleUpdateUser()}
        >
          <Text
            style={{
              ...styles.buttonText,
              color:
                newProfilePicture == null && firstName == newFirstName && lastName == newLastName ?
                  '#727272'
                : '#F1F1F1',
            }}
          >
            Save
          </Text>
        </TouchableOpacity>
      </View>
    </SlideUp>
  );
};

export default ProfilePage;
