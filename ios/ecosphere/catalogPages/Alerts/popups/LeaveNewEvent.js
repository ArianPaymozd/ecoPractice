import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import Popup from '../../../../ecoUI/Popup';
import EcoButton from '../../../../ecoUI/EcoButton';



const LeaveNewEvent = ({useAlertHelpers}) => {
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
		<Popup
			title='Discard New Event'
			subtext='Are you sure you want to discard this event?'
		>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
			}}>
				<EcoButton 
					subtext={'Cancel'}
					borderColor='#707070'
					border={true}
					onPress={() => 
						setShowLeaveNewEvent(false)
					}
				/>
				<EcoButton 
					subtext={'Discard'}
					color={'#CF6679'}
					onPress={ () => {
						handleClearEventForm();
            setShowLeaveNewEvent(false);
						setShowNewEvent(false);
					}}
				/>
			</View>
		</Popup>
  );
};

export default LeaveNewEvent;
