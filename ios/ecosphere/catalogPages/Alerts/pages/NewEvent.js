import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput, Keyboard } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import EcoPin from '../../../assets/icons/EcoPin.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import DataCenterExpanded from './DataCenterExpanded';
import DataCenterCalendar from './DataCenterCalendar';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceEventTitle, replaceEventAllDay, replaceEventDateStart, replaceEventDateEnd, replaceEventTimeStart, replaceEventTimeEnd, replaceEventReminder, replaceEventGuests, replaceEventDescription, replaceEventLocation, replaceEventColor, } from '../../../slices/projectRenderSlice';
import CalendarPicker from "react-native-calendar-picker";
import DateTimePicker from '@react-native-community/datetimepicker';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import RepeatOptions from '../popups/RepeatOptions';



const NewEvent = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		timeConverter,
  } = useUniversalState();

	const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
		showInvite, setShowInvite,
		showLocation, setShowLocation,
		showColorPicker, setShowColorPicker,
		showReminder, setShowReminder,
		showDateStartPicker, setShowDateStartPicker,
		showDateEndPicker, setShowDateEndPicker,
		showTimeStartPicker, setShowTimeStartPicker,
		showTimeEndPicker, setShowTimeEndPicker,
		selectedStartTime, setSelectedStartTime,
		selectedEndTime, setSelectedEndTime,
		formattedStartTime, setFormattedStartTime,
		formattedEndTime, setFormattedEndTime,
		showRepeat, setShowRepeat,
		selectedEvery, setSelectedEvery,
		selectedFrequency, setSelectedFrequency,
		showLeaveNewEvent, setShowLeaveNewEvent,
		repeatRule,
		eventTitle,
		eventLocation,
		eventDescription,
		eventGuests,
		eventReminder,
		eventTimeStart,
		eventTimeEnd,
		eventDateStart,
		eventDateEnd,
		eventAllDay,
		eventColor,



		handleCreateEvent,
		handleSetStartDate,
		handleSetEndDate,
		handleSetStartTime,
		handleSetEndTime,
		handleClearEventForm,



  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
    <KeyboardAvoidingView 
		behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
		keyboardVerticalOffset={getResponsiveHeight(-100)	}
		style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 20,
			position: 'absolute',
			paddingHorizontal: getResponsiveWidth(16),
		}}>

			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				justifyContent: 'space-between',
				marginTop: getResponsiveHeight(48),
			}}>
				{console.log(
					eventReminder.length > 0,
					eventReminder
				)}
				<TouchableOpacity
					onPress={() => {
						if (
							eventTitle || 
							eventLocation || 
							eventDescription || 
							eventGuests.length > 0 || 
							(Object.keys(eventColor).length > 0)|| 
							(Object.keys(eventReminder).length > 0 && eventReminder.value !== null) || 
							eventTimeEnd || 
							eventTimeStart || 
							eventDateEnd || 
							eventDateStart ||
							selectedFrequency ||
							Object.keys(repeatRule).length > 0 
					) {
							Keyboard.dismiss();
							setShowLeaveNewEvent(true);
						} else {
								setShowNewEvent(false);
								handleClearEventForm();
						}
					}}
				>
					<Text style={{
						fontSize: getResponsiveHeight(12),
						color: '#cccccc',
						fontFamily: 'Poppins-Regular',
					}}>
						Cancel
					</Text>
				</TouchableOpacity>
				<Text style={{
					fontSize: getResponsiveHeight(13.5),
					color: '#f1f1f1',
					fontFamily: 'Poppins-SemiBold',
				}}>
					New Event
				</Text>
				<TouchableOpacity
					onPress={() => {
						handleCreateEvent();
					}}
				>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						color: '#76B1CC',
						fontFamily: 'Poppins-SemiBold',
					}}>
						Create
					</Text>
				</TouchableOpacity>
			</View>

			<ScrollView 
			style={{
				height: getResponsiveHeight(776),
				marginTop: getResponsiveHeight(8),
			}}>
				<Pressable>
					<View style={{
						marginTop: getResponsiveHeight(24),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Event Title *
						</Text>
						<TextInput 
							placeholder='Enter event title'
							placeholderTextColor= '#cccccc'
							value = {eventTitle}
							onChangeText={(text) => dispatch(replaceEventTitle(text))}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(8),
								fontFamily: 'Poppins-Regular',
								fontSize: getResponsiveHeight(14),
								color: '#f1f1f1',
							}}
							keyboardAppearance="dark"
						/>
					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(16),
						}}>
							Timeframe *
						</Text>
						<View style={{
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
						}}>
							<Text style={{
								fontSize: getResponsiveHeight(13.5),
								color: '#cccccc',
								fontFamily: 'Poppins-Regular',
							}}>
								All Day
							</Text>
							<TouchableOpacity
								onPress={() => dispatch(replaceEventAllDay(!eventAllDay))}
								style={{
									height: getResponsiveHeight(14),
									width: getResponsiveWidth(26),
									backgroundColor: eventAllDay ? '#76B1CC' : '#1E1E1E',
									borderWidth: eventAllDay ? 0 : 2,
									borderColor: '#F1F1F1',
									borderRadius: 25,
									justifyContent: 'center',
									alignItems: eventAllDay ? 'flex-end' : 'flex-start',
									paddingHorizontal: getResponsiveWidth(2),
								}}
							>
								<View
									style={{
										height: getResponsiveHeight(7),
										width: getResponsiveWidth(7),
										backgroundColor: eventAllDay ? '#F1F1F1' : '#1E1E1E',
										borderWidth: 1.5,
										borderColor: '#F1F1F1',
										borderRadius: 25,
									}}
								/>
							</TouchableOpacity>
						</View>

						<View style={{
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
							marginTop: getResponsiveHeight(20),
						}}>
							<TouchableOpacity 
								onPress={() => {
									setShowDateStartPicker(!showDateStartPicker);
									setShowTimeStartPicker(false);
									setShowDateEndPicker(false);
									setShowTimeEndPicker(false);
								}}
								style={{
									borderBottomColor: '#717171',
									borderBottomWidth: 1,
									paddingBottom: getResponsiveHeight(8),
									width: eventAllDay===false ? getResponsiveWidth(265) : getResponsiveWidth(358),
									alignItems: 'flex-start'
							}}>
								<Text style={{
									fontSize: getResponsiveHeight(14),
									color: eventDateStart ? '#f1f1f1' : '#cccccc',
									fontFamily: eventDateStart ? 'Poppins-Regular' : 'Poppins-Italic',
								}}>
									{eventDateStart ? timeConverter(eventDateStart).date : 'Start Date'}
								</Text>
							</TouchableOpacity>

							{eventAllDay===false &&
								<TouchableOpacity 
									onPress={() => {
										setShowTimeStartPicker(!showTimeStartPicker);
										setShowDateStartPicker(false);
										setShowDateEndPicker(false);
										setShowTimeEndPicker(false);
									}}
									style={{
										borderBottomColor: '#717171',
										borderBottomWidth: 1,
										paddingBottom: getResponsiveHeight(8),
										width: getResponsiveWidth(77), 
										alignItems: 'center'
								}}>
									<Text style={{
										fontSize: getResponsiveHeight(14),
										color: eventTimeStart ? '#f1f1f1' : '#cccccc',
										fontFamily: eventTimeStart ? 'Poppins-Regular' : 'Poppins-Italic',
									}}>
										{eventTimeStart ? formattedStartTime : 'Time'}
									</Text>
								</TouchableOpacity>
							}
						</View>

						{showDateStartPicker && (
							<View style={{
								alignItems: 'center',
								marginTop: getResponsiveHeight(20),
							}}>
								<CalendarPicker
									onDateChange={handleSetStartDate}
									textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13), paddingHorizontal: getResponsiveWidth(8), }}
									selectedDayStyle={{ backgroundColor: '#76b1cc' }}
									selectedDayTextStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13) }}
									monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(13) }}
									yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(13) }}
									todayBackgroundColor='#1e1e1e'
									todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(12) }}
									style={{
										paddingHorizontal: getResponsiveWidth(16),
										width: '90%'
									}}
								/>
							</View>
						)}

						{showTimeStartPicker && (
							<View style={{
								alignItems: 'center',
								marginTop: getResponsiveHeight(20),
							}}>
								<DateTimePicker
									mode='time'
									value={selectedStartTime}
									textColor='#f1f1f1'
									themeVariant='dark'
									display='spinner'
									minuteInterval={1}
									onChange={handleSetStartTime}
								/>
							</View>
						)}

						<View style={{
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
							marginTop: getResponsiveHeight(20),
						}}>
							<TouchableOpacity 
								onPress={() => {
									setShowDateEndPicker(!showDateEndPicker);
									setShowTimeEndPicker(false);
									setShowDateStartPicker(false);
									setShowTimeStartPicker(false);
								}}
								style={{
									borderBottomColor: '#717171',
									borderBottomWidth: 1,
									paddingBottom: getResponsiveHeight(8),
									width: eventAllDay===false ? getResponsiveWidth(265) : getResponsiveWidth(358),
									alignItems: 'flex-start'
							}}>
								<Text style={{
									fontSize: getResponsiveHeight(14),
									color: eventDateEnd===null ? '#cccccc' : (eventDateEnd < eventDateStart)? '#CF6679' : (eventDateEnd ? '#f1f1f1' : '#cccccc'),
									fontFamily: eventDateEnd===null ? 'Poppins-Italic' :(eventDateEnd < eventDateStart) ? 'Poppins-Medium' : (eventDateEnd ? 'Poppins-Regular' : 'Poppins-Italic'),
								}}>
									{eventDateEnd ? timeConverter(eventDateEnd).date : 'End Date'}
								</Text>
							</TouchableOpacity>


							{eventAllDay===false &&
								<TouchableOpacity 
									onPress={() => {
										setShowTimeEndPicker(!showTimeEndPicker);
										setShowDateEndPicker(false);
										setShowDateStartPicker(false);
										setShowTimeStartPicker(false);
									}}
									style={{
										borderBottomColor: '#717171',
										borderBottomWidth: 1,
										paddingBottom: getResponsiveHeight(8),
										width: getResponsiveWidth(77), 
										alignItems: 'center'
								}}>
									<Text style={{
										fontSize: getResponsiveHeight(14),
										color: eventTimeEnd===null ? '#cccccc' : (eventTimeEnd < eventTimeStart) ? '#CF6679' : (eventTimeEnd ? '#f1f1f1' : '#cccccc'),
										fontFamily: eventTimeEnd===null ? 'Poppins-Italic' : (eventTimeEnd < eventTimeStart) ? 'Poppins-Medium' : (eventTimeEnd ? 'Poppins-Regular' : 'Poppins-Italic'),
									}}>
										{eventTimeEnd ? formattedEndTime : 'Time'}
									</Text>
								</TouchableOpacity>
							}
						</View>

						{showDateEndPicker && (
							<View style={{
								alignItems: 'center',
								marginTop: getResponsiveHeight(20),
							}}>
								<CalendarPicker
									onDateChange={handleSetEndDate}
									textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13), paddingHorizontal: getResponsiveWidth(8), }}
									selectedDayStyle={{ backgroundColor: '#76b1cc' }}
									selectedDayTextStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13) }}
									monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(13) }}
									yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(13) }}
									todayBackgroundColor='#1e1e1e'
									todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(12) }}
									style={{
										paddingHorizontal: getResponsiveWidth(16),
										width: '90%'
									}}
								/>
							</View>
						)}

						{showTimeEndPicker && (
							<View style={{
								alignItems: 'center',
								marginTop: getResponsiveHeight(20),
							}}>
								<DateTimePicker
									mode='time'
									value={selectedEndTime}
									textColor='#f1f1f1'
									themeVariant='dark'
									display='spinner'
									minuteInterval={1}
									onChange={handleSetEndTime}
								/>
							</View>
						)}
						
					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Repeat
						</Text>
						<TouchableOpacity
							onPress = {() => setShowRepeat(!showRepeat)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(10),
								flexDirection: 'row',
								justifyContent: 'space-between',
								alignItems: 'center',
							}}
						>
							<Text style={{
								fontSize: getResponsiveHeight(14),
								color: selectedFrequency && selectedFrequency!==null ? '#f1f1f1' : '#cccccc',
								fontFamily: selectedFrequency && selectedFrequency!==null ? 'Poppins-Regular' : 'Poppins-Italic',
							}}>
								{(selectedFrequency && selectedFrequency!==null) ? selectedFrequency.charAt(0).toUpperCase() + selectedFrequency.slice(1) : 'None'}
							</Text>
							<EcoBack 
								transform={[{rotate: '270deg'}]}
								height= {getResponsiveHeight(15)}
								width= {getResponsiveWidth(15)}
							/>
						</TouchableOpacity>

						{showRepeat &&
							<RepeatOptions useAlertHelpers={useAlertHelpers} />
						}

					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Remind me
						</Text>
						<TouchableOpacity
							onPress = {() => setShowReminder(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(10),
								flexDirection: 'row',
								justifyContent: 'space-between',
								alignItems: 'center',
							}}
						>
							<Text style={{
								fontSize: getResponsiveHeight(14),
								color: eventReminder.label ? '#f1f1f1' : '#cccccc',
								fontFamily: eventReminder.label ? 'Poppins-Regular' : 'Poppins-Italic',
							}}>
								{eventReminder.label ? eventReminder.label : 'None'}
							</Text>
							<EcoBack 
								transform={[{rotate: '270deg'}]}
								height= {getResponsiveHeight(15)}
								width= {getResponsiveWidth(15)}
							/>
						</TouchableOpacity>
					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Invite
						</Text>
						<TouchableOpacity
							onPress = {() => setShowInvite(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(10),
								flexDirection: 'row',
								flexWrap: 'wrap',
							}}
						>
							{eventGuests.length > 0 ?
								eventGuests.map((guest, index) => {
									if (index !== eventGuests.length - 1) {
										return (
											<Text 
											key={index}
											style={{
												fontSize: getResponsiveHeight(14),
												color: '#f1f1f1',
												fontFamily: 'Poppins-Regular',
											}}>
												{guest.name}, {' '}
											</Text>
										)
									} else {
										return (
											<Text 
												key={index}
												style={{
													fontSize: getResponsiveHeight(14),
													color: '#f1f1f1',
													fontFamily: 'Poppins-Regular',
												}}>
												{guest.name}
											</Text>
										)
									}
								})
								:
								<Text style={{
									fontSize: getResponsiveHeight(14),
									color: '#cccccc',
									fontFamily: 'Poppins-Italic',
								}}>
									Add guests
								</Text>
							}
						</TouchableOpacity>
					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Location
						</Text>
						<TouchableOpacity
							onPress = {() => setShowLocation(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(10),
								flexDirection: 'row',
								justifyContent: 'space-between',
								alignItems: 'center',
							}}
						>
							{eventLocation ?
								<Text style={{
									fontSize: getResponsiveHeight(14),
									color: '#f1f1f1',
									fontFamily: 'Poppins-Regular',
								}}>
									{eventLocation}
								</Text>
								:
								<Text style={{
									fontSize: getResponsiveHeight(14),
									color: '#cccccc',
									fontFamily: 'Poppins-Italic',
								}}>
									Add location
								</Text>
							}
							<EcoPin />
						</TouchableOpacity>
					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Color
						</Text>
						<TouchableOpacity
							onPress = {() => setShowColorPicker(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(10),
								flexDirection: 'row',
								justifyContent: 'space-between',
								alignItems: 'center',
							}}
						>
							<View style={{
								flexDirection: 'row',
								alignItems: 'center',
							}}>
								<View style={{
									height: getResponsiveHeight(22),
									width: getResponsiveWidth(22),
									borderRadius: 2, 
									backgroundColor: eventColor.color ? eventColor.color : '#8f8f8f',
									marginRight: getResponsiveWidth(12),
								}}/>
								<Text style={{
									fontSize: getResponsiveHeight(14),
									color: eventColor.label ? '#f1f1f1' : '#cccccc',
									fontFamily: eventColor.label ? 'Poppins-Regular' : 'Poppins-Italic',
								}}>
									{eventColor.label ? eventColor.label : 'None'}
								</Text>
							</View>
							<EcoBack 
								transform={[{rotate: '270deg'}]}
								height= {getResponsiveHeight(15)}
								width= {getResponsiveWidth(15)}
							/>
						</TouchableOpacity>
					</View>

					<View style={{
						marginTop: getResponsiveHeight(32),
						marginBottom: getResponsiveHeight(48),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(14),
						}}>
							Description
						</Text>
						<TextInput 
							placeholder='Add description...'
							placeholderTextColor= '#cccccc'
							value = {eventDescription}
							onChangeText={(text) => dispatch(replaceEventDescription(text))}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(8),
								fontFamily: 'Poppins-Regular',
								fontSize: getResponsiveHeight(14),
								color: '#f1f1f1',
							}}
							keyboardAppearance="dark"
							multiline={true}
						/>
					</View>
				</Pressable>
			</ScrollView>
    </KeyboardAvoidingView>
  );
};

export default NewEvent;
