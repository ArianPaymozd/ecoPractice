import { Button, ScrollView, Text, TouchableOpacity, View, StyleSheet, Pressable } from 'react-native';
import { gridArea } from './layoutHelpers';
import { useUniversalState } from './Context';

import EcoBackArrow from './assets/EcoBackArrow.svg';
import EcoBlueCheck from './assets/EcoBlueCheck.svg';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideInUp,
  SlideOutDown,
  SlideOutUp,
  LayoutAnimationConfig,
} from 'react-native-reanimated';
import { useEffect, useState } from 'react';

const Picker = ({ items, set, toggler, name, selected }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const { deviceHeight, deviceWidth } = useUniversalState();
  const titleHeight = 60;
  const itemHeight = 40;
  const maxModalHeight = Math.round(((844 - 56) / 844) * deviceHeight);
  useEffect(() => {
    setSelectedOption(selected);
  }, [selected]);

  const getRows = (height) => {
    const rowHeight = deviceHeight / 844;
    return Math.ceil(height / rowHeight);
  };
  const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
  const fullHeight = getRows(items.length * (itemHeight + 20)) + getRows(titleHeight) + getRows(68) + getRows(110);
  const modalHeight = fullHeight >= 788 ? 56 : 844 - fullHeight;
  return (
    <>
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 99999999999 }}
      >
        <Pressable style={{ width: '100%', height: '100%' }} onPress={() => toggler(false)}></Pressable>
      </Animated.View>
      <Animated.View
        entering={SlideInDown}
        exiting={SlideOutDown}
        style={{
          ...gridArea(844, 9, [modalHeight, 0, 844, 9]),
          backgroundColor: '#1e1e1e',
          zIndex: 999999999999,
          ...styles.popup,
        }}
      >
        {/* <View style={{ flexDirection: 'row', height: titleHeight, width: deviceWidth }}> */}
        {/* <Button title='close' onPress={() => toggler(false)} /> */}
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
          <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: 28 }}>
            <TouchableOpacity
              onPress={() => toggler(false)}
              style={{ width: 27, height: 27, justifyContent: 'center' }}
            >
              <EcoBackArrow />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>{name}</Text>
          </View>
          <View style={{ ...styles.line, paddingBottom: 20 }}></View>
          <View style={{ padding: 4 }}></View>

          {fullHeight <= 788 ?
            items.map((item, idx) => {
              return (
                <TouchableOpacity onPress={() => setSelectedOption(item.value)} style={{ marginTop: 20 }}>
                  <View
                    style={{
                      height: itemHeight,
                      width: deviceWidth * 0.92,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      style={{
                        width: '90%',
                        color: JSON.stringify(item.value) === JSON.stringify(selectedOption) ? '#FFFFFF' : '#cccccc',
                        fontSize: 15,
                        fontFamily:
                          JSON.stringify(item.value) === JSON.stringify(selectedOption) ?
                            'Poppins-SemiBold'
                          : 'Poppins-Regular',
                      }}
                    >
                      {item.label}
                    </Text>
                    {JSON.stringify(item.value) === JSON.stringify(selectedOption) ?
                      <EcoBlueCheck />
                    : null}
                  </View>
                </TouchableOpacity>
              );
            })
          : <ScrollView style={{ width: deviceWidth, height: maxModalHeight - titleHeight }}>
              {items.map((item, idx) => {
                return (
                  <TouchableOpacity onPress={() => setSelectedOption(item.value)} style={{ marginTop: 20 }}>
                    <View
                      style={{
                        width: '90%',
                        height: itemHeight,
                        width: deviceWidth * 0.92,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        numberOfLines={1}
                        style={{
                          color: JSON.stringify(item.value) === JSON.stringify(selectedOption) ? '#FFFFFF' : '#cccccc',
                          fontSize: 15,
                          fontFamily:
                            JSON.stringify(item.value) === JSON.stringify(selectedOption) ?
                              'Poppins-SemiBold'
                            : 'Poppins-Regular',
                        }}
                      >
                        {item.label}
                      </Text>
                      {JSON.stringify(item.value) === JSON.stringify(selectedOption) ?
                        <EcoBlueCheck />
                      : null}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          }
          <View style={{ height: 30, flexDirection: 'row', justifyContent: 'center', marginVertical: 48 }}>
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                backgroundColor: JSON.stringify(selected) !== JSON.stringify(selectedOption) ? '#76b1cc' : '#3f3f3f',
                width: deviceWidth * 0.92 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              disabled={JSON.stringify(selected) === JSON.stringify(selectedOption)}
              onPress={() => {
                set(selectedOption);
                toggler(false);
              }}
            >
              <Text
                style={{
                  ...styles.buttonText,
                  color: JSON.stringify(selected) !== JSON.stringify(selectedOption) ? '#f1f1f1' : '#818181',
                }}
              >
                Apply
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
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
  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#f1f1f1',
  },

  grayButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99,
    height: 48,
  },

  blueButton: {
    backgroundColor: '#76B1CC',
    borderRadius: 99,
    height: 48,
  },
});

export default Picker;
