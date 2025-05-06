import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useState } from 'react';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import EcoContinue from '../../../assets/icons/EcoContinue.svg';
import DataCenterExpanded from './DataCenterExpanded';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoCalendar from '../../../assets/icons/EcoCalendar.svg';
import EcoNormalCalendar from '../../../assets/icons/EcoNormalCalendar.svg';
import EcoClock from '../../../assets/icons/EcoClock.svg';
import EcoNewEvent from '../../../assets/icons/EcoNewEvent.svg';
import EcoMore from '../../../assets/icons/EcoMore.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { replaceSelectedEvent, replaceCurrentYear, replaceCurrentMonth, replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';
import { replaceDocID, replaceDocUserState, replaceDocsSurveyVersion } from '../../../../slices/globalDataSlice';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import {Calendar, CalendarList, Agenda} from 'react-native-calendars';
import CalenderGrid from '../CalenderGrid/CalenderGrid';



const DataCenterCalendar = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgs,
    orgCode,
		timeConverter,
  } = useUniversalState();

  const {
		showDCDrag, setShowDCDrag,
		showDCCalendar, setShowDCCalendar,
		gridCalendar, setGridCalendar,
		showNewEvent, setShowNewEvent,
		showSurveySlideUp, setShowSurveySlideUp,
		selectedEvents, setSelectedEvents,
		showProjectReminders, setShowProjectReminders,
		showEventOptions, setShowEventOptions,
		showEventDetails, setShowEventDetails,
		events,
		schedule,
		allForms,
		currentMonth,
		currentYear,
		calendarDays,
		



		handleGenerateCalendarArray,
		getUTCTime,



  } = useAlertHelpers

	const dispatch = useDispatch();

	const [selectedDate, setSelectedDate] = useState(null);
	const [dateSelected, setDateSelected] = useState(false);


	const getDateString = (timestamp) => {
		const date = new Date(timestamp * 1000);
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const day = String(date.getDate()).padStart(2, '0');
		return `${year}-${month}-${day}`;
	};

	const handleDayPress = (day) => {
		if (dateSelected && selectedDate === day.dateString) {
			setDateSelected(false);
			setSelectedEvents([]);
		} else {
			const selectedDayStart = new Date(day.dateString);
			selectedDayStart.setUTCHours(0, 0, 0, 0);
			const startUTC = Math.floor(selectedDayStart.getTime() / 1000);

			const selectedDayEnd = new Date(day.dateString);
			selectedDayEnd.setUTCHours(23, 59, 59, 999);
			const endUTC = Math.floor(selectedDayEnd.getTime() / 1000);

			const eventsOnDate = schedule.filter(event => {
				if (event.dateFrameStart !== undefined && event.dateFrameEnd !== undefined) {
					return (
						event.dateFrameStart <= endUTC && 
						event.dateFrameEnd >= startUTC
					);
				}
				else if (event.dueOn || event.dateFrameStart) {
					const timestamp = event.dueOn || event.dateFrameStart;
					return timestamp >= startUTC && timestamp <= endUTC;
				}
				return false;
			});
			
			setSelectedDate(day.dateString);
			setSelectedEvents(eventsOnDate);
			setDateSelected(true);
		}
  };

	const processSchedule = () => {
		const markedDates = {};
		const MAX_DOTS = 6;
	
		schedule.forEach(event => {
			const addMarkedDate = (timestamp) => {
				const dateStr = getDateString(timestamp);
				if (!markedDates[dateStr]) markedDates[dateStr] = { dots: [] };
	
				// Add dot only if under limit
				if (markedDates[dateStr].dots.length < MAX_DOTS) {
					markedDates[dateStr].dots.push({
						key: event.eventID || event.formID,
						color: event.color || '#cccccc',
					});
				}
			};
	
			// Multi-day event handling
			if (event.dateFrameStart && event.dateFrameEnd) {
				const start = new Date(event.dateFrameStart * 1000);
				const end = new Date(event.dateFrameEnd * 1000);
				let current = start;
	
				while (current <= end) {
					addMarkedDate(Math.floor(current.getTime() / 1000));
					current.setDate(current.getDate() + 1);
				}
			} 
			// Single-day event
			else if (event.dueOn || event.dateFrameStart) {
				addMarkedDate(event.dueOn || event.dateFrameStart);
			}
		});
	
		// Selected date styling
		if (selectedDate) {
			markedDates[selectedDate] = {
				...markedDates[selectedDate],
				selected: true,
				selectedColor: '#B3D9FF',
				selectedTextColor: '#171717',
			};
		}
	
		return markedDates;
	};

	const markedDates = processSchedule(schedule);


  return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#171717',
			zIndex: 15,
			position: 'absolute',
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: getResponsiveWidth(16),
				marginTop: getResponsiveHeight(44),
				justifyContent: 'space-between',
				marginBottom: getResponsiveHeight(24),
			}}>
				<TouchableOpacity 
					onPress={() => {
						setGridCalendar(false);
						dateSelected ? setDateSelected(false) : setShowDCCalendar(false);
						setSelectedEvents([]);
					}}
					style={{
						flexDirection: 'row',
						alignItems: 'center'
					}}
				>
					<EcoBack 
						height={getResponsiveHeight(16)}
						width={getResponsiveWidth(12)}
						stroke= {dateSelected ? '#76B1CC' : '#F1F1F1'}
					/>
					<Text style={{
						fontSize: getResponsiveHeight(12),
						fontFamily: 'Poppins-Regular',
						color: dateSelected ? '#76B1CC' : '#F1F1F1',
						marginLeft: getResponsiveWidth(8),
					}}>
						{dateSelected ? 'Back' : 'Data Center'}
					</Text>
				</TouchableOpacity>
				
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					<SvgButton
						hitSlop={getResponsiveHeight(10)}
						style={{
							marginRight: getResponsiveWidth(20),
						}}
						onPress={() => setShowProjectReminders(true)}
					>
						<EcoClock />
					</SvgButton>

					<SvgButton 
					onPress={() => {
						setGridCalendar(!gridCalendar);
						setSelectedDate(null);
						setDateSelected(false);
						handleGenerateCalendarArray(currentYear, currentMonth);
					}}
					hitSlop={getResponsiveHeight(10)}
				>
					{gridCalendar ? 
						<View style={{
							padding: getResponsiveHeight(3),
							backgroundColor: '#76B1CC',
							borderRadius: 3.5,
						}}>
							<EcoNormalCalendar
								stroke={'#171717'}
							/> 
						</View>
					: 
					<EcoCalendar />}
				</SvgButton>
				</View>

			</View>
			
			{gridCalendar ? (
				<CalenderGrid 
					year={currentYear} 
					month={currentMonth}
					useAlertHelpers={useAlertHelpers}
				/>
			) : (
				<>
				</>
			)}

			<Calendar
				onMonthChange={(date) => {
					dispatch(replaceCurrentMonth(date.month));
					dispatch(replaceCurrentYear(date.year));
				}}
				markedDates={processSchedule(schedule)}
				markingType="multi-dot"
				onDayPress={handleDayPress}
				style={{
					paddingBottom: getResponsiveHeight(12),
					borderBottomColor: 'rgba(204,204,204,0.28)',
					borderBottomWidth: 0.5,
				}}
				theme={{
					calendarBackground: '#171717',
					'stylesheet.calendar.header': {
						header: {
							monthText: {
								color: '#F1F1F1',
							},
							dayHeader: {
								color: '#F1F1F1',
							},
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
						},
						arrowImage: {
							tintColor: '#F1F1F1',
						},
						monthText: {
							color: '#F1F1F1',
						},
					},
					textDayStyle: { color: '#F1F1F1' },
					textDisabledColor: '#555',
					todayTextColor: '#97DBF8',
					textMonthColor: '#F1F1F1',
				}}
			/>

			{(selectedEvents.length > 0 && dateSelected) ? (
				<ScrollView style={{
					height: getResponsiveHeight(393),
				}}>
					<Pressable>
						{selectedEvents.map((item, index) => {
							const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
							const date = item.eventID ? new Date(item.dateFrameStart * 1000) : new Date(item.dueOn * 1000);
							const day = days[date.getDay()];
	
							if (item.eventID) {

								return (
									<TouchableOpacity
										key={index}
										onPress = {() => {
											dispatch(replaceSelectedEvent(item));
											setShowEventDetails(true);
										}}
										style={{
											paddingVertical: getResponsiveHeight(12),
											justifyContent: 'space-between',
											flexDirection: 'row',
											alignItems: 'center',
											borderTopColor: 'rgba(204,204,204,0.28)',
											borderTopWidth: 1,
										}}
									>
										<View style={{
											flexDirection: 'row',
											marginLeft: getResponsiveWidth(16),
										}}>
											<View style={{
												flexDirection: 'column',
												alignItems: 'flex-start',
												marginRight: getResponsiveWidth(24),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
													width: getResponsiveWidth(66),
												}}>
													{item.dateFrameStart === item.dateFrameEnd ? timeConverter(item.dateFrameStart).date : `${timeConverter(item.dateFrameStart).date} - ${timeConverter(item.dateFrameEnd).date}`}
												</Text>

												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
													marginTop: getResponsiveHeight(4),
												}}>
													{day}
												</Text>
											</View>
											
											<View>
												<View style={{
													maxWidth: getResponsiveWidth(240),
													flexDirection: 'column',
													alignItems: 'flex-start',
													backgroundColor: item.color !== '#808080' ? item.color : 'transparent',
													borderRadius: 2, 
													paddingVertical: item.color === '#808080' ? getResponsiveHeight(0) : getResponsiveHeight(4),
													paddingHorizontal: item.color === '#808080' ? getResponsiveHeight(0) : getResponsiveWidth(8),
												}}>
													<Text style={{
														fontSize: getResponsiveHeight(13.5),
														fontFamily: 'Poppins-Medium',
														color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
														maxWidth: item.color === '#808080' ? getResponsiveWidth(240) : getResponsiveWidth(222),
													}}>
														{item.title}
													</Text>
		
													{(item.timeFrameStart && item.timeFrameEnd) && (
														<Text style={{
															fontSize: getResponsiveHeight(12.5),
															fontFamily: 'Poppins-Regular',
															color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
															maxWidth: getResponsiveWidth(203),
															marginTop: getResponsiveHeight(6),
														}}>
															{getUTCTime(item.timeFrameStart)} - {getUTCTime(item.timeFrameEnd)}
														</Text>
													)}
		
													{item.location && (
														<Text style={{
															fontSize: getResponsiveHeight(11.5),
															fontFamily: 'Poppins-Italic',
															color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
															maxWidth: getResponsiveWidth(206),
															marginTop: (item.timeFrameStart && item.timeFrameEnd) ? getResponsiveHeight(1) : getResponsiveHeight(4),
														}}
															numberOfLines={1}
															ellipsizeMode='tail'
														>
															{item.location}
														</Text>
													)}
		
												</View>
											</View>
										</View>
	
										<View style={{
											marginRight: getResponsiveWidth(16),
										}}>
											<SvgButton
												onPress={() => {
													dispatch(replaceSelectedEvent(item));
													setShowEventOptions(true);
												}}
											>
												<EcoMore 
													height={getResponsiveHeight(18)}
												/>
											</SvgButton>
										</View>
									</TouchableOpacity>
								)
							} else if (item.formID) {
								const doc = allForms.find(i => i.formID === item.formID)
								
								if (!doc || doc === undefined) return null;
	
								return (
									<View
										key={index}
										style={{
											paddingVertical: getResponsiveHeight(12),
											justifyContent: 'space-between',
											flexDirection: 'row',
											alignItems: 'center',
											borderTopColor: 'rgba(204,204,204,0.28)',
											borderTopWidth: 1,
										}}
									>
										<View style={{
											flexDirection: 'row',
											paddingHorizontal: getResponsiveWidth(16),
										}}>
											<View style={{
												flexDirection: 'column',
												alignItems: 'flex-start',
												marginRight: getResponsiveWidth(24),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
												}}>
													{timeConverter(item.dueOn).date}
												</Text>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
													marginTop: getResponsiveHeight(4),
												}}>
													{day}
												</Text>
											</View>
	
											<View style={{
												flexDirection: 'column',
											}}>
												<View style={{
													flexDirection: 'column,'
												}}>
													<Text style={{
														fontSize: getResponsiveHeight(13),
														fontFamily: 'Poppins-Medium',
														maxWidth: getResponsiveWidth(220),
														color: '#f1f1f1',
													}}>
														{doc.formName}{' '}
															<Text style={{
																fontSize: getResponsiveHeight(13),
																fontFamily: 'Poppins-Regular',
																maxWidth: getResponsiveWidth(220),
																color: '#f1f1f1',
															}}>
																due
															</Text>
													</Text>
	
													<Text style={{
														fontSize: getResponsiveHeight(11.5),
														fontFamily: 'Poppins-Regular',
														maxWidth: getResponsiveWidth(220),
														color: '#cccccc',
														marginTop: getResponsiveHeight(4),
													}}>
														{doc.projectName}
													</Text>
												</View>
	
												<View style={{
													backgroundColor: '#DCC38C',
													paddingVertical: getResponsiveHeight(1),
													paddingHorizontal: getResponsiveWidth(8),
													borderRadius: 99999,
													marginTop: getResponsiveHeight(16),
													width: getResponsiveWidth(66),
												}}>
													<Text style={{
														fontSize: getResponsiveHeight(11.5),
														fontFamily: 'Poppins-Medium',
														color: '#171717',
													}}>
														EcoDocs
													</Text>
												</View>
											</View>
	
										</View>
	
										<SvgButton
											onPress={() => {
												setShowSurveySlideUp(true);
												dispatch(replaceSelectedSurvey(item));
												dispatch(replaceSelectedDoc(doc));
											}}
											style={{
												marginRight: getResponsiveWidth(16),
											}}
										>
											<EcoMore 
												height={getResponsiveHeight(18)}
											/>
										</SvgButton>
	
									</View>
								)
							} else {
								return null
							}
						})}

						<View style={{
							width: deviceWidth,
							marginBottom: getResponsiveHeight(60),
						}}/>
						
					</Pressable>
				</ScrollView>
			) : (selectedEvents.length === 0 && dateSelected) ? (
				<Text style={{
					fontSize: getResponsiveHeight(14.5),
					fontFamily: 'Poppins-Italic',
					color: '#cccccc', 
					marginTop: getResponsiveHeight(28),
					textAlign: 'center',
					justifyContent: 'center',
					alignItems: 'center',
					marginTop: getResponsiveHeight(170),
				}}>
					No scheduled events on this day
				</Text>
			)	:	(schedule.length === 0) ? (
				<Text style={{
					fontSize: getResponsiveHeight(14.5),
					fontFamily: 'Poppins-Italic',
					color: '#cccccc', 
					marginTop: getResponsiveHeight(28),
					textAlign: 'center',
					justifyContent: 'center',
					alignItems: 'center',
					marginTop: getResponsiveHeight(170),
				}}>
					No upcoming events
				</Text>
			) : (
				<ScrollView style={{
					height: getResponsiveHeight(393),
				}}>
					<Pressable>
						{schedule.map((item, index) => {
							const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
							const date = item.eventID ? new Date(item.dateFrameStart * 1000) : new Date(item.dueOn * 1000);
							const day = days[date.getDay()];
	
							if (item.eventID) {
								return (
									<TouchableOpacity
										key={index}
										onPress = {() => {
											dispatch(replaceSelectedEvent(item));
											setShowEventDetails(true);
										}}
										style={{
											paddingVertical: getResponsiveHeight(12),
											justifyContent: 'space-between',
											flexDirection: 'row',
											alignItems: 'center',
											borderTopColor: 'rgba(204,204,204,0.28)',
											borderTopWidth: 1,
										}}
									>
										<View style={{
											flexDirection: 'row',
											marginLeft: getResponsiveWidth(16),
										}}>
											<View style={{
												flexDirection: 'column',
												alignItems: 'flex-start',
												marginRight: getResponsiveWidth(24),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
													width: getResponsiveWidth(66),
												}}>
													{item.dateFrameStart === item.dateFrameEnd ? timeConverter(item.dateFrameStart).date : `${timeConverter(item.dateFrameStart).date} - ${timeConverter(item.dateFrameEnd).date}`}
												</Text>

												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
													marginTop: getResponsiveHeight(4),
												}}>
													{day}
												</Text>
											</View>
											
											<View>
												<View style={{
													maxWidth: getResponsiveWidth(240),
													flexDirection: 'column',
													alignItems: 'flex-start',
													backgroundColor: item.color !== '#808080' ? item.color : 'transparent',
													borderRadius: 2, 
													paddingVertical: item.color === '#808080' ? getResponsiveHeight(0) : getResponsiveHeight(4),
													paddingHorizontal: item.color === '#808080' ? getResponsiveHeight(0) : getResponsiveWidth(8),
												}}>
													<Text style={{
														fontSize: getResponsiveHeight(13.5),
														fontFamily: 'Poppins-Medium',
														color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
														maxWidth: item.color === '#808080' ? getResponsiveWidth(240) : getResponsiveWidth(222),
													}}>
														{item.title}
													</Text>
		
													{(item.timeFrameStart && item.timeFrameEnd) && (
														<Text style={{
															fontSize: getResponsiveHeight(12.5),
															fontFamily: 'Poppins-Regular',
															color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
															maxWidth: getResponsiveWidth(203),
															marginTop: getResponsiveHeight(6),
														}}>
															{getUTCTime(item.timeFrameStart)} - {getUTCTime(item.timeFrameEnd)}
														</Text>
													)}
		
													{item.location && (
														<Text style={{
															fontSize: getResponsiveHeight(11.5),
															fontFamily: 'Poppins-Italic',
															color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
															maxWidth: getResponsiveWidth(206),
															marginTop: (item.timeFrameStart && item.timeFrameEnd) ? getResponsiveHeight(1) : getResponsiveHeight(4),
														}}
															numberOfLines={1}
															ellipsizeMode='tail'
														>
															{item.location}
														</Text>
													)}
		
												</View>
											</View>
										</View>
	
										<View style={{
											marginRight: getResponsiveWidth(16),
										}}>
											<SvgButton
												onPress={() => {
													dispatch(replaceSelectedEvent(item));
													setShowEventOptions(true);
												}}
											>
												<EcoMore 
													height={getResponsiveHeight(18)}
												/>
											</SvgButton>
										</View>
									</TouchableOpacity>
								)
							} else if (item.formID) {
								const doc = allForms.find(i => i.formID === item.formID)
								
								if (!doc || doc === undefined) return null;
	
								return (
									<View
										key={index}
										style={{
											paddingVertical: getResponsiveHeight(12),
											justifyContent: 'space-between',
											flexDirection: 'row',
											alignItems: 'center',
											borderTopColor: 'rgba(204,204,204,0.28)',
											borderTopWidth: 1,
										}}
									>
										<View style={{
											flexDirection: 'row',
											paddingHorizontal: getResponsiveWidth(16),
										}}>
											<View style={{
												flexDirection: 'column',
												alignItems: 'flex-start',
												marginRight: getResponsiveWidth(24),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
												}}>
													{timeConverter(item.dueOn).date}
												</Text>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
													marginTop: getResponsiveHeight(4),
												}}>
													{day}
												</Text>
											</View>
	
											<View style={{
												flexDirection: 'column',
											}}>
												<View style={{
													flexDirection: 'column,'
												}}>
													<Text style={{
														fontSize: getResponsiveHeight(13),
														fontFamily: 'Poppins-Medium',
														maxWidth: getResponsiveWidth(220),
														color: '#f1f1f1',
													}}>
														{doc.formName}{' '}
															<Text style={{
																fontSize: getResponsiveHeight(13),
																fontFamily: 'Poppins-Regular',
																maxWidth: getResponsiveWidth(220),
																color: '#f1f1f1',
															}}>
																due
															</Text>
													</Text>
	
													<Text style={{
														fontSize: getResponsiveHeight(11.5),
														fontFamily: 'Poppins-Regular',
														maxWidth: getResponsiveWidth(220),
														color: '#cccccc',
														marginTop: getResponsiveHeight(4),
													}}>
														{doc.projectName}
													</Text>
												</View>
	
												<View style={{
													backgroundColor: '#DCC38C',
													paddingVertical: getResponsiveHeight(1),
													paddingHorizontal: getResponsiveWidth(8),
													borderRadius: 99999,
													marginTop: getResponsiveHeight(16),
													width: getResponsiveWidth(66),
												}}>
													<Text style={{
														fontSize: getResponsiveHeight(11.5),
														fontFamily: 'Poppins-Medium',
														color: '#171717',
													}}>
														EcoDocs
													</Text>
												</View>
											</View>
	
										</View>
	
										<SvgButton
											onPress={() => {
												setShowSurveySlideUp(true);
												dispatch(replaceSelectedSurvey(item));
												dispatch(replaceSelectedDoc(doc));
											}}
											style={{
												marginRight: getResponsiveWidth(16),
											}}
										>
											<EcoMore 
												height={getResponsiveHeight(18)}
											/>
										</SvgButton>
	
									</View>
								)
							} else {
								return null
							}
						})}

						<View style={{
							width: deviceWidth,
							marginBottom: getResponsiveHeight(60),
						}}/>

					</Pressable>
				</ScrollView>
			)
		
		}

	

			{/* //depends on role */}
			<View style={{
				position: 'absolute',
				bottom: 0,
				left: 0,
				backgroundColor: '#282828',
				borderTopLeftRadius: 4, 
				borderTopRightRadius: 4,
				paddingHorizontal: getResponsiveWidth(16),
				paddingTop: getResponsiveHeight(12),
				paddingBottom: getResponsiveHeight(24),
				width: deviceWidth,
			}}>
				<TouchableOpacity style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}
					onPress={() => setShowNewEvent(true)}
				>
					<EcoNewEvent />
					<Text style={{
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Poppins-Medium',
						color: '#F1F1F1',
						marginLeft: getResponsiveWidth(12),
					}}>
						New Event
					</Text>
				</TouchableOpacity>
			</View>
    </View>
  );
};

export default DataCenterCalendar;
