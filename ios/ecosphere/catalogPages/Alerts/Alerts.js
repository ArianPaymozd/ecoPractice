
import { Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';
import { useDispatch, useSelector } from 'react-redux';
import { useUniversalState } from '../../../Context';
import { replaceEventColor } from '../../slices/projectRenderSlice';
import Picker from '../../../universalComponents/Picker';
import ColorPicker from '../../../universalComponents/ColorPicker';
import DataCenter from './pages/DataCenter';
import useProjectHelpers from '../Projects/useProjectHelpers';
import DataCenterCalendar from './pages/DataCenterCalendar';
import NewEvent from './pages/NewEvent';
import Invite from './pages/Invite';
import Location from './pages/Location';
import LeaveNewEvent from './popups/LeaveNewEvent';
import EventDetails from './popups/EventDetails';
import SurveyOptions from './popups/SurveyOptions';


const Alerts = () => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		isTablet,
  } = useUniversalState();

  const helpers = useAlertHelpers()

  const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
    showInvite,
    showLocation, setShowLocation,
    showReminder, setShowReminder,
    showColorPicker, setShowColorPicker,
    showLeaveNewEvent, setShowLeaveNewEvent,
    showEventDetails, setShowEventDetails,
    showSurveySlideUp, setShowSurveySlideUp,
		showEventSlideUp, setShowEventSlideUp,
    eventColor,
    eventReminder,



    eventColors,
    eventReminders,



    handleSelectedColor,
    handleSelectedReminder




  } = helpers

  const dispatch = useDispatch();

  return (
    <>
      <DataCenter useAlertHelpers={helpers} />

      {showDCCalendar && <DataCenterCalendar useAlertHelpers={helpers} />}

      {showNewEvent && <NewEvent useAlertHelpers={helpers} />}

      {showInvite && <Invite useAlertHelpers={helpers} />}

      {showLocation && <Location useAlertHelpers={helpers} />}

      {showColorPicker && 
        <ColorPicker
          name='Select Color'
          selected={eventColor}
          toggler={setShowColorPicker}
          auto={true}
          set={handleSelectedColor}
          items={eventColors.map(color => (
            {
              label: color.label,
              value: color,
              color: color.color,
            }
          ))}
        />
      }

      {showReminder &&
        <Picker 
          name='Remind me before'
          selected={eventReminder}
          toggler={setShowReminder}
          auto={true}
          set={handleSelectedReminder}
          items={eventReminders.map(reminder => (
            {
              label: reminder.label,
              value: reminder,  
            }
          ))}
        />
      }

      {showLeaveNewEvent && 
        <LeaveNewEvent useAlertHelpers={helpers} />
      }

      {showEventDetails &&
        <EventDetails useAlertHelpers={helpers} />
      }

      {showSurveySlideUp &&
        <SurveyOptions useAlertHelpers={helpers} />
      }
      
      {/* {showPreview && <PreviewPage useAlertHelpers={helpers} />} */}
    </>
  );
};

export default Alerts;
