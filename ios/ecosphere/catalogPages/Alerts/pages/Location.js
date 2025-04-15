import { Image, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import EcoSearch from '../../../assets/icons/EcoSearch.svg';
import EcoClear from '../../../assets/icons/EcoClear.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import DataCenterExpanded from './DataCenterExpanded';
import DataCenterCalendar from './DataCenterCalendar';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceInviteSearch, replaceFilteredGuests, openFocus, closeFocus, replaceEventTitle, replaceEventAllDay, replaceEventDateStart, replaceEventDateEnd, replaceEventTimeStart, replaceEventTimeEnd, replaceEventReminder, replaceEventRecur, replaceEventGuests, replaceEventDescription, replaceEventLocation, replaceEventColor, } from '../../../slices/projectRenderSlice';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { Input } from '@rneui/base';



const Location = ({useAlertHelpers}) => {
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
		showLocation, setShowLocation,
		locationSearchValue, setLocationSearchValue,
		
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
			backgroundColor: '#1e1e1e',
			zIndex: 20,
			position: 'absolute',
			//paddingHorizontal: getResponsiveWidth(16),
		}}>
			<TouchableOpacity
				onPress = {() => setShowLocation(false)}
				style={{
					marginTop: getResponsiveHeight(44),
					paddingHorizontal: getResponsiveWidth(16),
					marginBottom: getResponsiveHeight(16),
					flexDirection: 'row',
					alignItems: 'center',
				}}
			>
				<EcoBack 
					height={getResponsiveHeight(17)} 
					width={getResponsiveWidth(12)}
				/>
				<Text style={{
					fontSize: getResponsiveHeight(12),
					fontFamily: 'Poppins-Regular',
					color: '#f1f1f1',
					marginLeft: getResponsiveWidth(8),
				}}>
					Back
				</Text>
			</TouchableOpacity>
			<GooglePlacesAutocomplete 
				placeholder='Search locations'
				keepResultsAfterBlur={true}
				autoFocus={false}
				fetchDetails={true}
				onPress={(data, details = null) => {
					dispatch(replaceEventLocation(data.description));
					setShowLocation(false)
				}}
				query={{ key: 'AIzaSyB9lzomKWxCr-zWY5HSXVkDd7RN6srZaWY' }}
				renderRow={(rowData) => {
					const title = rowData.structured_formatting.main_text;
					const address = rowData.structured_formatting.secondary_text;
					return (
						<View
							style={{
								backgroundColor: '#1e1e1e',
								flex: 1,
								height: getResponsiveHeight(56),
							}}
						>
							<Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Medium', color: '#f1f1f1', marginBottom: getResponsiveHeight(8) }}>
								{title}
							</Text>
							<Text style={{ fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-Medium', color: '#cccccc' }}>{address}</Text>
						</View>
					);
				}}
				styles={{
					row: {
						backgroundColor: '#1e1e1e',
						paddingBottom: getResponsiveHeight(0),
					},
					description: {
						color: '#f1f1f1',
					},
					poweredContainer: {
						opacity: 0,
					},
					textInput: {
						backgroundColor: '#0d0d0d',
						color: '#f1f1f1',
						fontSize: getResponsiveHeight(13.5),
						borderColor: 'rgba(204,204,204,0.4)',
						borderWidth: 1,
						borderRadius: 3,
						flex: 1,
						fontFamily: 'Lato-Regular',
						height: getResponsiveHeight(32),
						alignItems: 'center',
					},
					predefinedPlacesDescription: {
						color: '#1faadb',
					},
				}}
				textInputProps={{
					InputComp: Input,
					placeholderTextColor: '#cccccc',
					errorStyle: { color: 'red' },
					inputContainerStyle: {
						borderBottomWidth: 0,
					},
					value: locationSearchValue,
					onChange: setLocationSearchValue,
					inputStyle: {
						paddingLeft: getResponsiveWidth(40),
					},
					rightIcon: locationSearchValue ? (
						<Pressable onPress={() => setLocationSearchValue('')}>
							<EcoClear />
						</Pressable>
					) : null,
					leftIcon: 
						<EcoSearch 
							height={getResponsiveHeight(18)} 
							width={getResponsiveWidth(18)}
						/>,
					leftIconContainerStyle: {
						position: 'absolute',
						left: getResponsiveWidth(12),
						bottom: getResponsiveHeight(1),
						zIndex: 1000,
					},
					rightIconContainerStyle: {
						position: 'absolute',
						right: getResponsiveWidth(12),
						bottom: getResponsiveHeight(1),
					},
				}}
			/>

    </View>
  );
};

export default Location;
