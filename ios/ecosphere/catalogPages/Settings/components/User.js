import { Image, Text, View, StyleSheet } from 'react-native';
import { useUniversalState } from '../../../../Context';

const User = () => {
  const { orgs, orgCode, userEmail, firstName, lastName, profilePicture, getResponsiveHeight, getResponsiveWidth } = useUniversalState();

  return (
    <View
      style={{
        ...styles.profileBox,
        padding: getResponsiveHeight(20),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View>
        <Text numberOfLines={1} style={{ ...styles.nameStyle, fontSize: getResponsiveHeight(22), maxWidth: getResponsiveWidth(170) }}>
          {firstName} {lastName}
        </Text>
        <Text numberOfLines={1} style={{ ...styles.emailStyle, fontSize: getResponsiveHeight(12), marginTop: getResponsiveHeight(21), maxWidth: getResponsiveWidth(170) }}>
          {userEmail}
        </Text>
        <Text numberOfLines={1} style={{ ...styles.organizationStyle, fontSize: getResponsiveHeight(13), marginTop: getResponsiveHeight(4), maxWidth: getResponsiveWidth(170) }}>
          {orgs.filter((org) => org.orgCode === orgCode)[0].orgName}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          width: getResponsiveWidth(114),
          height: getResponsiveHeight(114),
          postion: 'relative',
        }}
      >
        {profilePicture.length > 0 &&
          <Image source={{ uri: profilePicture }} style={{ width: getResponsiveWidth(114), height: getResponsiveHeight(114), borderRadius: 9999 }} />
        }
        {profilePicture.length === 0 && <View
            style={{
              backgroundColor: '#3f3f3f',
              borderRadius: 9999,
              width: getResponsiveWidth(114),
              height: getResponsiveHeight(114),
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(40) }}>
              {firstName.charAt(0).toUpperCase()}
              {lastName.charAt(0).toUpperCase()}
            </Text>
          </View>
        }
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  profileBox: {
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },

  nameStyle: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },

  organizationStyle: {
    fontFamily: 'Poppins-Medium',
    color: '#f1f1f1',
  },

  emailStyle: {
    fontFamily: 'Poppins-Medium',
    color: '#cccccc',
  },
});

export default User;
