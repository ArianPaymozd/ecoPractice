import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import Popup from '../../../../ecoUI/Popup';
import EcoButton from '../../../../ecoUI/EcoButton';
import SlideUp from '../../../../universalComponents/SlideUp';



const EventDetails = ({useAlertHelpers}) => {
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
		showEventDetails, setShowEventDetails,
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
		<SlideUp>

		</SlideUp>
  );
};

export default EventDetails;
