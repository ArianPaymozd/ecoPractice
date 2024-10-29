import { Pressable, FlatList, Text, CheckBox, TextInput, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import EcoSearch from "../../../assets/icons/EcoSearch.svg";
import EcoCheckWhite from "../../../assets/icons/EcoCheckWhite.svg";
import EcoRightArrow from "../../../../assets/EcoRightArrow.svg";
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg";

const tempList = ['Avalon', 'Bartelomeo', 'Chungus',];

const WildlifePlantItem = ({ item, getResponsiveHeight, getResponsiveWidth }) => {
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
        // onPress={onPress}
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
        {true && (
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

const WildlifePlantSearch = () => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  return (
    <>
      <View
        style={{
          height: deviceHeight,
          width: deviceWidth,
          position: "absolute",
          top: 0,
          left: 0,
          backgroundColor: "#1E1E1E",
        }}
      >
        <View
          style={{
            position: 'relative',
            alignItems: 'center',
            flexDirection: 'row',
            marginTop: getResponsiveHeight(64),
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <TouchableOpacity
            onPress={() => setShowTemplateList(false)}
          >
            <EcoBackArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
          </TouchableOpacity>
          <TextInput 
            style={{
              width: getResponsiveWidth(334),
              height: getResponsiveHeight(40),
              paddingLeft: getResponsiveWidth(42),
              marginLeft: getResponsiveWidth(16),
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-Regular',
              backgroundColor: '#0D0D0D',
              color: '#F1F1F1',
              borderColor: '#686868',
              borderWidth: 1,
              borderRadius: 4,
            }}
            // value={templateSearchValue}
            // onChangeText={handleDocSearch}
            placeholder='Search'
            placeholderTextColor='#7C7C7C'
          />
          <View
            style={{
              position: 'absolute',
              top: getResponsiveHeight(11),
              left: getResponsiveWidth(40),
            }}
          >
            <EcoSearch height={getResponsiveHeight(18)} width={getResponsiveWidth(54)} />
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(28),
            marginBottom: getResponsiveHeight(16),
            marginHorizontal: getResponsiveWidth(16),
          }}
        >
          <Text 
            style={{ 
              color: '#F1F1F1', 
              fontSize: 14.5, 
              fontFamily: 'Poppins-Medium',
            }}
          >
            Selected (0)
          </Text>
          <EcoRightArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </View>
        <FlatList
          data={tempList}
          renderItem={({ item }) => (
            <WildlifePlantItem 
              item={item}
              getResponsiveHeight={getResponsiveHeight}
              getResponsiveWidth={getResponsiveWidth}
            />
          )}
          keyExtractor={(item) => item}
          style={{
            borderTopColor: 'rgba(204, 204, 204, 0.4)',
            borderTopWidth: 1,
          }}
        />
      </View>
    </>
  );
};

export default WildlifePlantSearch;