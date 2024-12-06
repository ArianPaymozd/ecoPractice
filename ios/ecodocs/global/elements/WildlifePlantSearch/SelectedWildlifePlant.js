import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg";
import { WildlifePlantItem } from "./WildlifePlantItem";
import { loadWildlifeData } from "./WildlifeDataManager";
import { useEffect, useState } from "react";

const SelectedWildlifePlant = ({ onClose, checkedItems, handleCheckboxPress, selectedCount }) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const [wildlifeData, setWildlifeData] = useState([]);

  useEffect(() => {
    const initializeData = async () => {
      const data = await loadWildlifeData();
      setWildlifeData(data);
    };
    initializeData();
  }, []);

  const checkedList = wildlifeData.filter(item => checkedItems[item]);

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "#1E1E1E",
        zIndex: 1001,
      }}
    >
      <View
        style={{
          position: 'relative',
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(66),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <TouchableOpacity
          onPress={onClose}
        >
          <EcoBackArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <Text
          style={{
            color: '#F1F1F1',
            marginLeft: getResponsiveWidth(20),
            fontSize: 16,
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          Selected ({selectedCount})
        </Text>
      </View>
      <FlatList
        data={checkedList}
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
          marginTop: getResponsiveHeight(16),
        }}
      />
    </View>
  );
};

export default SelectedWildlifePlant;
