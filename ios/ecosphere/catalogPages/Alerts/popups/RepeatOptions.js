import React, { useContext, useEffect, useRef, useState } from 'react';
import { 
    Text, 
    TouchableOpacity, 
    View, 
    TextInput, 
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
  } from "react-native"
  import { useUniversalState } from '../../../../Context';
  import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
  import SlideUp from '../../../../universalComponents/SlideUp';
  
  import EcoCheck from '../../../assets/icons/EcoCheck.svg';
	import EcoBack from '../../../assets/icons/EcoBack.svg';
	import { useDispatch } from "react-redux";
	import {Picker} from '@react-native-picker/picker'
	import { RRule } from 'rrule';

  
  const RepeatOptions = ({useAlertHelpers}) => {
		const [showFrequency, setShowFrequency] = useState(false)
		const [showEvery, setShowEvery] = useState(false)

    const {
      deviceWidth,
      deviceHeight,
      getResponsiveWidth,
      getResponsiveHeight,
    } = useUniversalState()

  
    const {
			selectedEvery, setSelectedEvery,
			selectedFrequency, setSelectedFrequency,
			repeatRule,
			showRepeat, setShowRepeat,


			handleEditRule,
			handleRemoveKey,

    
    } = useAlertHelpers

		const [selectedDays, setSelectedDays] = useState([])
		const [selectedWeekOccurance, setSelectedWeekOccurance] = useState(null)
		const [selectedWeekDay, setSelectedWeekDay] = useState(null)
		const [selectedMonthDay, setSelectedMonthDay] = useState(null)
		const [selectedMonth, setSelectedMonth] = useState(null)
		const [selectedWeekNumber, setSelectedWeekNumber] = useState(null)
		const [selectedYearWeekDay, setSelectedYearWeekDay] = useState(null)
		const [showWeekOccurance, setShowWeekOccurance] = useState(false)
		const [showWeekDay, setShowWeekDay] = useState(false)
		const [showMonthDay, setShowMonthDay] = useState(false)
		const [showMonth, setShowMonth] = useState(false)
		const [showWeekNumber, setShowWeekNumber] = useState(false)
		const [showYearWeekDay, setShowYearWeekDay] = useState(false)
		const [customYearlyToggle, setCustomYearlyToggle] = useState(false)

		const dispatch = useDispatch()

		const days = {
			'Sunday': RRule.SU,
			'Monday': RRule.MO,
			'Tuesday': RRule.TU,
			'Wednesday': RRule.WE,
			'Thursday': RRule.TH,
			'Friday': RRule.FR,
			'Saturday': RRule.SA,
		}

		const weekOccurance = {
			1: "First",
			2: "Second",
			3: "Third",
			4: "Fourth",
			[-1]: "Last",
		}

		const months = [
			'January',
			'February',
			'March',
			'April',
			'May',
			'June',
			'July',
			'August',
			'September',
			'October',
			'November',
			'December',
		]

		const returnFrequency = () => {
			if (selectedFrequency === 'daily') {
					return 'day'
			} else if (selectedFrequency === 'weekly') {
					return 'week'
			} else if (selectedFrequency === 'monthly') {
					return 'month'
			} else if (selectedFrequency === 'yearly') {
					return 'year'
			} else if (selectedFrequency === 'none') {
					return null
			}
		}


		const returnSuffix = (i) => {
			if (i + 1 === 1) {
					return 'st'
			} else if (i + 1 === 2) {
					return 'nd'
			} else if (i + 1 === 3) {
					return 'rd'
			} else {
					return 'th'
			}
    }

  
    return (
    <View
      style={{
        zIndex: 101,
				marginTop: getResponsiveHeight(20),
      }}
    >
        <View
          style={{
            //paddingHorizontal: getResponsiveWidth(16),
          }}
        >
					<View style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'space-between',
					}}>
							<View style={{
									flexDirection: 'column',
									width: getResponsiveWidth(171),
							}}>
									<Text style={{
											fontSize: getResponsiveHeight(12.5),
											fontFamily: 'Poppins-Regular',
											color: '#ededed',
											marginBottom: getResponsiveHeight(16),
									}}>
											Frequency
									</Text>
									<TouchableOpacity 
											onPress={() => {
													setShowFrequency(!showFrequency);
													setShowMonthDay(false);
													setShowWeekDay(false);
													setShowWeekOccurance(false);
													setShowMonth(false);
													setShowYearWeekDay(false);
													setShowWeekNumber(false);
											}}
											style={{
													flexDirection: 'row',
													alignItems: 'center',
													justifyContent: 'space-between',
													paddingBottom: getResponsiveHeight(8),
													borderBottomWidth: 1,
													borderBottomColor: '#717171',
											}}
									>
											<Text style={{
													fontSize: getResponsiveHeight(14),
													fontFamily: 'Poppins-Regular',
													color: '#cccccc',
											}}>

													{selectedFrequency && selectedFrequency !== null ? selectedFrequency.charAt(0).toUpperCase() + selectedFrequency.slice(1) : 'None'}
											</Text>
											<EcoBack 
												transform={[{rotate: '270deg'}]}
												height= {getResponsiveHeight(15)}
												width= {getResponsiveWidth(15)}
											/>
									</TouchableOpacity>
							</View>

							{selectedFrequency!== 'none' && selectedFrequency !== null && selectedFrequency ? 
								<View style={{
										flexDirection: 'column',
										width: getResponsiveWidth(171),
								}}>
										<Text style={{
												fontSize: getResponsiveHeight(12.5),
												fontFamily: 'Poppins-Regular',
												color: '#ededed',
												marginBottom: getResponsiveHeight(16),
										}}>
												Every
										</Text>
										<TouchableOpacity 
												onPress={() => {
														setShowEvery(!showEvery);
														setShowMonthDay(false);
														setShowWeekDay(false);
														setShowWeekOccurance(false);
														setShowMonth(false);
														setShowYearWeekDay(false);
														setShowWeekNumber(false);
												}}
												style={{
														flexDirection: 'row',
														alignItems: 'center',
														justifyContent: 'space-between',
														paddingBottom: getResponsiveHeight(8),
														borderBottomWidth: 1,
														borderBottomColor: '#717171',
												}}
												disabled={selectedFrequency === 'none' || selectedFrequency === null}
										>
												<Text style={{
														fontSize: getResponsiveHeight(14),
														fontFamily: 'Poppins-Regular',
														color: '#cccccc',
												}}>
														{selectedEvery > 0 && selectedFrequency!== 'none' && selectedFrequency !== null && selectedFrequency ? `${selectedEvery} ${returnFrequency()}${selectedEvery === 1 ? "" : "s"}` : "None"}
												</Text>
												<EcoBack 
													transform={[{rotate: '270deg'}]}
													height= {getResponsiveHeight(15)}
													width= {getResponsiveWidth(15)}
												/>
										</TouchableOpacity>
								</View>
								: null
							}
					</View>
                    
        </View>

                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        height: showEvery || showFrequency ? getResponsiveHeight(200) : 0,
                    }}
                >
                
                {showFrequency &&
                    <Picker
                        selectedValue={selectedFrequency}
                        onValueChange={(itemValue, itemIndex) =>{
                            setSelectedFrequency(itemValue);
														if (itemValue === null) {
															setSelectedEvery(0);
															setShowEvery(false)
														} else {
															handleEditRule("freq", RRule[itemValue.toUpperCase()]);
														}
                            //handleEditRule("freq", RRule[itemValue.toUpperCase()]);
                            //setShowFrequency(false);
                            //setShowEvery(false);
                        }}
                        itemStyle={{
                            fontSize: getResponsiveHeight(14),
                            fontFamily: 'Poppins-Regular',
                            color: '#cccccc',
                        }}
                        style={{
                            width: getResponsiveWidth(171),
                            position: 'absolute',
                            left: getResponsiveWidth(16),
                        }}
                    >
												<Picker.Item label={"None"} value={null} />
                        <Picker.Item label={"Daily"} value={"daily"} />
                        <Picker.Item label={"Weekly"} value={"weekly"} />
                        <Picker.Item label={"Monthly"} value={"monthly"} />
                        <Picker.Item label={"Yearly"} value={"yearly"} />
                    </Picker>
                }

                {showEvery  ?
                    <Picker
                        selectedValue={selectedEvery}
                        onValueChange={(itemValue, itemIndex) =>{
                            setSelectedEvery(itemValue);
                            handleEditRule("interval", parseInt(itemValue));
                        }}
                        itemStyle={{
                            fontSize: getResponsiveHeight(14),
                            fontFamily: 'Poppins-Regular',
                            color: '#cccccc',
                        }}
                        style={{
                            width: getResponsiveWidth(171),
                            position: 'absolute',
                            right: getResponsiveWidth(16),
                        }}
                    >
                        {
                            selectedFrequency === "daily" && Array(365).fill().map((_, i) => {
                                return (
                                    <Picker.Item label={`${i + 1} day${i === 0 ? "" : "s"}`} value={i + 1} key={i} />
                                )
                            })
                        }
                        {
                            selectedFrequency === "weekly" && Array(52).fill().map((_, i) => {
                                return (
                                    <Picker.Item label={`${i + 1} week${i === 0 ? "" : "s"}`} value={i + 1} key={i} />
                                )
                            })
                        }
                        {
                            selectedFrequency === "monthly" && Array(12).fill().map((_, i) => {
                                return (
                                    <Picker.Item label={`${i + 1} month${i === 0 ? "" : "s"}`} value={i + 1} key={i} />
                                )
                            })
                        }
                        {
                            selectedFrequency === "yearly" && Array(10).fill().map((_, i) => {
                                return (
                                    <Picker.Item label={`${i + 1} year${i === 0 ? "" : "s"}`} value={i + 1} key={i} />
                                )
                            })
                        }
                    </Picker>
									: null
                }
                </View>

                {
                    selectedFrequency === 'weekly' && <View 
                        style={{
                            flexDirection: 'column',
                            //paddingHorizontal: getResponsiveWidth(16),
                            //marginBottom: getResponsiveHeight(40),
														marginTop: getResponsiveHeight(20),
                        }}
                    >
                        <Text style={{
                            fontSize: getResponsiveHeight(12.5),
                            fontFamily: 'Poppins-Medium',
                            color: '#ededed',
                            marginBottom: getResponsiveHeight(16),
                        }}>
                            Day of the week
                        </Text>
                        {
                            Object.keys(days).map((day, index) => {
                                const isSelected = selectedDays.includes(day)
                                return (
                                    <TouchableOpacity
                                        onPress={() => {
                                            handleEditRule("byweekday", days[day]);
                                            isSelected ? setSelectedDays(selectedDays.filter(d => d !== day)) : setSelectedDays([...selectedDays, day])
                                        }}
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            paddingVertical: getResponsiveHeight(8),
                                            borderWidth: 1,
                                            borderColor: '#5d5d5d',
                                            paddingHorizontal: getResponsiveWidth(12),
                                            marginBottom: getResponsiveHeight(8),
                                        }}
                                    >
                                        <Text style={{
                                            fontSize: getResponsiveHeight(13),
                                            fontFamily: 'Poppins-Regular',
                                            color: '#f1f1f1',
                                        }}>
                                            {day}
                                        </Text>
                                        {isSelected && <EcoCheck stroke={"#93DDFF"} height={16} width={16}/>}
                                    </TouchableOpacity>)

                            })
                        }
                    </View>
                }
                {
                    selectedFrequency === 'monthly' && <>
                        <View style={{
                            flexDirection: 'column',
                            width: getResponsiveWidth(357),
                            //marginLeft: getResponsiveWidth(16),
                            marginBottom: getResponsiveHeight(24),
														marginTop: getResponsiveHeight(20),
                        }}>
                            <Text style={{
                                fontSize: getResponsiveHeight(12.5),
                                fontFamily: 'Poppins-Regular',
                                color: selectedMonthDay ? '#ededed' : '#717171',
                                marginBottom: getResponsiveHeight(16),
                            }}>
                                Day
                            </Text>
                            <TouchableOpacity 
                                onPress={() => {
                                    setShowMonthDay(!showMonthDay); 
                                    setShowWeekDay(false); setShowWeekOccurance(false);
                                    setShowFrequency(false);
                                    setShowEvery(false);
                                }}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    paddingBottom: getResponsiveHeight(8),
                                    borderBottomWidth: 1,
                                    borderBottomColor: '#717171',
                                }}
                            >
                                <Text style={{
                                    fontSize: getResponsiveHeight(14),
                                    fontFamily: 'Poppins-Regular',
                                    color: selectedMonthDay ? '#cccccc' : '#717171',
                                }}>
                                    {`${!selectedMonthDay ? "4" : selectedMonthDay}${returnSuffix(parseInt(selectedMonthDay) - 1)}`}
                                </Text>
                                {selectedMonthDay && <EcoCheck stroke={"#93DDFF"} height={16} width={16}/>}
                            </TouchableOpacity>
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                height: showMonthDay ? getResponsiveHeight(200) : 0,
                            }}
                        >
                            {showMonthDay &&
                                <Picker
                                    selectedValue={selectedMonthDay}
                                    onValueChange={(itemValue, itemIndex) =>{
                                        setSelectedMonthDay(itemValue);
                                        setSelectedWeekDay(null);
                                        setSelectedWeekOccurance(null);
                                        handleRemoveKey("byweekday");
                                        handleRemoveKey("bysetpos");
                                        handleEditRule("bymonthday", parseInt(itemValue));
                                    }}
                                    itemStyle={{
                                        fontSize: getResponsiveHeight(14),
                                        fontFamily: 'Poppins-Regular',
                                        color: '#cccccc',
                                    }}
                                    style={{
                                        width: getResponsiveWidth(357),
                                        position: 'absolute',
                                        right: getResponsiveWidth(16),
                                    }}
                                >
                                    {
                                        Array(31).fill().map((_, i) => {
                                            return (
                                                <Picker.Item label={`${i + 1}${returnSuffix(i)}`} value={i + 1} key={i} />
                                            )
                                        })
                                    }
                                </Picker>
                            }
                        </View>
                        <View style={{
                            flexDirection: 'column',
                            width: getResponsiveWidth(357),
                            //marginLeft: getResponsiveWidth(16),
                            //marginBottom: showWeekDay || showWeekOccurance ? 0 : getResponsiveHeight(60),
                        }}>
                            <Text style={{
                                fontSize: getResponsiveHeight(12.5),
                                fontFamily: 'Poppins-Regular',
                                color: selectedWeekDay || selectedWeekOccurance ? '#ededed' : '#717171',
                                marginBottom: getResponsiveHeight(16),
                            }}>
                                On the ...
                            </Text>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                }}
                            >
                                <TouchableOpacity 
                                    onPress={() => {
                                        setShowWeekOccurance(!showWeekOccurance); 
                                        setShowMonthDay(false);
                                        setShowFrequency(false);
                                        setShowEvery(false);
                                    }}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        paddingBottom: getResponsiveHeight(8),
                                        borderBottomWidth: 1,
                                        borderBottomColor: '#717171',
                                        width: getResponsiveWidth(171),
                                    }}
                                >
                                    <Text style={{
                                        fontSize: getResponsiveHeight(14),
                                        fontFamily: 'Poppins-Regular',
                                        color: selectedWeekOccurance ? '#cccccc' : '#717171',
                                    }}>
                                        {selectedWeekOccurance ? weekOccurance[selectedWeekOccurance] : "None"}
                                    </Text>
                                    {selectedWeekOccurance && <EcoCheck stroke={"#93DDFF"} height={16} width={16}/>}
                                </TouchableOpacity>
                                <TouchableOpacity 
                                    onPress={() => {
                                        setShowWeekDay(!showWeekDay); 
                                        setShowMonthDay(false);
                                        setShowFrequency(false);
                                        setShowEvery(false);
                                    }}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        paddingBottom: getResponsiveHeight(8),
                                        borderBottomWidth: 1,
                                        borderBottomColor: '#717171',
                                        width: getResponsiveWidth(171),
                                        marginLeft: getResponsiveWidth(15),
                                    }}
                                >
                                    <Text style={{
                                        fontSize: getResponsiveHeight(14),
                                        fontFamily: 'Poppins-Regular',
                                        color: selectedWeekDay ? '#cccccc' : '#717171',
                                    }}>
                                        {selectedWeekDay ? selectedWeekDay : "Sunday"}
                                    </Text>
                                    {selectedWeekDay && <EcoCheck stroke={"#93DDFF"} height={16} width={16}/>}
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                height: showWeekDay || showWeekOccurance ? getResponsiveHeight(200) : 0,
                            }}
                        >
                        
                        {showWeekOccurance &&
                            <Picker
                                selectedValue={selectedWeekOccurance}
                                onValueChange={(itemValue, itemIndex) =>{
                                    setSelectedWeekOccurance(itemValue);
                                    setSelectedMonthDay(null);
                                    handleRemoveKey("bymonthday");
                                    handleEditRule("bysetpos", parseInt(itemValue));
                                }}
                                itemStyle={{
                                    fontSize: getResponsiveHeight(14),
                                    fontFamily: 'Poppins-Regular',
                                    color: '#cccccc',
                                }}
                                style={{
                                    width: getResponsiveWidth(171),
                                    position: 'absolute',
                                    left: getResponsiveWidth(16),
                                }}
                            >
                                <Picker.Item label={"First"} value={1} />
                                <Picker.Item label={"Second"} value={2} />
                                <Picker.Item label={"Third"} value={3} />
                                <Picker.Item label={"Fourth"} value={4} />
                                <Picker.Item label={"Last"} value={-1} />
                            </Picker>
                        }

                        {showWeekDay &&
                            <Picker
                                selectedValue={selectedWeekDay}
                                onValueChange={(itemValue, itemIndex) =>{
                                    setSelectedWeekDay(itemValue);
                                    setSelectedMonthDay(null);
                                    handleRemoveKey("bymonthday");
                                    handleEditRule("byweekday", [RRule[days[itemValue]]]);
                                }}
                                itemStyle={{
                                    fontSize: getResponsiveHeight(14),
                                    fontFamily: 'Poppins-Regular',
                                    color: '#cccccc',
                                }}
                                style={{
                                    width: getResponsiveWidth(171),
                                    position: 'absolute',
                                    right: getResponsiveWidth(16),
                                }}
                            >
                                {
                                    Object.keys(days).map((day, index) => {
                                        return (
                                            <Picker.Item label={`${day}`} value={day} key={index} />
                                        )
                                    })
                                }
                            </Picker>
                        }
                        </View>
                    </>
                }
                
                {
                    selectedFrequency === 'yearly' && <>
                        <View style={{
                            flexDirection: 'column',
                            width: getResponsiveWidth(357),
                            //marginLeft: getResponsiveWidth(16),
                            //marginBottom: getResponsiveHeight(24)
														marginTop: getResponsiveHeight(20),
                        }}>
                            <Text style={{
                                fontSize: getResponsiveHeight(12.5),
                                fontFamily: 'Poppins-Regular',
                                color: selectedMonth ? '#ededed' : '#717171',
                                marginBottom: getResponsiveHeight(16),
                            }}>
                                Month to occur
                            </Text>
                            <TouchableOpacity 
                                onPress={() => {
                                    setShowMonth(!showMonth); 
                                    setShowYearWeekDay(false); setShowWeekNumber(false);
                                    setShowFrequency(false);
                                    setShowEvery(false);
                                }}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    paddingBottom: getResponsiveHeight(8),
                                    borderBottomWidth: 1,
                                    borderBottomColor: '#717171',
                                }}
                            >
                                <Text style={{
                                    fontSize: getResponsiveHeight(14),
                                    fontFamily: 'Poppins-Regular',
                                    color: selectedMonth ? '#cccccc' : '#717171',
                                }}>
                                    {`${!selectedMonth ? "Month" : months[selectedMonth - 1]}`}
                                </Text>
                                {selectedMonth && <EcoCheck stroke={"#93DDFF"} height={16} width={16}/>}
                            </TouchableOpacity>
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                height: showMonth ? getResponsiveHeight(200) : 0,
                            }}
                        >
                            {showMonth &&
                                <Picker
                                    selectedValue={selectedMonth}
                                    onValueChange={(itemValue, itemIndex) =>{
                                        setSelectedMonth(itemValue);
                                        handleEditRule("bymonth", parseInt(itemValue));
                                    }}
                                    itemStyle={{
                                        fontSize: getResponsiveHeight(14),
                                        fontFamily: 'Poppins-Regular',
                                        color: '#cccccc',
                                    }}
                                    style={{
                                        width: getResponsiveWidth(357),
                                        position: 'absolute',
                                        right: getResponsiveWidth(16),
                                    }}
                                >
                                    {
                                        months.map((month, index) => {
                                            return (
                                                <Picker.Item label={month} value={index + 1} key={index} />
                                            )
                                        })
                                    }
                                </Picker>
                            }
                        </View>
                        <View style={{
                            flexDirection: 'column',
                            width: getResponsiveWidth(357),
														marginTop: getResponsiveHeight(20),
                            //marginLeft: getResponsiveWidth(16),
                            //marginBottom: showWeekNumber || showYearWeekDay ? 0 : getResponsiveHeight(60),
                        }}>
                            {selectedMonth &&
                            <View style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                            }}>
                                <Text style={{
                                    fontSize: getResponsiveHeight(12.5),
                                    fontFamily: 'Poppins-Regular',
                                    color: showWeekNumber || (showYearWeekDay || customYearlyToggle)  ? '#ededed' : '#717171',
                                    marginBottom: getResponsiveHeight(16),
                                }}>
                                    Day of the week (optional)
                                </Text>
                                <TouchableOpacity
                                    onPress={() => {
                                        setCustomYearlyToggle(!customYearlyToggle);
                                        setShowWeekNumber(false);
                                        setShowYearWeekDay(false);
                                        setSelectedYearWeekDay(null);
                                        setSelectedWeekNumber(null);
                                    }}
                                    style={{
                                        height: getResponsiveHeight(16),
                                        width: getResponsiveWidth(28),
                                        backgroundColor: customYearlyToggle ? '#7da632' : '#171717',
                                        borderWidth: customYearlyToggle ? 0 : 2,
                                        borderColor: customYearlyToggle ? '#F1F1F1' : '#717171',
                                        borderRadius: 25,
                                        justifyContent: 'center',
                                        alignItems: customYearlyToggle ? 'flex-end' : 'flex-start',
                                        paddingHorizontal: getResponsiveWidth(2),
                                    }}
                                >
                                    <View
                                        style={{
                                            height: getResponsiveHeight(8),
                                            width: getResponsiveWidth(8),
                                            backgroundColor: customYearlyToggle ? '#F1F1F1' : '#171717',
                                            borderWidth: 2,
                                            borderColor: customYearlyToggle ? '#F1F1F1' : '#717171',
                                            borderRadius: 25,
                                        }}
                                    />
                                </TouchableOpacity>
                            </View>
                            }
                            {customYearlyToggle && selectedMonth &&	
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                    }}
                                >
                                    <TouchableOpacity 
                                        disabled={!selectedMonth}
                                        onPress={() => {
                                            setShowWeekNumber(!showWeekNumber); 
                                            setShowMonth(false);
                                            setShowFrequency(false);
                                            setShowEvery(false);
                                        }}
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            paddingBottom: getResponsiveHeight(8),
                                            borderBottomWidth: 1,
                                            borderBottomColor: '#717171',
                                            width: getResponsiveWidth(171),
                                        }}
                                    >
                                        <Text style={{
                                            fontSize: getResponsiveHeight(14),
                                            fontFamily: 'Poppins-Regular',
                                            color: selectedWeekNumber ? '#cccccc' : '#717171',
                                        }}>
                                            {selectedWeekNumber ? weekOccurance[selectedWeekNumber] : "Week Number"}
                                        </Text>
                                        {selectedWeekNumber && <EcoCheck stroke={"#93DDFF"} height={16} width={16}/>}
                                    </TouchableOpacity>
                                    <TouchableOpacity 
                                        disabled={!selectedMonth}
                                        onPress={() => {
                                            setShowYearWeekDay(!showYearWeekDay); 
                                            setShowMonth(false);
                                            setShowFrequency(false);
                                            setShowEvery(false);
                                        }}
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            paddingBottom: getResponsiveHeight(8),
                                            borderBottomWidth: 1,
                                            borderBottomColor: '#717171',
                                            width: getResponsiveWidth(171),
                                            marginLeft: getResponsiveWidth(15),
                                        }}
                                    >
                                        <Text style={{
                                            fontSize: getResponsiveHeight(14),
                                            fontFamily: 'Poppins-Regular',
                                            color: selectedYearWeekDay ? '#cccccc' : '#717171',
                                        }}>
                                            {selectedYearWeekDay ? selectedYearWeekDay : "Day"}
                                        </Text>
                                        {selectedYearWeekDay && <EcoCheck stroke={"#93DDFF"} height={16} width={16} />}
                                    </TouchableOpacity>
                                </View>
                            }
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                height: showWeekNumber || showYearWeekDay? getResponsiveHeight(200) : 0,
                            }}
                        >
                        
                        {showWeekNumber &&
                            <Picker
                                selectedValue={selectedWeekNumber}
                                onValueChange={(itemValue, itemIndex) =>{
                                    setSelectedWeekNumber(itemValue);
                                    handleEditRule("bysetpos", parseInt(itemValue));
                                }}
                                itemStyle={{
                                    fontSize: getResponsiveHeight(14),
                                    fontFamily: 'Poppins-Regular',
                                    color: '#cccccc',
                                }}
                                style={{
                                    width: getResponsiveWidth(171),
                                    position: 'absolute',
                                    left: getResponsiveWidth(16),
                                }}
                            >
                                <Picker.Item label={"First"} value={1} />
                                <Picker.Item label={"Second"} value={2} />
                                <Picker.Item label={"Third"} value={3} />
                                <Picker.Item label={"Fourth"} value={4} />
                                <Picker.Item label={"Last"} value={-1} />
                            </Picker>
                        }

                        {showYearWeekDay &&
                            <Picker
                                selectedValue={selectedYearWeekDay}
                                onValueChange={(itemValue, itemIndex) =>{
                                    setSelectedYearWeekDay(itemValue);
                                    handleEditRule("byweekday", [RRule[days[itemValue]]]);
                                }}
                                itemStyle={{
                                    fontSize: getResponsiveHeight(14),
                                    fontFamily: 'Poppins-Regular',
                                    color: '#cccccc',
                                }}
                                style={{
                                    width: getResponsiveWidth(171),
                                    position: 'absolute',
                                    right: getResponsiveWidth(16),
                                }}
                            >
                                {
                                    Object.keys(days).map((day, index) => {
                                        return (
                                            <Picker.Item label={`${day}`} value={day} key={index} />
                                        )
                                    })
                                }
                            </Picker>
                        }
                        </View>
                    </>
                }
        </View>
  
    )
  }
  
  export default RepeatOptions