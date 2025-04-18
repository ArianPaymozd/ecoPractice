import { Pressable, Text, Touchable, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import EcoContinue from '../../../assets/icons/EcoContinue.svg';
import EcoMore2 from '../../../assets/icons/EcoMore2.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';



const DataCenterExpanded = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
  } = useUniversalState();

  const {
		showDCDrag, setShowDCDrag,
		showDCCalendar, setShowDCCalendar,
		showEventDetails, setShowEventDetails,
		events,
  } = useAlertHelpers

	const dispatch = useDispatch();

	//to save between drag and drag order, maybe put everything (design) into an array state and update it per drag changes?

  return (
    <>
		{console.log('eventddddds', events)}
			<View>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between', 
					paddingHorizontal: getResponsiveWidth(16),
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
							fontSize: getResponsiveHeight(14.5),
							fontFamily: 'Poppins-SemiBold',
							color: '#F1F1F1',
						}}>
							Events/Schedule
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
							fontSize: getResponsiveHeight(14),
							fontFamily: 'Poppins-Medium',
							color: '#F1F1F1',
							marginRight: getResponsiveWidth(8),
						}}>
							{events.length}
						</Text>
						<EcoContinue />
					</TouchableOpacity>
				</View>
				
				{events.length > 0 ? (
					events.sort((a,b) => a.eventDateStart - b.eventDateStart)
					.slice(0, 3)
					.map((event, index) => {
						const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
						const date = new Date(event.eventDateStart * 1000);
						const day = days[date.getDay()];

						return (
							<TouchableOpacity
								key={index}
								onPress = {() => {setShowEventDetails(true)}}
								style={{
									backgroundColor: '#2c2c2c',
									padding: getResponsiveHeight(12),
									borderRadius: 3,
									justifyContent: 'space-between',
									flexDirection: 'row',
									alignItems: 'center',
								}}
							>
								<View style={{
									flexDirection: 'row',
								}}>
									<View style={{
										flexDirection: 'column',
										alignItems: 'flex-start',
										marginRight: getResponsiveWidth(20),
									}}>
										<Text style={{
											fontSize: getResponsiveHeight(13),
											fontFamily: 'Poppins-Regular',
											color: '#ededed',
										}}>
											{event.eventDateStart}
										</Text>
										<Text style={{
											fontSize: getResponsiveHeight(12),
											fontFamily: 'Poppins-Regular',
											color: '#ededed',
										}}>
											{day}
										</Text>
									</View>

									<View style={{
										maxWidth: getResponsiveWidth(223),
										flexDirection: 'column',
										alignItems: 'flex-start',
										backgroundColor: event.eventColor.color !== '#8f8f8f' ? event.eventColor.color : 'transparent',
										borderRadius: 2, 
										paddingVertical: getResponsiveHeight(4),
										paddingHorizontal: getResponsiveWidth(8),
									}}>
										<Text style={{
											fontSize: getResponsiveHeight(13),
											fontFamily: 'Poppins-Medium',
											color: event.eventColor.color !== '#8f8f8f' ? '#171717' : '#f1f1f1',
											maxWidth: getResponsiveWidth(207),
										}}>
											{event.eventTitle}
										</Text>

										{event.eventTimeStart && event.eventTimeEnd && (
											<Text style={{
												fontSize: getResponsiveHeight(11),
												fontFamily: 'Poppins-Regular',
												color: event.eventColor.color !== '#8f8f8f' ? '#171717' : '#f1f1f1',
												maxWidth: getResponsiveWidth(207),
											}}>
												{`${event.eventTimeStart} - ${event.eventTimeEnd}`}
											</Text>
										)}

										{event.eventLocation && (
											<Text style={{
												fontSize: getResponsiveHeight(11),
												fontFamily: 'Poppins-Regular',
												color: event.eventColor.color !== '#8f8f8f' ? '#171717' : '#f1f1f1',
												maxWidth: getResponsiveWidth(207),
											}}>
												{event.eventLocation}
											</Text>
										)}

									</View>
								</View>

								<TouchableOpacity>
									<EcoMore2 />
								</TouchableOpacity>
							</TouchableOpacity>
						)
					}
				)) : (
					<Text style={{
						fontSize: getResponsiveHeight(14.5),
						fontFamily: 'Poppins-Italic',
						color: '#cccccc', 
						marginTop: getResponsiveHeight(28),
						textAlign: 'center',
					}}>
						No upcoming events...
					</Text>
				)}

				<View style={{
					width: deviceWidth,
					borderBottomColor: 'rgba(204,204,204,0.24)',
					marginTop: getResponsiveHeight(24),
					borderBottomWidth: 1,
				}}/>
			</View>
		</>
  );
};

export default DataCenterExpanded;
