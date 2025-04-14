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
import { replaceInviteSearch, replaceFilteredGuests, openFocus, closeFocus, replaceEventTitle, replaceEventAllDay, replaceEventDateStart, replaceEventDateEnd, replaceEventTimeStart, replaceEventTimeEnd, replaceEventReminder, replaceEventRecur, replaceEventGuests, replaceEventDescription, replaceEventLocation, replaceEventColor, } from '../../../slices/projectRenderSlice';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';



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
			paddingHorizontal: getResponsiveWidth(16),
		}}>

    </View>
  );
};

export default Location;
