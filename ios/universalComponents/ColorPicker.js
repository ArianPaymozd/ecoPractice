import { Text, TouchableOpacity, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useUniversalState } from '../Context';

import EcoBackArrow from '../assets/EcoBackArrow.svg';
import EcoBlueCheck from '../assets/EcoBlueCheck.svg';
import { useEffect, useState } from 'react';
import SlideUp from './SlideUp';
import SvgButton from '../ecoUI/SvgButton';
import EcoButton from '../ecoUI/EcoButton';
import { LinearGradient } from 'expo-linear-gradient';


const ColorPicker = ({ 
	items, 
	set, 
	toggler, 
	name, 
	selected, 
	auto=false, 
	children,
	title=false,
}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const { deviceHeight, deviceWidth, getResponsiveWidth, getResponsiveHeight } = useUniversalState();
  const titleHeight = getResponsiveHeight(48);
  const itemHeight = getResponsiveHeight(46);
  const maxModalHeight = auto ? getResponsiveHeight(790) : getResponsiveHeight(660);

  useEffect(() => {
    setSelectedOption(selected);
  }, [selected]);

  const fullHeight = (items.length * (itemHeight + getResponsiveHeight(20))) + titleHeight + getResponsiveHeight(78);
  return (
    <>
      <SlideUp toggler={toggler}>
				{title &&
					<>
						<View
							style={{
								alignItems: 'center',
								flexDirection: 'row',
								marginTop: getResponsiveHeight(24),
								paddingHorizontal: getResponsiveWidth(16),
							}}>
							<SvgButton onPress={() => toggler(false)} style={{ marginRight: getResponsiveHeight(14), justifyContent: 'center' }}>
								<EcoBackArrow />
							</SvgButton>
							<Text style={{ fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>{name}</Text>
						</View>
						<View style={{alignItems: 'center'}}>
							<View style={{ ...styles.line, marginTop: getResponsiveHeight(16), width: getResponsiveWidth(358)}}></View>
						</View>
						<View style={{marginTop: getResponsiveHeight(8)}}></View>
					</>
				}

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
                  style={{ marginTop: getResponsiveHeight(8) }}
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
										<View style={{
											flexDirection: 'row',
											width: '90%',
										}}>
											<View style={{
                        height: getResponsiveHeight(18),
                        width: getResponsiveWidth(18),
                        borderRadius: 2, 
                        backgroundColor: item.color,
                      }}/>
											<Text
												numberOfLines={1}
												style={{
													color: JSON.stringify(item.value) === JSON.stringify(selectedOption) ? '#f1f1f1' : '#cccccc',
													fontSize: getResponsiveHeight(14),
													fontFamily:
														JSON.stringify(item.value) === JSON.stringify(selectedOption) ?
															'Poppins-Medium'
														: 'Poppins-Regular',
													marginLeft: getResponsiveWidth(16),
												}}
											>
												{item.label}
											</Text>
										</View>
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
                        //width: '90%',
                        height: itemHeight,
                        width: deviceWidth * 0.92,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                    <View style={{
											flexDirection: 'row',
											width: '90%',
										}}>
											<View style={{
                        height: getResponsiveHeight(18),
                        width: getResponsiveWidth(18),
                        borderRadius: 2, 
                        backgroundColor: item.color,
                      }}/>
											<Text
												numberOfLines={1}
												style={{
													color: JSON.stringify(item.value) === JSON.stringify(selectedOption) ? '#f1f1f1' : '#cccccc',
													fontSize: getResponsiveHeight(14),
													fontFamily:
														JSON.stringify(item.value) === JSON.stringify(selectedOption) ?
															'Poppins-Medium'
														: 'Poppins-Regular',
													marginLeft: getResponsiveWidth(16),
												}}
											>
												{item.label}
											</Text>
										</View>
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
          <View style={{ height: getResponsiveHeight(40), flexDirection: 'row', justifyContent: 'center', marginVertical: getResponsiveHeight(30) }}>
            <EcoButton
              subtext='Apply'
              color= {JSON.stringify(selected) !== JSON.stringify(selectedOption) ? '#76b1cc' : '#3f3f3f'}
              textColor={JSON.stringify(selected) !== JSON.stringify(selectedOption) ? '#f1f1f1' : '#818181'}
              width={getResponsiveWidth(358)}
              disabled={JSON.stringify(selected) === JSON.stringify(selectedOption)}
              onPress={() => {
                set(selectedOption);
                toggler(false);
              }}
            />
          </View>
            :

            <View style={{marginBottom: getResponsiveHeight(0)}}/>
        }
      </SlideUp>
    </>
  );
};

const styles = StyleSheet.create({
  popup: {
    backgroundColor: '#171717',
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

export default ColorPicker;
