import { Image, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoClear from '../../../assets/icons/EcoClear.svg';
import EcoCameraModeAlbum from '../../../assets/icons/EcoCameraModeAlbum.svg';
import EcoDeleteTick from '../../../assets/icons/EcoDeleteTick.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import DataCenterExpanded from './DataCenterExpanded';
import DataCenterCalendar from './DataCenterCalendar';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceInviteSearch, replaceFilteredGuests, openFocus, closeFocus, replaceEventTitle, replaceEventAllDay, replaceEventDateStart, replaceEventDateEnd, replaceEventTimeStart, replaceEventTimeEnd, replaceEventReminder, replaceEventGuests, replaceEventDescription, replaceEventLocation, replaceEventColor, } from '../../../slices/projectRenderSlice';



const Invite = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		isTablet,
  } = useUniversalState();

	const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
		showInvite, setShowInvite,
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
		inviteSearch,
		filteredGuests,
		isFocused,



		handleCreateEvent,
		handleInviteSearch,
		handleRemoveGuest,
		handleAddGuest,
  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#171717',
			zIndex: 30,
			position: 'absolute',
			paddingHorizontal: getResponsiveWidth(16),
		}}>
			<TouchableOpacity 
				onPress={() => {
					setShowInvite(false);
					dispatch(closeFocus());
					dispatch(replaceInviteSearch(''));
					dispatch(replaceFilteredGuests([]));
				}}
				style={{
					marginTop: getResponsiveHeight(52),
					alignItems: 'flex-end',
				}}
			>
				<Text style={{
					color: '#76B1CC',
					fontSize: getResponsiveHeight(14),
					fontFamily: 'Poppins-SemiBold',
				}}>
					Done
				</Text>
			</TouchableOpacity>

			<View style={{
				borderWidth: 1,
				borderColor: isFocused ? '#3886C7' : '#5d5d5d',
				borderRadius: 3,
				paddingVertical: getResponsiveHeight(8),
				marginTop: getResponsiveHeight(12),
				flexDirection: 'row',
				alignItems: 'center',
				justifyContent: 'space-between',
				paddingHorizontal: isFocused ? getResponsiveWidth(16) : getResponsiveWidth(12),
				backgroundColor: '#0d0d0d',
			}}>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					flex: 1, 
				}}>
					{!isFocused &&
						<EcoSearch
							width={getResponsiveWidth(18)}
							height={getResponsiveHeight(18)}
						/>
					}
					<TextInput 
						keyboardAppearance="dark"
						style={{
							fontFamily: 'Lato-Regular',
							fontSize: getResponsiveHeight(14),
							color: '#f1f1f1',
							marginLeft: isFocused ? 0 : getResponsiveWidth(14),
							flex: 1, 
						}}
						value={inviteSearch}
						onChangeText={handleInviteSearch}
						onFocus={() => dispatch(openFocus())}
						onBlur={() => dispatch(closeFocus())}
						placeholder="Search guests"
						placeholderTextColor='#7c7c7c'
						placeholderStyle='Lato-Regular'
					/>
				</View>
					{(inviteSearch.length > 0 || isFocused) &&
						<TouchableOpacity onPress={() => dispatch(replaceInviteSearch(''))}>
							<EcoClear/>
						</TouchableOpacity>
					}
			</View>

			<ScrollView style={{
				height: getResponsiveHeight(711),
			}}>
				<Pressable>
				{filteredGuests.length > 0 && inviteSearch.length > 0 ? 
					<View style={{
						marginTop: getResponsiveHeight(20),
					}}>
						<Text style={{
							color: '#cccccc',
							fontFamily: 'Poppins-SemiBold',
							fontSize: getResponsiveHeight(12.5),
						}}>
							MEMBERS - {filteredGuests.length}
						</Text>
						<View style={{
							marginTop: getResponsiveHeight(8),
						}}>
							{filteredGuests.map((guest, index) => {
								if (!guest.name) return '';

								const parts = guest.name.trim().split(/\s+/);
								const firstNameInitial = parts[0]?.charAt(0) || '';
								const lastNameInitial = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
							
								const initials = (firstNameInitial + lastNameInitial).toUpperCase();
							
								return (
									<View
										key={index}
										style={{
											flexDirection: 'row',
											alignItems: 'center',
											justifyContent: 'space-between',
											paddingVertical: getResponsiveHeight(12),
											borderBottomColor: 'rgba(204, 204, 204, 0.24)',
											borderBottomWidth: 1, 
										}}
									>
										<View style={{
											flexDirection: 'row',
											alignItems: 'center',
										}}>
											{guest.pfp ?
											<Image 
												source={{uri: guest.pfp}}
												style={{
													borderRadius: 9999,
													width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
													height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
												}}
											/>
											:
											<View style={{
												borderRadius: 9999,
												width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
												height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
												backgroundColor: '#4b4b4b',
												alignItems: 'center',
												justifyContent: 'center',
											}}>
												{/* <EcoCameraModeAlbum 
													width={getResponsiveWidth(14)}
													height={getResponsiveHeight(14)}
													stroke={'#cccccc'}
												/> */}
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#f1f1f1',
												}}>
													{initials}
												</Text>
											</View>
										}
										<Text style={{
											fontSize: getResponsiveHeight(13),
											fontFamily: 'Poppins-Regular',
											color: '#f1f1f1',
											marginLeft: getResponsiveWidth(12),
										}}>
											{guest.name}
										</Text>
										</View>

										<TouchableOpacity onPress={() => handleAddGuest(guest)}>
											<Text style={{
												fontSize: getResponsiveHeight(13),
												fontFamily: 'Poppins-Medium',
												color: '#76B1CC',
											}}>
												Invite
											</Text>
										</TouchableOpacity>
									</View>
								)
							})}
						</View>
					</View>
					:
					eventGuests.length > 0 ?
						<View style={{
							marginTop: getResponsiveHeight(20),
						}}>
							<Text style={{
								color: '#cccccc',
								fontFamily: 'Poppins-SemiBold',
								fontSize: getResponsiveHeight(12.5),
							}}>
								INVITED - {eventGuests.length}
							</Text>
							<View style={{
								marginTop: getResponsiveHeight(8),
							}}>
								{eventGuests.map((guest, index) => {
									return (
										<View
											key={index}
											style={{
												flexDirection: 'row',
												alignItems: 'center',
												justifyContent: 'space-between',
												paddingVertical: getResponsiveHeight(12),
												borderBottomColor: 'rgba(204, 204, 204, 0.24)',
												borderBottomWidth: 1, 
											}}
										>
											<View style={{
												flexDirection: 'row',
												alignItems: 'center',
											}}>
												{guest.pfp ?
												<Image 
													source={{uri: guest.pfp}}
													style={{
														borderRadius: 9999,
														width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
														height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													}}
												/>
												:
												<View style={{
													borderRadius: 9999,
													width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
													height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													backgroundColor: '#4b4b4b',
													alignItems: 'center',
													justifyContent: 'center',
												}}>
													<EcoCameraModeAlbum 
														width={getResponsiveWidth(14)}
														height={getResponsiveHeight(14)}
														stroke={'#cccccc'}
													/>
												</View>
											}
											<Text style={{
												fontSize: getResponsiveHeight(13),
												fontFamily: 'Poppins-Regular',
												color: '#f1f1f1',
												marginLeft: getResponsiveWidth(12),
											}}>
												{guest.name}
											</Text>
											</View>

											<Pressable onPress={() => handleRemoveGuest(guest)}>
												<EcoDeleteTick />
											</Pressable>
										</View>
									)
								})}
							</View>
						</View>
						: (eventGuests.length === 0 && inviteSearch.length === 0 && isFocused) || filteredGuests.length === 0 ?
							null
						:
						<View style={{
							justifyContent: 'center',
							alignItems: 'center',
						}}>
							<Text style={{
								color: '#cccccc',
								fontFamily: 'Poppins-Italic',
								fontSize: getResponsiveHeight(14),
								textAlign: 'center',
								marginTop: getResponsiveHeight(711)/2 - getResponsiveHeight(20),
							}}>
								Nothing to see here...
							</Text>
						</View>

				}
				</Pressable>
			</ScrollView>

    </View>
  );
};

export default Invite;
