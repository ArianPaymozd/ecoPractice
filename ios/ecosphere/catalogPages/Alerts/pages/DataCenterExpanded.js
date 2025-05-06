import { Pressable, Text, Touchable, TouchableOpacity, View, ImageBackground } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import EcoContinue from '../../../assets/icons/EcoContinue.svg';
import EcoNotification from '../../../assets/icons/EcoNotification.svg';
import EcoMore from '../../../assets/icons/EcoMore.svg';
import EcoMerge from '../../../assets/icons/EcoMerge.svg';
import EcoTrashRed from '../../../assets/icons/EcoTrashRed.svg';
import EcoCopy from '../../../assets/icons/EcoCopy.svg';
import NoiseTexture from '../../../assets/NoiseTexture.svg';
import EcoRequests from '../../../assets/icons/EcoRequests.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import SvgButton from '../../../../ecoUI/SvgButton';
import Svg from 'react-native-svg';
import NoiseTexture from '../../../assets/NoiseTexture.png';
import { replaceSelectedEvent, replaceCurrentMonth, replaceCurrentYear,replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';
import { replaceDocID, replaceDocUserState, replaceDocsSurveyVersion, replaceProjectID } from '../../../../slices/globalDataSlice';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import CalendarNormal from './CalendarNormal';


const DataCenterExpanded = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
		filteredSurveys,
		projectSurveys,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		surveys,
		timeConverter,
		isTablet,
		userRole,
		roles,
		notifications,
		projects,
  } = useUniversalState();

  const {
		showDCDrag, setShowDCDrag,
		showDCCalendar, setShowDCCalendar,
		showEventDetails, setShowEventDetails,
		showSurveySlideUp, setShowSurveySlideUp,
		showEventSlideUp, setShowEventSlideUp,
		showPreview, setShowPreview,
		showRequests, setShowRequests,
		showEventOptions, setShowEventOptions,
		showProjectReminders, setShowProjectReminders,
		selectedDate, setSelectedDate,
		dateSelected, setDateSelected,
		selectedEvents, setSelectedEvents,
		events,
		schedule,
		allForms,
		currentMonth,
		currentYear,
		requests,
		setSelectedRequest,
    setWithdrawing,
		formattedStartTime,
		formattedEndTime,
		localStartTime,
		localEndTime,




		handleSelectRequest,


  } = useAlertHelpers

	const dispatch = useDispatch();

	//to save between drag and drag order, maybe put everything (design) into an array state and update it per drag changes?

  return (
    <>
			{/* <View>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between', 
					paddingHorizontal: getResponsiveWidth(16),
					marginBottom: getResponsiveHeight(20),
				}}>
					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
					}}>
						<View style={{
							alignItems: 'center',
							justifyContent: 'center',
							borderRadius: 9999,
							backgroundColor: '#4e4e4e',
							width: getResponsiveWidth(22),
							height: getResponsiveHeight(22),
							marginRight: getResponsiveWidth(8),
						}}>
							<EcoNotification />
						</View>
						<Text style={{
							fontSize: getResponsiveHeight(15.5),
							fontFamily: 'Poppins-SemiBold',
							color: '#F1F1F1',
						}}>
							Notifications
						</Text>
					</View>
					<TouchableOpacity 

						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center',
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(15),
							fontFamily: 'Poppins-Medium',
							color: '#F1F1F1',
							marginRight: getResponsiveWidth(8),
						}}>
							{notifications.length}
						</Text>
						<EcoContinue />
					</TouchableOpacity>
				</View>

				<View style={{
					paddingHorizontal: getResponsiveWidth(16),
				}}>
					{notifications.length > 0 ? 
						notifications.map((item, index) => {

							if (item.eventID) {
								const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
								const date = item.eventID ? new Date(item.dateFrameStart * 1000) : new Date(item.dueOn * 1000);
								const day = days[date.getDay()];
								
								return (
									<TouchableOpacity
										key={index}
										style={{
											padding: getResponsiveHeight(12),
											backgroundColor	: '#2c2c2c',
											borderRadius: 3,
											justifyContent: 'space-between',
											flexDirection: 'row',
										}}
									>
										<View>
											<Text style={{
												fontSize: getResponsiveHeight(13),
												fontFamily: 'Poppins-Medium',
												color: '#f1f1f1',
											}}>
												UPCOMING:
												<Text style={{
													fontSize: getResponsiveHeight(13),
													fontFamily: 'Poppins-Italic',
													color: '#f1f1f1',
												}}>
													{item.title}
												</Text>
											</Text>
										</View>

										<View>
											<Text>

											</Text>
										</View>
											

									</TouchableOpacity>
								)
							} else if (item.formID) {
								const doc = allForms.find(i => i.formID === item.formID)
								const project = projects.find(i => i.projectID === item.projectID)

								return (
									<TouchableOpacity 
										key={index}
										style={{
											padding: getResponsiveHeight(12),
											backgroundColor	: '#2c2c2c',
											borderRadius: 3,
											justifyContent: 'space-between',
											flexDirection: 'row',
									}}>
										<View>
											<Text style={{
												fontSize: getResponsiveHeight(13),
												fontFamily: 'Poppins-Medium',
												color: '#f1f1f1',
											}}>
												[DUE]
												<Text style={{
													fontSize: getResponsiveHeight(13),
													fontFamily: 'Poppins-Italic',
													color: '#f1f1f1',
												}}>
													{doc.formName}
												</Text>
											</Text>

											<Text style={{
												fontSize: getResponsiveHeight(11),
												fontFamily: 'Poppins-Italic',
												color: '#f1f1f1',
												marginTop: getResponsiveHeight(4),
											}}>
												{project.projectNumber}, {project.projectName}
											</Text>

											<View style={{
												marginTop: getResponsiveHeight(16),
											}}>
												<View style={{
													alignItems: 'center',
													justifyContent: 'space-between',
													flexDirection: 'row',
												}}>
													<View style={{
														width: isTablet ? getResponsiveTabletWidth(93) :getResponsiveWidth(219),
														backgroundColor: '#222222',
														borderWidth: 0.5,
														borderColor: '#9a9a9a',
														borderRadius: 9999,
														height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
														flexDirection: 'row',
														alignItems: 'center',
														justifyContent: 'space-between'
													}}>
														<View style={{
															backgroundColor: '#76b1cc',
															borderWidth: 0.5,
															borderColor: '#9a9a9a',
															height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
															flexDirection: 'row',
															width: isTablet 
																? getResponsiveTabletWidth(93) 
																: (item.requiredQuestions > 0 && item.optionalQuestions >= 0 && item.answeredRequired > 0
																		? (item.answeredRequired / item.requiredQuestions) * 
																			((item.requiredQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(219))
																		: 0),
															borderTopLeftRadius: 9999,
															borderBottomLeftRadius: 9999,
														}}/>
														<View style={{
															flexDirection: 'row',
															alignItems: 'center',
														}}>
															{(item.optionalQuestions !== undefined && item.optionalQuestions > 0) && (
																<View
																	style={{
																		borderWidth: 0.75,
																		borderColor: '#cccccc',
																		height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(12),
																		borderRadius: 9999,
																		zIndex: 5,
																	}}
																/>
															)}
															<ImageBackground
																style={{
																	backgroundColor: '#cccccc',
																	borderWidth: 0.5,
																	borderColor: '#9a9a9a',
																	height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																	flexDirection: 'row',
																	borderTopRightRadius: 9999,
																	borderBottomRightRadius: 9999,
																	opacity: 1,
																	width: item.optionalQuestions > 0 
																	? (item.optionalQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(219) 
																	: 0, 
																}}
																source={NoiseTexture}
															>
																<View style={{
																	backgroundColor: '#7DA632',
																	height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																	flexDirection: 'row',
																	width: isTablet 
																	? getResponsiveTabletWidth(93) 
																	: (item.requiredQuestions + item.optionalQuestions > 0 
																			? (item.answeredOptional / item.optionalQuestions) * ((item.optionalQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(219))
																			: 0),
																	borderTopRightRadius: 9999,
																	borderBottomRightRadius: 9999,
																}}/>
															</ImageBackground>
														</View>
													</View> 
													<Text style={{
														fontFamily: 'Poppins-SemiBold',
														color: '#f1f1f1',
														fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10),
														marginLeft: getResponsiveHeight(8),
													}}>
														{Math.ceil((item.answeredRequired / item.requiredQuestions) * 100)}%
													</Text>
												</View>
											</View>
											<Text style={{
												fontFamily: item.answeredRequired === 0 && item.answeredOptional === 0 ? 'Poppins-Italic' : 'Poppins-Medium',
												color: '#9a9a9a',
												fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10.5),
												marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
											}}>
												{
													item.answeredRequired === 0 && item.answeredOptional === 0 ?
													`Not started`
													:
													`${item.answeredRequired}/${item.requiredQuestions} REQUIRED, ${item.answeredOptional}/${item.optionalQuestions} OPTIONAL`
												}
											</Text>
										</View>

										<View>
											<Text style={{
												fontSize: getResponsiveHeight(10),
												fontFamily: 'Poppins-Italic',
												color: '#cccccc',
											}}>
												{timeConverter(item.dueOn).date}
											</Text>
											
											<SvgButton>
												<EcoMore />
											</SvgButton>
										</View>
									</TouchableOpacity>
								)
							}
						})
						:
						null
					}
				</View>
			</View> */}

			<View>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between', 
					paddingHorizontal: getResponsiveWidth(16),
					marginBottom: getResponsiveHeight(27),
				}}>
					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
					}}>
						<View style={{
							alignItems: 'center',
							justifyContent: 'center',
							borderRadius: 9999,
							backgroundColor: '#4e4e4e',
							width: getResponsiveWidth(22),
							height: getResponsiveHeight(22),
							marginRight: getResponsiveWidth(8),
						}}>
							<DCCalendar />
						</View>
						<Text style={{
							fontSize: getResponsiveHeight(15.5),
							fontFamily: 'Poppins-SemiBold',
							color: '#F1F1F1',
						}}>
							Schedule
						</Text>
					</View>
					<TouchableOpacity 
						onPress={() => setShowDCCalendar(true)}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center',
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(15),
							fontFamily: 'Poppins-Medium',
							color: '#F1F1F1',
							marginRight: getResponsiveWidth(8),
						}}>
							{schedule.length}
						</Text>
						<EcoContinue />
					</TouchableOpacity>
				</View>

				<View style={{
					marginBottom: getResponsiveHeight(10),
				}}>
					{
						<CalendarNormal useAlertHelpers={useAlertHelpers} />
					}
				</View>
				
				<View style={{
					paddingHorizontal: getResponsiveWidth(16),
				}}>
					{(selectedEvents.length > 0 && dateSelected) ? (
							selectedEvents.slice(0,2).map((item, index) => {
								const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
								const date = item.eventID ? new Date(item.dateFrameStart * 1000) : new Date(item.dueOn * 1000);
								const day = days[date.getDay()];

								if (item.eventID) {
									const formatTimeWithPeriod = (time) => {
										if (!time) return null;
										const date = new Date(time * 1000);
										const hours = date.getUTCHours();
										const minutes = String(date.getUTCMinutes()).padStart(2, '0');
										const period = hours >= 12 ? 'PM' : 'AM';
										const adjustedHours = hours % 12 || 12; // Convert to 12-hour format
										return `${adjustedHours}:${minutes} ${period}`;
										
		
									};
								
									const convertedStartTime = formatTimeWithPeriod(item.timeFrameStart);
									const convertedEndTime = formatTimeWithPeriod(item.timeFrameEnd);


									return (
										<TouchableOpacity
											key={index}
											onPress = {() => {
												dispatch(replaceSelectedEvent(item));
												setShowEventDetails(true);
											}}
											style={{
												backgroundColor: '#2c2c2c',
												padding: getResponsiveHeight(12),
												borderRadius: 3,
												justifyContent: 'space-between',
												flexDirection: 'row',
												alignItems: 'center',
												marginBottom: getResponsiveHeight(12),
											}}
										>
											<View style={{
												flexDirection: 'row',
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
														maxWidth: getResponsiveWidth(224),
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
															color: item.color === '#808080' ? '#f1f1f1' : '#171717',
															maxWidth: item.color === '#808080' ? getResponsiveWidth(224) : getResponsiveWidth(206),
														}}
														numberOfLines={2}
														ellipsizeMode='tail'
														>
															{item.title}
														</Text>
				
														{(item.timeFrameStart && item.timeFrameEnd) && (
															<Text style={{
																fontSize: getResponsiveHeight(12.5),
																fontFamily: 'Poppins-Regular',
																color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
																maxWidth: getResponsiveWidth(206),
																marginTop: getResponsiveHeight(6),
															}}>
																{convertedStartTime} - {convertedEndTime}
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
										</TouchableOpacity>
									)
								} else if (item.formID) {
									const doc = allForms.find(i => i.formID === item.formID)
									
									if (!doc || doc === undefined) return null;

									return (
										<>
											<TouchableOpacity
												key={index}
												onPress={() => {
													dispatch(replaceProjectID(item.projectID));
													dispatch(replaceDocID(doc.formID)); 
													dispatch(replaceDocUserState("consumer")); 
													dispatch(replaceAppState(2)); 
													dispatch(replaceDocsSurveyVersion(item.surveyID))}}
												style={{
													backgroundColor: '#2c2c2c',
													padding: getResponsiveHeight(12),
													borderRadius: 3,
													justifyContent: 'space-between',
													flexDirection: 'row',
													alignItems: 'center',
													marginBottom: getResponsiveHeight(12),
												}}
											>
												<View style={{
													flexDirection: 'row',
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
														width: getResponsiveWidth(220),
														flexDirection: 'column',
														alignItems: 'flex-start',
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
							
														<View style={{
															alignItems: 'center',
															justifyContent: 'space-between',
															flexDirection: 'row',
															marginTop: getResponsiveHeight(14),
															maxWidth: getResponsiveWidth(180),
														}}>
															<View style={{
																width: isTablet ? getResponsiveTabletWidth(93) :getResponsiveWidth(180),
																backgroundColor: '#222222',
																borderWidth: 0.5,
																borderColor: '#9a9a9a',
																borderRadius: 9999,
																height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																flexDirection: 'row',
																alignItems: 'center',
																justifyContent: 'space-between'
															}}>
																<View style={{
																	backgroundColor: '#76b1cc',
																	borderWidth: 0.5,
																	borderColor: '#9a9a9a',
																	height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																	flexDirection: 'row',
																	width: isTablet 
																		? getResponsiveTabletWidth(93) 
																		: (item.requiredQuestions > 0 && item.optionalQuestions >= 0 && item.answeredRequired > 0
																				? (item.answeredRequired / item.requiredQuestions) * 
																					((item.requiredQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(180))
																				: 0),
																	borderTopLeftRadius: 9999,
																	borderBottomLeftRadius: 9999,
																}}/>
																<View style={{
																	flexDirection: 'row',
																	alignItems: 'center',
																}}>
																	{(item.optionalQuestions !== undefined && item.optionalQuestions > 0) && (
																		<View
																			style={{
																				borderWidth: 0.75,
																				borderColor: '#cccccc',
																				height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(12),
																				borderRadius: 9999,
																				zIndex: 5,
																			}}
																		/>
																	)}
																	<ImageBackground
																		style={{
																			backgroundColor: '#cccccc',
																			borderWidth: 0.5,
																			borderColor: '#9a9a9a',
																			height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																			flexDirection: 'row',
																			borderTopRightRadius: 9999,
																			borderBottomRightRadius: 9999,
																			opacity: 1,
																			width: item.optionalQuestions > 0 
																			? (item.optionalQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(180) 
																			: 0, 
																		}}
																		source={NoiseTexture}
																	>
																		<View style={{
																			backgroundColor: '#7DA632',
																			height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																			flexDirection: 'row',
																			width: isTablet 
																			? getResponsiveTabletWidth(93) 
																			: (item.requiredQuestions + item.optionalQuestions > 0 
																					? (item.answeredOptional / item.optionalQuestions) * ((item.optionalQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(180))
																					: 0),
																			borderTopRightRadius: 9999,
																			borderBottomRightRadius: 9999,
																		}}/>
																	</ImageBackground>
																</View>
															</View> 
															<Text style={{
																fontFamily: 'Poppins-SemiBold',
																color: '#f1f1f1',
																fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10),
																marginLeft: getResponsiveHeight(8),
															}}>
																{item.answeredRequired && item.requiredQuestions ? Math.ceil((item.answeredRequired / item.requiredQuestions) * 100) : 0}%
															</Text>
														</View>
														<Text style={{
															fontFamily: (item.answeredRequired===0 && item.answeredOptional === 0) ? 'Poppins-Italic' : "Poppins-Regular",
															color: (item.answeredRequired===0 && item.answeredOptional === 0) ? '#ededed' : "#f1f1f1",
															fontSize:getResponsiveHeight(11),
															marginTop: getResponsiveHeight(4),
														}}>
															{(item.answeredRequired===0 && item.answeredOptional === 0) ? 'Not Started' : `${item.answeredRequired}/${item.requiredQuestions} REQUIRED, ${item.answeredOptional}/${item.optionalQuestions} OPTIONAL`}
														</Text>
														{/* <View style={{
															backgroundColor: '#DCC38C',
															paddingVertical: getResponsiveHeight(1),
															paddingHorizontal: getResponsiveWidth(8),
															borderRadius: 99999,
															marginTop: getResponsiveHeight(8),
														}}>
															<Text style={{
																fontSize: getResponsiveHeight(11.5),
																fontFamily: 'Poppins-Medium',
																color: '#171717',
															}}>
																EcoDocs
															</Text>
														</View> */}
													</View>
												</View>
				
												<SvgButton
													onPress={() => {
														setShowSurveySlideUp(true);
														dispatch(replaceSelectedSurvey(item));
														dispatch(replaceSelectedDoc(doc));
													}}
												>
													<EcoMore 
														height={getResponsiveHeight(18)}
													/>
												</SvgButton>

											</TouchableOpacity>
										</>
									)
								} else {
									return null
								}
							}
					)) : schedule.length > 0 ? (
								schedule.slice(0,2).map((item, index) => {
									const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
									const date = item.eventID ? new Date(item.dateFrameStart * 1000) : new Date(item.dueOn * 1000);
									const day = days[date.getDay()];

									if (item.eventID) {
										const formatTimeWithPeriod = (time) => {
											if (!time) return null;
											const date = new Date(time * 1000);
											const hours = date.getUTCHours();
											const minutes = String(date.getUTCMinutes()).padStart(2, '0');
											const period = hours >= 12 ? 'PM' : 'AM';
											const adjustedHours = hours % 12 || 12; // Convert to 12-hour format
											return `${adjustedHours}:${minutes} ${period}`;
											
			
										};
									
										const convertedStartTime = formatTimeWithPeriod(item.timeFrameStart);
										const convertedEndTime = formatTimeWithPeriod(item.timeFrameEnd);


										return (
											<TouchableOpacity
												key={index}
												onPress = {() => {
													dispatch(replaceSelectedEvent(item));
													setShowEventDetails(true);
												}}
												style={{
													backgroundColor: '#2c2c2c',
													padding: getResponsiveHeight(12),
													borderRadius: 3,
													justifyContent: 'space-between',
													flexDirection: 'row',
													alignItems: 'center',
													marginBottom: getResponsiveHeight(12),
												}}
											>
												<View style={{
													flexDirection: 'row',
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
															maxWidth: getResponsiveWidth(224),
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
																color: item.color === '#808080' ? '#f1f1f1' : '#171717',
																maxWidth: item.color === '#808080' ? getResponsiveWidth(224) : getResponsiveWidth(206),
															}}
															numberOfLines={2}
															ellipsizeMode='tail'
															>
																{item.title}
															</Text>
					
															{(item.timeFrameStart && item.timeFrameEnd) && (
																<Text style={{
																	fontSize: getResponsiveHeight(12.5),
																	fontFamily: 'Poppins-Regular',
																	color: item.color !== '#808080' ? '#171717' : '#f1f1f1',
																	maxWidth: getResponsiveWidth(206),
																	marginTop: getResponsiveHeight(6),
																}}>
																	{convertedStartTime} - {convertedEndTime}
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
											</TouchableOpacity>
										)
									} else if (item.formID) {
										const doc = allForms.find(i => i.formID === item.formID)
										
										if (!doc || doc === undefined) return null;

										return (
											<>
												<TouchableOpacity
													key={index}
													onPress={() => {
														dispatch(replaceProjectID(item.projectID));
														dispatch(replaceDocID(doc.formID)); 
														dispatch(replaceDocUserState("consumer")); 
														dispatch(replaceAppState(2)); 
														dispatch(replaceDocsSurveyVersion(item.surveyID))}}
													style={{
														backgroundColor: '#2c2c2c',
														padding: getResponsiveHeight(12),
														borderRadius: 3,
														justifyContent: 'space-between',
														flexDirection: 'row',
														alignItems: 'center',
														marginBottom: getResponsiveHeight(12),
													}}
												>
													<View style={{
														flexDirection: 'row',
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
															width: getResponsiveWidth(220),
															flexDirection: 'column',
															alignItems: 'flex-start',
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
								
															<View style={{
																alignItems: 'center',
																justifyContent: 'space-between',
																flexDirection: 'row',
																marginTop: getResponsiveHeight(14),
																maxWidth: getResponsiveWidth(180),
															}}>
																<View style={{
																	width: isTablet ? getResponsiveTabletWidth(93) :getResponsiveWidth(180),
																	backgroundColor: '#222222',
																	borderWidth: 0.5,
																	borderColor: '#9a9a9a',
																	borderRadius: 9999,
																	height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																	flexDirection: 'row',
																	alignItems: 'center',
																	justifyContent: 'space-between'
																}}>
																	<View style={{
																		backgroundColor: '#76b1cc',
																		borderWidth: 0.5,
																		borderColor: '#9a9a9a',
																		height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																		flexDirection: 'row',
																		width: isTablet 
																			? getResponsiveTabletWidth(93) 
																			: (item.requiredQuestions > 0 && item.optionalQuestions >= 0 && item.answeredRequired > 0
																					? (item.answeredRequired / item.requiredQuestions) * 
																						((item.requiredQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(180))
																					: 0),
																		borderTopLeftRadius: 9999,
																		borderBottomLeftRadius: 9999,
																	}}/>
																	<View style={{
																		flexDirection: 'row',
																		alignItems: 'center',
																	}}>
																		{(item.optionalQuestions !== undefined && item.optionalQuestions > 0) && (
																			<View
																				style={{
																					borderWidth: 0.75,
																					borderColor: '#cccccc',
																					height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(12),
																					borderRadius: 9999,
																					zIndex: 5,
																				}}
																			/>
																		)}
																		<ImageBackground
																			style={{
																				backgroundColor: '#cccccc',
																				borderWidth: 0.5,
																				borderColor: '#9a9a9a',
																				height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																				flexDirection: 'row',
																				borderTopRightRadius: 9999,
																				borderBottomRightRadius: 9999,
																				opacity: 1,
																				width: item.optionalQuestions > 0 
																				? (item.optionalQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(180) 
																				: 0, 
																			}}
																			source={NoiseTexture}
																		>
																			<View style={{
																				backgroundColor: '#7DA632',
																				height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
																				flexDirection: 'row',
																				width: isTablet 
																				? getResponsiveTabletWidth(93) 
																				: (item.requiredQuestions + item.optionalQuestions > 0 
																						? (item.answeredOptional / item.optionalQuestions) * ((item.optionalQuestions / (item.requiredQuestions + item.optionalQuestions)) * getResponsiveWidth(180))
																						: 0),
																				borderTopRightRadius: 9999,
																				borderBottomRightRadius: 9999,
																			}}/>
																		</ImageBackground>
																	</View>
																</View> 
																<Text style={{
																	fontFamily: 'Poppins-SemiBold',
																	color: '#f1f1f1',
																	fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10),
																	marginLeft: getResponsiveHeight(8),
																}}>
																	{item.answeredRequired && item.requiredQuestions ? Math.ceil((item.answeredRequired / item.requiredQuestions) * 100) : 0}%
																</Text>
															</View>
															<Text style={{
																fontFamily: (item.answeredRequired===0 && item.answeredOptional === 0) ? 'Poppins-Italic' : "Poppins-Regular",
																color: (item.answeredRequired===0 && item.answeredOptional === 0) ? '#ededed' : "#f1f1f1",
																fontSize:getResponsiveHeight(11),
																marginTop: getResponsiveHeight(4),
															}}>
																{(item.answeredRequired===0 && item.answeredOptional === 0) ? 'Not Started' : `${item.answeredRequired}/${item.requiredQuestions} REQUIRED, ${item.answeredOptional}/${item.optionalQuestions} OPTIONAL`}
															</Text>
															{/* <View style={{
																backgroundColor: '#DCC38C',
																paddingVertical: getResponsiveHeight(1),
																paddingHorizontal: getResponsiveWidth(8),
																borderRadius: 99999,
																marginTop: getResponsiveHeight(8),
															}}>
																<Text style={{
																	fontSize: getResponsiveHeight(11.5),
																	fontFamily: 'Poppins-Medium',
																	color: '#171717',
																}}>
																	EcoDocs
																</Text>
															</View> */}
														</View>
													</View>
					
													<SvgButton
														onPress={() => {
															setShowSurveySlideUp(true);
															dispatch(replaceSelectedSurvey(item));
															dispatch(replaceSelectedDoc(doc));
														}}
													>
														<EcoMore 
															height={getResponsiveHeight(18)}
														/>
													</SvgButton>

												</TouchableOpacity>
											</>
										)
									} else {
										return null
									}
								}
							)) : (
						// <Text style={{
						// 	fontSize: getResponsiveHeight(14.5),
						// 	fontFamily: 'Poppins-Italic',
						// 	color: '#cccccc', 
						// 	marginTop: getResponsiveHeight(28),
						// 	textAlign: 'center',
						// }}>
						// 	No upcoming events...
						// </Text>
						null
					)}
				</View>

				<View style={{
					width: deviceWidth,
					borderBottomColor: 'rgba(204,204,204,0.24)',
					marginTop: getResponsiveHeight(4),
					borderBottomWidth: 1,
				}}/>
			</View>

			<View>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between', 
					paddingHorizontal: getResponsiveWidth(16),
					marginBottom: getResponsiveHeight(20),
					marginTop: getResponsiveHeight(20),
				}}>
					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
					}}>
						<View style={{
							alignItems: 'center',
							justifyContent: 'center',
							borderRadius: 9999,
							backgroundColor: '#4e4e4e',
							width: getResponsiveWidth(22),
							height: getResponsiveHeight(22),
							marginRight: getResponsiveWidth(8),
						}}>
							<EcoRequests />
						</View>
						<Text style={{
							fontSize: getResponsiveHeight(15.5),
							fontFamily: 'Poppins-SemiBold',
							color: '#F1F1F1',
						}}>
							Requests
						</Text>
					</View>
					<TouchableOpacity 
						onPress={() => setShowRequests(true)}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center',
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(15),
							fontFamily: 'Poppins-Medium',
							color: '#F1F1F1',
							marginRight: getResponsiveWidth(8),
						}}>
							{requests.length}
						</Text>
						<EcoContinue />
					</TouchableOpacity>
				</View>

				<View style={{
					paddingHorizontal: getResponsiveWidth(16),
				}}>
					{roles.length && userRole.role < 2 ?
						requests.map((request, index) => {
							return (
								<TouchableOpacity 
									key={index}
									onPress={() => handleSelectRequest(request)}
									style={{
										backgroundColor: '#2c2c2c',
										padding: getResponsiveHeight(12),
										borderRadius: 3,
										flexDirection: 'row',
										alignItems: 'center',
										marginBottom: getResponsiveHeight(12),
									}}
								>
									{request.destination === 'project' ?
										<EcoCopy />
										:
										<EcoMerge />
									}
									<View style={{
										flexDirection: 'column',
										marginLeft: getResponsiveWidth(12),
									}}>
										<Text
											style={{
												color: '#F1F1F1',
												fontFamily: 'Poppins-SemiBold',
												fontSize: getResponsiveHeight(13),
											}}
										>
											Incoming {request.destination === 'project' ? 'copy' : 'merge'} request
										</Text>

										<Text style={{
											fontSize: getResponsiveHeight(12),
											fontFamily: 'Poppins-Regular',
											color: '#f1f1f1',
											maxWidth: getResponsiveWidth(305),
											marginTop: getResponsiveHeight(4),
										}}>
											{request.userName}
										</Text>
									</View>
								</TouchableOpacity>
							)
						})
						:
						requests.filter(i => i.userEmail === userEmail).map((request, index) => {
							return (
								<View 
									key={index}
									onPress={() => handleSelectRequest(request)}
									style={{
										backgroundColor: '#2c2c2c',
										padding: getResponsiveHeight(12),
										borderRadius: 3,
										flexDirection: 'row',
										alignItems: 'center',
										marginBottom: getResponsiveHeight(12),
										justifyContent: 'space-between',
									}}
								>
									<View style={{
										flexDirection: 'row',
									}}>
										{request.destination === 'project' ?
											<EcoCopy />
											:
											<EcoMerge />
										}
										<View style={{
											flexDirection: 'column',
											marginLeft: getResponsiveWidth(12),
										}}>
											<Text
												style={{
													color: '#F1F1F1',
													fontFamily: 'Poppins-SemiBold',
													fontSize: getResponsiveHeight(13),
												}}
											>
												Pending {request.destination === 'project' ? 'copy' : 'merge'} request
											</Text>

											<Text style={{
												fontSize: getResponsiveHeight(12),
												fontFamily: 'Poppins-Regular',
												color: '#f1f1f1',
												maxWidth: getResponsiveWidth(305),
												marginTop: getResponsiveHeight(4),
											}}>
												{request.assetName} ➞ {request.destination === 'project' ? request.projectName : request.newAssetName}
											</Text>
										</View>
									</View>

									<SvgButton
										onPress={() => {
											setSelectedRequest(request);
											setShowMainNav(false);
											setWithdrawing(true);
										}}
									>
										<EcoTrashRed 
											height={getResponsiveHeight(18)}
											width={getResponsiveWidth(18)}
										/>
									</SvgButton>
								</View>
							)
						})
					}

				</View>
			</View>
		</>
  );
};

export default DataCenterExpanded;
