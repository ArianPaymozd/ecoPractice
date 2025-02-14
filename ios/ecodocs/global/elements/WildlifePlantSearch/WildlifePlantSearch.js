import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import EcoSearch from "../../../assets/icons/EcoSearch.svg";
import EcoRightArrow from "../../../../assets/EcoRightArrow.svg";
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg";
import React, { useState, useEffect } from "react";
import SelectedWildlifePlant from "./SelectedWildlifePlant";
import { WildlifePlantItem } from "./WildlifePlantItem";
import { loadWildlifeData, searchWildlife } from "./WildlifeDataManager";

const WildlifePlantSearch = ({ onClose, checkedItems, handleCheckboxPress }) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const [showSelected, setShowSelected] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [wildlifeList, setWildlifeList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    const initializeData = async () => {
      const data = await loadWildlifeData();
      setWildlifeList(data);
      setFilteredList(data);
    };
    initializeData();
  }, []);

  useEffect(() => {
    setFilteredList(searchText ? searchWildlife(searchText) : wildlifeList);
  }, [searchText, wildlifeList]);

  const selectedCount = Object.values(checkedItems).filter(value => value === true).length;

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
          zIndex: 1000,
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
            onPress={onClose}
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
            value={searchText}
            onChangeText={setSearchText}
            placeholder='Search'
            placeholderTextColor='#7C7C7C'
            keyboardAppearance="dark"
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
        <TouchableOpacity
          onPress={() => setShowSelected(true)}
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
              color: selectedCount > 0 ? '#97DBF8' : '#F1F1F1',
              fontSize: 14.5,
              fontFamily: 'Poppins-Medium',
            }}
          >
            Selected ({selectedCount})
          </Text>
          <EcoRightArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <FlatList
          data={filteredList}
          renderItem={({ item }) => (
            <WildlifePlantItem
              item={item}
              getResponsiveHeight={getResponsiveHeight}
              getResponsiveWidth={getResponsiveWidth}
              checked={checkedItems[item]}
              onPress={() => handleCheckboxPress(item)}
            />
          )}
          keyExtractor={(item) => item}
          style={{
            borderTopColor: 'rgba(204, 204, 204, 0.4)',
            borderTopWidth: 1,
          }}
        />
      </View>
      {showSelected && (
        <SelectedWildlifePlant
          onClose={() => setShowSelected(false)}
          checkedItems={checkedItems}
          handleCheckboxPress={handleCheckboxPress}
          selectedCount={selectedCount}
        />
      )}
    </>
  );
};

export default WildlifePlantSearch;
