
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
import EventList from './pages/EventList';
import ProjectReminders from './popups/ProjectReminders';
import NewReminder from './popups/NewReminder';
import EditReminder from './popups/EditReminder';
import EventOptions from './popups/EventOptions';
import DeleteEvent from './popups/DeleteEvent';
import EditEvent from './pages/EditEvent';


const Alerts = () => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		isTablet,
    projects,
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
		showEventList, setShowEventList,
    showProjectReminders, setShowProjectReminders,
    showNewReminder, setShowNewReminder,
    showReminderProject, setShowReminderProject,
    showReminderColor, setShowReminderColor,
    showReminderTime, setShowReminderTime,
    showEditReminder, setShowEditReminder,
    showRequests, setShowRequests,
    showDeleteEvent, setShowDeleteEvent,
    showEventOptions, setShowEventOptions,
    showEditEvent, setShowEditEvent,
    eventColor,
    eventReminder,
    reminderProject,
    reminderColor,
    reminderTime,



    eventColors,
    eventReminders,



    handleSelectedColor,
    handleSelectedReminder,
    handleSelectedReminderProject,
    handleSelectedReminderColor,
    handleSelectedReminderTime,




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

      {showReminderColor &&
        <ColorPicker
          name='Select Color'
          selected={reminderColor}
          toggler={setShowReminderColor}
          auto={true}
          set={handleSelectedReminderColor}
          items={eventColors.map(color => (
            {
              label: color.label,
              value: color,
              color: color.color,
            }
          ))}
        />
      }

      {showReminderProject &&
        <Picker 
          name='Select project'
          toggler={setShowReminderProject}
          auto={true}
          selected={reminderProject}
          set={handleSelectedReminderProject}
          items={projects.map(project => (
            {
              label: project.projectName,
              value: project,
            }
          ))}
        />
      }

      {showReminderTime &&
        <Picker 
          name='Remind me before'
          selected={reminderTime}
          toggler={setShowReminderTime}
          auto={true}
          set={handleSelectedReminderTime}
          items={eventReminders.map(reminder => (
            {
              label: reminder.label,
              value: reminder,  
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

      {
        showEventList &&
          <EventList useAlertHelpers={helpers} />
      }

      {
        showProjectReminders &&
          <ProjectReminders useAlertHelpers={helpers} />
      }

      {
        showNewReminder &&
          <NewReminder useAlertHelpers={helpers} />
      }

      {
        showEditReminder &&
          <EditReminder useAlertHelpers={helpers} />
      }
      
      {
        showRequests &&
          <RequestPage useAlertHelpers={helpers} />
      }

      {
        showDeleteEvent &&
          <DeleteEvent useAlertHelpers={helpers} />
      }

      {
        showEventOptions &&
          <EventOptions useAlertHelpers={helpers} />
      }

      {
        showEditEvent &&
          <EditEvent useAlertHelpers={helpers} />
      }

      {showPreview && <PreviewPage useAlertHelpers={helpers} />}
    </>
  );
};

export default Alerts;
