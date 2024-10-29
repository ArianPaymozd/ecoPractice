import { Pressable, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import EcoSearch from "../../../assets/icons/EcoSearch.svg";
import EcoRightArrow from "../../../../assets/EcoRightArrow.svg";
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg";

const tempList = ['A', 'B', 'C',];

const WildlifePlantItem = () => {
  <View>
    
  </View>
};

const WildlifePlantSearch = () => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "#1E1E1E",
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <View
        style={{
          position: 'relative',
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(64),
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
            marginLeft: getResponsiveWidth(16),
            paddingLeft: getResponsiveWidth(38),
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
          <EcoSearch height={getResponsiveHeight(18)} width={getResponsiveWidth(18)} />
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: getResponsiveHeight(28),
        }}
      >
        <Text style={{ color: '#F1F1F1', fontSize: 14.5, fontWeight: '500' }}>
          Selected (0)
        </Text>
        <EcoRightArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
      </View>
      <FlatList></FlatList>
    </View>
  );
};

export default WildlifePlantSearch;