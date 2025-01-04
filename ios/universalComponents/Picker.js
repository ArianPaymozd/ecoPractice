import { Text, TouchableOpacity, View, StyleSheet, Pressable } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useUniversalState } from '../Context';

import EcoBackArrow from '../assets/EcoBackArrow.svg';
import EcoBlueCheck from '../assets/EcoBlueCheck.svg';
import { useEffect, useState } from 'react';
import SlideUp from './SlideUp';
import SvgButton from '../ecoUI/SvgButton';

const Picker = ({ items, set, toggler, name, selected, auto=false}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const { deviceHeight, deviceWidth, getResponsiveWidth, getResponsiveHeight } = useUniversalState();
  const titleHeight = getResponsiveHeight(70);
  const itemHeight = getResponsiveHeight(60);
  const maxModalHeight = getResponsiveHeight(700);

  useEffect(() => {
    setSelectedOption(selected);
  }, [selected]);

  const fullHeight = (items.length * (itemHeight + getResponsiveHeight(20))) + titleHeight + getResponsiveHeight(78);
  return (
    <>
      <SlideUp toggler={toggler}>
        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            marginTop: getResponsiveHeight(28),
            paddingHorizontal: getResponsiveWidth(16),
          }}>
          <SvgButton onPress={() => toggler(false)} style={{ marginRight: getResponsiveHeight(14), justifyContent: 'center' }}>
            <EcoBackArrow />
          </SvgButton>
          <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>{name}</Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <View style={{ ...styles.line, marginTop: getResponsiveHeight(16), width: getResponsiveWidth(358)}}></View>
        </View>
        <View style={{marginTop: getResponsiveHeight(8)}}></View>

        <View
          style={{
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          {fullHeight <= getResponsiveHeight(700) ?
            items.map((item, idx) => {
              return (
                // <TouchableOpacity onPress={() => setSelectedOption(item.value)} style={{ marginTop: getResponsiveHeight(0) }}>
                <TouchableOpacity 
                  onPress={() => {
                    if (auto) {
                      setTimeout(() => {
                        set(item.value);
                        toggler(false);
                      }, 55);
                    } else {
                      setSelectedOption(item.value);
                    }
                  }}
                  style={{ marginTop: getResponsiveHeight(0) }}
                >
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
                        fontSize: getResponsiveHeight(14.5),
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
          : <ScrollView style={{ width: deviceWidth, height: maxModalHeight - titleHeight - getResponsiveHeight(78) }}>
              {items.map((item, idx) => {
                return (
                  <TouchableOpacity 
                    onPress={() => {
                      if (auto) {
                        setTimeout(() => {
                          set(item.value);
                          toggler(false);
                        }, 55);
                      } else {
                        setSelectedOption(item.value);
                      }
                    }} 
                    style={{ marginTop: getResponsiveHeight(8) }}>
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
                          fontSize: getResponsiveHeight(14.5),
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
        </View>
        
        {!auto ?
          <View style={{ height: getResponsiveHeight(48), flexDirection: 'row', justifyContent: 'center', marginVertical: getResponsiveHeight(30) }}>
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                backgroundColor: JSON.stringify(selected) !== JSON.stringify(selectedOption) ? '#76b1cc' : '#3f3f3f',
                height: getResponsiveHeight(48),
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
            :
          <View style={{marginBottom: getResponsiveHeight(52)}}></View>
        }
      </SlideUp>
    </>
  );
};

const styles = StyleSheet.create({
  popup: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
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
