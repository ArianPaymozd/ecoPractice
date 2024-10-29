import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import EcoCheckWhite from "../../../assets/icons/EcoCheckWhite.svg";

export const tempList = ['Luffy', 'Bartolomeo', 'Chungus'];

export const WildlifePlantItem = ({ item, getResponsiveHeight, getResponsiveWidth, checked, onPress }) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: getResponsiveHeight(52),
        borderBottomColor: 'rgba(204, 204, 204, 0.24)',
        borderBottomWidth: 1,
      }}
    >
      <Text 
        style={{ 
          color: '#F1F1F1', 
          fontSize: 14.5, 
          fontFamily: 'Poppins-Regular',
          marginLeft: 16, 
          alignSelf: 'center' 
        }}
      >
        {item}
      </Text>
      <TouchableOpacity
        onPress={onPress}
        style={{
          height: 20,
          width: 20,
          borderWidth: 1,
          borderColor: 'rgba(204, 204, 204, 0.55)',
          borderRadius: 4,
          alignItems: 'center',
          alignSelf: 'center',
          justifyContent: 'center',
          marginRight: 16,
        }}
      >
        {checked && (
          <View
            style={{
              height: 20,
              width: 20,
              borderRadius: 4,
              backgroundColor: '#76B1CC',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <EcoCheckWhite height={14} width={14} />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};
