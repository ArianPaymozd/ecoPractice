import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useState } from 'react';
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
import EcoClock from '../../../assets/icons/EcoClock.svg';
import EcoNewEvent from '../../../assets/icons/EcoNewEvent.svg';
import EcoMore from '../../../assets/icons/EcoMore.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';
import { replaceDocID, replaceDocUserState, replaceDocsSurveyVersion } from '../../../../slices/globalDataSlice';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import {Calendar, CalendarList, Agenda} from 'react-native-calendars';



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
		events,
		schedule,
		allForms,
  } = useAlertHelpers

	const dispatch = useDispatch();

	const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvents, setSelectedEvents] = useState([]);
	const [convertedDate, setConvertedDate] = useState(0);

	const getDateString = (timestamp) => {
		const date = new Date(timestamp * 1000); 
		return date.toISOString().split('T')[0];
	};

	const handleDayPress = (day) => {
    const eventsOnDate = schedule.filter(event => {
      const timestamp = event.dueOn || event.dateFrameStart;
      return getDateString(timestamp) === day.dateString;
    });
    
    setSelectedDate(day.dateString);
    setSelectedEvents(eventsOnDate);
		setConvertedDate(day.timestamp);
  };

	const processSchedule = () => {
		const markedDates = {};
	
		schedule.forEach(event => {
			const timestamp = event.dueOn || event.dateFrameStart;
			const dateStr = getDateString(timestamp);
	
			if (!markedDates[dateStr]) {
				markedDates[dateStr] = { dots: [] };
			}

			markedDates[dateStr].dots.push({
				key: event.eventID || event.surveyID, // Create unique key
				color: event.color || '#cccccc', // Use color from your event object
			});
		});
	
		if (selectedDate) {
			markedDates[selectedDate] = {
				...(markedDates[selectedDate] || {}), // Preserve existing dots
				selected: true,
				selectedColor: '#B3D9FF', // Light blue highlight
				selectedTextColor: '#000000', // Black text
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
			}}>
				<TouchableOpacity 
					onPress={() => setShowDCCalendar(false)}
					style={{
						flexDirection: 'row',
						alignItems: 'center'
					}}
				>
					<EcoBack 
						height={getResponsiveHeight(16)}
						width={getResponsiveWidth(12)}
					/>
					<Text style={{
						fontSize: getResponsiveHeight(12),
						fontFamily: 'Poppins-Regular',
						color: '#F1F1F1',
						marginLeft: getResponsiveWidth(8),
					}}>
						Data Center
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
					>
						<EcoClock />
					</SvgButton>

					<SvgButton 
					onPress={() => setGridCalendar(!gridCalendar)}
					hitSlop={getResponsiveHeight(10)}
				>
					<EcoCalendar />
				</SvgButton>
				</View>

			</View>


				{!gridCalendar && (
					<View style={{
						marginTop: getResponsiveHeight(20),
					}}>

					</View>
				)}
      <Calendar
        markedDates={processSchedule(schedule)}
        markingType="multi-dot"
        onDayPress={handleDayPress}
        theme={{
          // Custom theme if needed
        }}
      />

			{markedDates[selectedDate] ? (
				<>
				</>
			) : (
				<ScrollView style={{
					height: getResponsiveHeight(393),
				}}>
					<Pressable>
						{schedule.map((item, index) => {
							const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
							const date = item.eventID ? new Date(item.eventDateStart * 1000) : new Date(item.dueOn * 1000);
							const day = days[date.getDay()];
	
							if (item.eventID) {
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
													{item.eventDateStart}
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
												maxWidth: getResponsiveWidth(219),
												flexDirection: 'column',
												alignItems: 'flex-start',
												backgroundColor: item.eventColor.color !== '#8f8f8f' ? event.eventColor.color : 'transparent',
												borderRadius: 2, 
												paddingVertical: getResponsiveHeight(4),
												paddingHorizontal: getResponsiveWidth(8),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(13),
													fontFamily: 'Poppins-Medium',
													color: item.eventColor.color !== '#8f8f8f' ? '#171717' : '#f1f1f1',
													maxWidth: getResponsiveWidth(203),
												}}>
													{item.eventTitle}
												</Text>
	
												{item.eventTimeStart && item.eventTimeEnd && (
													<Text style={{
														fontSize: getResponsiveHeight(11),
														fontFamily: 'Poppins-Regular',
														color: item.eventColor.color !== '#8f8f8f' ? '#171717' : '#f1f1f1',
														maxWidth: getResponsiveWidth(203),
													}}>
														{`${item.eventTimeStart} - ${item.eventTimeEnd}`}
													</Text>
												)}
	
												{item.eventLocation && (
													<Text style={{
														fontSize: getResponsiveHeight(11),
														fontFamily: 'Poppins-Regular',
														color: item.eventColor.color !== '#8f8f8f' ? '#171717' : '#f1f1f1',
														maxWidth: getResponsiveWidth(203),
													}}>
														{item.eventLocation}
													</Text>
												)}
	
											</View>
										</View>
	
										<SvgButton>
											<EcoMore 
												height={getResponsiveHeight(18)}
											/>
										</SvgButton>
									</View>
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
													width: getResponsiveWidth(65),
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
					</Pressable>
				</ScrollView>
			)
		
		}

	

			{/* //depends on role */}
			<View style={{
				position: 'absolute',
				bottom: 0,
				left: 0,
				backgroundColor: '#2a2a2a',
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
