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
import EcoClock from '../../../assets/icons/EcoClock.svg';
import EcoNewEvent from '../../../assets/icons/EcoNewEvent.svg';
import EcoMore from '../../../assets/icons/EcoMore.svg';
import { replaceSelectedEvent, replaceSelectedSurvey, replaceSelectedDoc } from '../../../slices/projectRenderSlice';

const EventList = ({useAlertHelpers, day}) => {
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
		showEventList, setShowEventList,
		selectedEvents, setSelectedEvents,
		showSurveySlideUp, setShowSurveySlideUp,
		showEventOptions, setShowEventOptions,
		showProjectReminders, setShowProjectReminders,

		events,
		schedule,
		allForms,
		currentMonth,
		currentYear,
		calendarDays,
	
	
	
		handleGenerateCalendarArray,
		getUTCTime,
	
	
	
	} = useAlertHelpers
	
	const dispatch = useDispatch()
	
	return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#171717',
			zIndex: 20,
			position: 'absolute',
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: getResponsiveWidth(16),
				marginTop: getResponsiveHeight(44),
				justifyContent: 'space-between',
				marginBottom: getResponsiveHeight(16),
			}}>
				<TouchableOpacity 
					onPress={() => {
						setShowEventList(false);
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
					/>
					<Text style={{
						fontSize: getResponsiveHeight(12),
						fontFamily: 'Poppins-Regular',
						color: '#F1F1F1',
						marginLeft: getResponsiveWidth(8),
					}}>
						Calendar
					</Text>
				</TouchableOpacity>
			</View>

			{(selectedEvents.length > 0) ? (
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
			) : (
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
					Nothing to see here...
				</Text>
			)
		}
			
		</View>
	);
};

export default EventList;