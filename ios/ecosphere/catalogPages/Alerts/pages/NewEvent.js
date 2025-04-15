import { Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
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
import { replaceEventTitle, replaceEventAllDay, replaceEventDateStart, replaceEventDateEnd, replaceEventTimeStart, replaceEventTimeEnd, replaceEventReminder, replaceEventRecur, replaceEventGuests, replaceEventDescription, replaceEventLocation, replaceEventColor, } from '../../../slices/projectRenderSlice';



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
  } = useUniversalState();

	const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
		showInvite, setShowInvite,
		showLocation, setShowLocation,
		showColorPicker, setShowColorPicker,
		eventTitle,
		eventLocation,
		eventDescription,
		eventGuests,
		eventRecur,
		eventReminder,
		eventTimeStart,
		eventTimeEnd,
		eventDateStart,
		eventDateEnd,
		eventAllDay,
		eventColor,
		events,



		handleCreateEvent,
  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
    <View style={{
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
				<TouchableOpacity
					onPress={() => setShowNewEvent(false)}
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
				<TouchableOpacity>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						color: '#76B1CC',
						fontFamily: 'Poppins-SemiBold',
					}}>
						Create
					</Text>
				</TouchableOpacity>
			</View>

			<ScrollView style={{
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
							marginBottom: getResponsiveHeight(12),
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
						marginTop: getResponsiveHeight(28),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(12),
						}}>
							Timeframe *
						</Text>
						<View style={{
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
						}}>
							<Text style={{
								fontSize: getResponsiveHeight(14),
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
						<View>

						</View>
						
					</View>

					<View style={{
						marginTop: getResponsiveHeight(24),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(20),
						}}>
							Invite
						</Text>
						<TouchableOpacity
							onPress = {() => setShowInvite(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(12),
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
						marginTop: getResponsiveHeight(24),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(20),
						}}>
							Location
						</Text>
						<TouchableOpacity
							onPress = {() => setShowLocation(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(12),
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
						marginTop: getResponsiveHeight(24),
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							color: '#f1f1f1',
							fontFamily: 'Poppins-Regular',
							marginBottom: getResponsiveHeight(20),
						}}>
							Color
						</Text>
						<TouchableOpacity
							onPress = {() => setShowColorPicker(true)}
							style={{
								borderBottomColor: '#717171',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(12),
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
						{console.log('collaaaaa', eventColor)}
					</View>
				</Pressable>
			</ScrollView>
    </View>
  );
};

export default NewEvent;
