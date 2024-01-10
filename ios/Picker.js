import { Button, ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { gridArea } from './layoutHelpers';
import { useUniversalState } from './Context';

import EcoBackArrow from './assets/EcoBackArrow.svg';
import EcoBlueCheck from './assets/EcoBlueCheck.svg';

const Picker = ({ items, set, toggler, name }) => {
  const { deviceHeight, deviceWidth } = useUniversalState();
  const titleHeight = 60;
  const itemHeight = 40;
  const maxModalHeight = Math.round(((844 - 56) / 844) * deviceHeight);

  const getRows = (height) => {
    const rowHeight = deviceHeight / 844;
    return Math.ceil(height / rowHeight);
  };

  const fullHeight = getRows(items.length * (itemHeight + 20)) + getRows(titleHeight) + getRows(68);
  const modalHeight = fullHeight >= 788 ? 56 : 844 - fullHeight;
  return (
    <>
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 2000 }}></View>
      <View
        style={{
          ...gridArea(844, 9, [modalHeight, 0, 844, 9]),
          backgroundColor: '#1e1e1e',
          zIndex: 2001,
          ...styles.popup,
        }}
      >
        {/* <View style={{ flexDirection: 'row', height: titleHeight, width: deviceWidth }}> */}
        {/* <Button title='close' onPress={() => toggler(false)} /> */}
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
          <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: 28 }}>
            <TouchableOpacity onPress={() => toggler(false)} style={{ width: 27 }}>
              <EcoBackArrow />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>{name}</Text>
          </View>
          <View style={{ ...styles.line, paddingBottom: 20 }}></View>
          <View style={{ padding: 4 }}></View>

          {fullHeight <= 788 ?
            items.map((item, idx) => {
              return (
                <TouchableOpacity onPress={() => set(item.value)} style={{ marginTop: 20 }}>
                  <View style={{ height: itemHeight, width: deviceWidth }}>
                    <Text style={{ color: '#cccccc', fontSize: 15, fontFamily: 'Poppins-Regular' }}>{item.label}</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          : <ScrollView style={{ width: deviceWidth, height: maxModalHeight - titleHeight }}>
              {items.map((item, idx) => {
                return (
                  <TouchableOpacity onPress={() => set(item.value)} style={{ marginTop: 20 }}>
                    <View style={{ height: itemHeight, width: deviceWidth }}>
                      <Text style={{ color: '#cccccc', fontSize: 15, fontFamily: 'Poppins-Regular' }}>
                        {item.label}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          }
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  popup: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  line: {
    borderBottomColor: '#5a5a5a',
    borderBottomWidth: 1,
  },
});

export default Picker;
