import { useUniversalState } from '../../../Context';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../../Context';
import Config from '../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg } from '../../helpers/fetchHelpers';
import { useDispatch, useSelector } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../slices/globalValuesSlice';
import { replaceSelectedEvent, selectSelectedEvent, replaceReminderProject, replaceReminderColor, replaceReminderTime, selectReminderTime, selectReminderColor, selectReminderProject, selectCalendarDays, selectCurrentYear, selectCurrentMonth, replaceCalendarDays, replaceCurrentYear, replaceCurrentMonth, selectSelectedSurvey, selectSelectedDoc, replaceAllForms, selectAllForms, replaceSchedule, selectSchedule, selectStartTimeMath, selectEndTimeMath, replaceEndTimeMath, replaceStartTimeMath, replaceEventDescription, replaceEventLocation, replaceEventTitle, replaceEventAllDay, replaceEventTimeEnd, replaceEventTimeStart, replaceEventDateEnd, replaceEventDateStart, replaceEventReminder, replaceEventColor, replaceEventGuests, openFocus, closeFocus, replaceInviteSearch, replaceFilteredGuests,selectIsFocused, selectInviteSearch, selectFilteredGuests, selectEventColor, selectEventLocation, selectEventDescription, selectEventGuests, selectEventReminder, selectEventTimeEnd, selectEventTimeStart, selectEventDateEnd, selectEventDateStart, selectEventAllDay, selectEventTitle } from '../../slices/projectRenderSlice';
import { replaceEvents, selectEvents, replaceProjects } from '../../../slices/globalDataSlice';
import Fuse from 'fuse.js';
import { refresh } from '@react-native-community/netinfo';
import { datetime } from 'rrule';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { replaceProjectsModel } from '../../LocalData/sphereSlice';


const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
const REACT_APP_ECOSNAP_SERVER = Config.ECOSNAP_SERVER;

const useAlertHelpers = () => {

  // CONTEXT VALUES
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    orgs,
    userEmail,
    orgCode,
    roles,
    timeConverter, 
    projects,
  } = useUniversalState();

  const dispatch = useDispatch();
      
      
      
      
  // STATE VALUES
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [previewAsset, setPreviewAsset] = useState(null);
  const [previewAssetImages, setPreviewAssetImages] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showRequests, setShowRequests] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [denying, setDenying] = useState(false);
  const [requestState, setRequestState] = useState('incoming');
  const [requests, setRequests] = useState([]);
  const [showDCDrag, setShowDCDrag] = useState(false);
  const [showDCCalendar, setShowDCCalendar] = useState(false);
  const [gridCalendar, setGridCalendar] = useState(false);
  const [showNewEvent, setShowNewEvent] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [locationSearchValue, setLocationSearchValue] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [showDateStartPicker, setShowDateStartPicker] = useState(false);
  const [showDateEndPicker, setShowDateEndPicker] = useState(false);
  const [showTimeStartPicker, setShowTimeStartPicker] = useState(false);
  const [showTimeEndPicker, setShowTimeEndPicker] = useState(false);
  const [selectedStartTime, setSelectedStartTime] = useState(new Date()); 
  const [selectedEndTime, setSelectedEndTime] = useState(new Date());
  const [formattedStartTime, setFormattedStartTime] = useState('');
  const [formattedEndTime, setFormattedEndTime] = useState('');
  const [selectedEvery, setSelectedEvery] = useState(0)
  const [selectedFrequency, setSelectedFrequency] = useState(null)
  const [repeatRule, setRepeatRule] = useState({})
  const [showRepeat, setShowRepeat] = useState(false);
  const [showLeaveNewEvent, setShowLeaveNewEvent] = useState(false);
  const [showEventDetails, setShowEventDetails] = useState(false); 
  const [showSurveySlideUp, setShowSurveySlideUp] = useState(false);
  const [showEventSlideUp, setShowEventSlideUp] = useState(false);
  const [showDeleteReminder, setShowDeleteReminder] = useState(false);
  const [showEventList, setShowEventList] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [showProjectReminders, setShowProjectReminders] = useState(false);
  const [showNewReminder, setShowNewReminder] = useState(false);
  const [showReminderProject, setShowReminderProject] = useState(false);
  const [showReminderColor, setShowReminderColor] = useState(false);
  const [showReminderTime, setShowReminderTime] = useState(false);
  const [showEditReminder, setShowEditReminder] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showEventOptions, setShowEventOptions] = useState(false);
  const [showMore, setShowMore] = useState(0);
  const [showDeleteEvent, setShowDeleteEvent] = useState(false);
  const [showEditEvent, setShowEditEvent] = useState(false);

  const eventTitle = useSelector(selectEventTitle);
  const eventLocation = useSelector(selectEventLocation);
  const eventDescription = useSelector(selectEventDescription);
  const eventGuests = useSelector(selectEventGuests);
  const eventReminder = useSelector(selectEventReminder);
  const eventTimeStart = useSelector(selectEventTimeStart);
  const eventTimeEnd = useSelector(selectEventTimeEnd);
  const eventDateStart = useSelector(selectEventDateStart);
  const eventDateEnd = useSelector(selectEventDateEnd);
  const eventAllDay = useSelector(selectEventAllDay);
  const eventColor = useSelector(selectEventColor);
  const inviteSearch = useSelector(selectInviteSearch);
  const filteredGuests = useSelector(selectFilteredGuests);
  const isFocused = useSelector(selectIsFocused);
  const events = useSelector(selectEvents);
  const startTimeMath = useSelector(selectStartTimeMath);
  const endTimeMath = useSelector(selectEndTimeMath);
  const schedule = useSelector(selectSchedule);
  const allForms = useSelector(selectAllForms);
  const selectedSurvey = useSelector(selectSelectedSurvey);
  const selectedDoc = useSelector(selectSelectedDoc);
  const currentYear = useSelector(selectCurrentYear);
  const currentMonth = useSelector(selectCurrentMonth);
  const calendarDays = useSelector(selectCalendarDays);
  const reminderProject = useSelector(selectReminderProject);
  const reminderColor = useSelector(selectReminderColor);
  const reminderTime = useSelector(selectReminderTime);
  const selectedEvent = useSelector(selectSelectedEvent);
      
      
  // REFS
      
      
      
      
  // CONSTANTS
  const dirs = [
    { label: 'North', value: 'N' },
    { label: 'North East', value: 'NE' },
    { label: 'East', value: 'E' },
    { label: 'South East', value: 'SE' },
    { label: 'South', value: 'S' },
    { label: 'South West', value: 'SW' },
    { label: 'West', value: 'W' },
    { label: 'North West', value: 'NW' },
  ];

  const eventColors = [
    {color: '#808080', label: 'None'},
    {color: '#B89D9D', label: 'Pale Rose'},
    {color: '#C7D3D6', label: 'Moonstone'},
    {color: '#D1CBC1', label: 'Dawn'},
    {color: '#EAE6E2', label: 'Pearl'},
    {color: '#C6A4D6', label: 'Lavender'}, 
    {color: '#C6A4D6', label: 'Lilac'},
    {color: '#A3C8FF', label: 'Blue'},
    {color: '#B8E0F6', label: 'Aqua'},
    {color: '#A7E3D4', label: 'Mint'},
    {color: '#A9D6B7', label: 'Green'},
    {color: '#B5C7A1', label: 'Sage'}, 
    {color: '#F9E79F', label: 'Yellow'},
    {color: '#FFD8B1', label: 'Peach'},
    {color: '#FFB6A1', label: 'Coral'},
    {color: '#D9A7A1', label: 'Blush'},
    {color: '#E7C7C7', label: 'Rose Quartz'},
    {color: '#F5C6D0', label: 'Cherry Blossom'},
    {color: '#F7B8D1', label: 'Pink'},
    {color: '#E4A7C1', label: 'Mauve'},
  ]

  const eventReminders = [
    {label: 'None', value: null},
    {label: '0 minutes', value: 0},
    {label: '5 minutes', value: 300},
    {label: '10 minutes', value: 600},
    {label: '15 minutes', value: 900},
    {label: '30 minutes', value: 1800},
    {label: '1 hour', value: 3600},
    {label: '2 hours', value: 7200},
    {label: '3 hours', value: 10800},
    {label: '4 hours', value: 14400},
    {label: '5 hours', value: 18000},
    {label: '6 hours', value: 21600},
    {label: '7 hours', value: 25200},
    {label: '8 hours', value: 28800},
    {label: '9 hours', value: 32400},
    {label: '10 hours', value: 36000},
    {label: '11 hours', value: 39600},
    {label: '12 hours', value: 43200},
    {label: '18 hours', value: 64800},
    {label: '1 day', value: 86400},
    {label: '2 days', value: 172800},
    {label: '3 days', value: 259200},
    {label: '4 days', value: 345600},
    {label: '1 week', value: 604800},
    {label: '2 weeks', value: 1209600},
  ]


  const fuseOptions = {
    keys: ['name'],
    includeScore: true, 
    threshold: 0.5,
    ignoreLocation: true,
    minMatchCharLength: 1,
  }

  const fuseGuests = new Fuse(
    roles,
    fuseOptions
  )
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    if (requestState === 'incoming') {
      returnIncomingRequests();
    } else {
      returnPendingRequests();
    }
  }, [requestState]);

  useEffect(() => {
    if (selectedFrequency === 'null') {
      setSelectedFrequency(null);
      setSelectedEvery(0);
    }
  }, [selectedFrequency])

  useEffect(() => {
    if (eventDateEnd && eventDateStart) {
      dispatch(replaceEndTimeMath(eventDateEnd + eventTimeEnd));
      dispatch(replaceStartTimeMath(eventDateStart + eventTimeStart));
    } else if (eventDateStart) {
      dispatch(replaceStartTimeMath(eventDateStart + eventTimeStart));
    } else if (eventTimeStart && eventTimeEnd) {
      dispatch(replaceEndTimeMath(eventTimeEnd));
      dispatch(replaceStartTimeMath(eventTimeStart));
    }

  }, [eventDateEnd, eventDateStart, eventTimeStart, eventTimeEnd]);

  useEffect(() => {
    returnSchedule();
  }, [projects, events]);

  useEffect(() => {
    handleGenerateCalendarArray(currentYear, currentMonth);
  }, [currentYear, currentMonth]);


      
  // FUNCTIONS
  const returnIncomingRequests = async () => {
    let requestsArr = []
    const retrievedOrgs = []
    for (const org of orgs) {
      const requestsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/org-requests`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orgCode: org.orgCode }),
      });
      const requests = await requestsData.json();
      requestsArr = [...requestsArr, ...requests];
    }
    setRequests(requestsArr);
  };

  const returnPendingRequests = async () => {
    const requestsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/user-requests`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userEmail: userEmail }),
    });
    const requests = await requestsData.json();
    setRequests(requests);
  };

  const returnSchedule = async () => {
    let surveys = []
    let data = []
    let forms = []

    const projectForms = await fetch(`${Config.ECODOCS_SERVER}/api/forms/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });

    const formsJson = await projectForms.json()
    forms.push(formsJson);
    const formsData = forms.flat();
    const finalForms = formsData.filter((form) =>
      form.archived !== true
    )
    dispatch(replaceAllForms(finalForms));

    for (const project of projects) {
      const projectDocs = await fetch(`${Config.ECODOCS_SERVER}/api/surveys/get`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        },
        body: JSON.stringify(
          {
            projectID: project.projectID,
          }
        ),
      });
      const surveysJson = await projectDocs.json()
      surveys.push(surveysJson);
    }

    const surveyData = surveys.flat();

    surveyData.filter((survey) => 
      survey.archived !== true
      && survey.userEmail === userEmail  
      && survey.dueOn > (Date.now() / 1000)
      && survey.completed !== true
    ).map((survey) => {
      data.push(survey)
    })

    events.map((event => {
      data.push(event)
    }))
    
    const sortedData = data.sort((a, b) => {
      const aTimestamp = a.dueOn ?? a.eventDataStart;
      const bTimestamp = b.dueOn ?? b.eventDataStart;
      return aTimestamp - bTimestamp;
    })

    dispatch(replaceSchedule(sortedData));

  }
      
  const getFormattedStartTime = () => {
    if (eventTimeStart !== null) {
      const [time, period] = timeConverter(eventTimeStart).time.split(' ')
      const [hours, minutes] = time.split(':');
      const formattedTime = `${hours}:${minutes} ${period}`;
      setFormattedStartTime(formattedTime);
    }
  }

  const getFormattedEndTime = () => {
    if (eventTimeEnd !== null) {
      const [time, period] = timeConverter(eventTimeEnd).time.split(' ')
      const [hours, minutes] = time.split(':');
      const formattedTime = `${hours}:${minutes} ${period}`;
      setFormattedEndTime(formattedTime);
    }
  }
      
      
  // HANDLERS
	const handleGridDayPress = (day) => {
    const eventsOnDate = schedule.filter(event => {
			const timestamp = event.dueOn || event.dateFrameStart;
      const dayStart = Math.floor(new Date(currentYear, currentMonth - 1, day).getTime() / 1000);
			const nextDay = Math.floor(new Date(currentYear, currentMonth - 1, day + 1).getTime() / 1000) - 1;
      return timestamp >= dayStart && timestamp <= nextDay;
		});
    
    setSelectedEvents(eventsOnDate);
    setShowEventList(true);
  };

  const handleGenerateCalendarArray = (mockYear, mockMonth) => {
    const monthIndex   = mockMonth - 1;
    const daysInMonth  = new Date(mockYear, mockMonth, 0).getDate(); //1-31
    const firstDayIdx  = new Date(mockYear, monthIndex, 1).getDay(); //1-7 of exact month
  
    const cal = Array(42).fill(null); //[null, null, null]

    for (let d = 1; d <= daysInMonth; d++) {
      cal[firstDayIdx + (d - 1)] = d;
    }

    dispatch(replaceCalendarDays(cal));
  }

  const handleRemoveSurveyReminder = async(survey) => {

  }

  const handleDeleteEvent = async (event) => {
    {console.log('event', event)}
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          eventID: event.eventID,
        }
      ),
    });

    const newEvents = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      },
      body: JSON.stringify(
        {
          orgCode: orgCode,
        }
      ),
    });

    const eventsJson = await newEvents.json();
    dispatch(replaceEvents(eventsJson));
    
    setShowDeleteEvent(false);
    setShowEventOptions(false);
    dispatch(replaceSelectedEvent(null));
    dispatch(replacePopupMsg({ message: `Event deleted.`, success: false }));
    dispatch(triggerPopupMsgClear());

  }

  const handleEditRule = (key, value) => {
    let rule = repeatRule
    if (key === "freq") {
      const newRule = {
        freq: value,
        dtstart: rule.dtstart,
        interval: rule.interval || 1,
      }
      setRepeatRule(newRule)
      return
    }
    if (key === "byweekday") {
			if (!rule.byweekday || rule.byweekday === undefined) {
				rule[key] =  [value]
			} else {
				rule[key] = rule.byweekday?.some(d => d.weekday === value.weekday) ? rule.byweekday.filter((d) => d.weekday !== value.weekday) : [...rule.byweekday, value]
			}
      if (!rule.byweekday.length) {
        delete rule.byweekday
      }
    } else {
      rule[key] = value
    }
    setRepeatRule(rule)
  } 

  const handleRemoveKey = (key) => {
    const rule = {...repeatRule}
    delete rule[key]
    setRepeatRule(rule)
  }

  const handleSetStartTime = (event, dateObj) => {
    if (event.type === 'set' && dateObj) {
      const dateTime = Math.floor(dateObj.getTime() / 1000);
      const date = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
      const convertedDate = Math.floor(date.getTime() / 1000);
      const timestamp = dateTime - convertedDate;
      dispatch(replaceEventTimeStart(timestamp));
      setSelectedStartTime(dateObj)

      if (eventDateStart) {
        dispatch(replaceStartTimeMath(eventDateStart + timestamp));
      } else {
        dispatch(replaceStartTimeMath(timestamp));
      }

      const [time, period] = timeConverter(dateTime).time.split(' ');
      const [hours, minutes] = time.split(':');
      const formattedTime = `${hours}:${minutes} ${period}`; 
      setFormattedStartTime(formattedTime);
    }
  }

  const handleSetEndTime = (event, dateObj) => {
    if (event.type === 'set' && dateObj) {
      const dateTime = Math.floor(dateObj.getTime() / 1000);
      const date = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
      const convertedDate = Math.floor(date.getTime() / 1000);
      const timestamp = dateTime - convertedDate;
      dispatch(replaceEventTimeEnd(timestamp));
      setSelectedEndTime(dateObj)

      if (eventDateEnd && eventDateStart) {
        dispatch(replaceEndTimeMath(eventDateEnd + timestamp));
      } else if (eventTimeStart && eventTimeEnd) {
        dispatch(replaceEndTimeMath(timestamp));
      }

      const [time, period] = timeConverter(dateTime).time.split(' ');
      const [hours, minutes] = time.split(':');
      const formattedTime = `${hours}:${minutes} ${period}`; 
      setFormattedEndTime(formattedTime);

    }
  }

  const handleSetStartDate = (date) => {
    let timestamp = (new Date(date).getTime() / 1000)
    dispatch(replaceEventDateStart(timestamp));
    setShowDateStartPicker(false);
  }

  const handleSetEndDate = (date) => {
    let timestamp = (new Date(date).getTime() / 1000)
    dispatch(replaceEventDateEnd(timestamp));
    setShowDateEndPicker(false);
  }

  const handleSelectedColor = (colorObj) => {
    dispatch(replaceEventColor(colorObj));
    setShowColorPicker(false);
  }

  const handleSelectedReminderColor = (colorObj) => {
    dispatch(replaceReminderColor(colorObj));
    setShowReminderColor(false);
  }

  const handleSelectedReminder = (time) => {
    dispatch(replaceEventReminder(time));
    setShowReminder(false);
  }

  const handleSelectedReminderTime = (time) => {
    dispatch(replaceReminderTime(time));
    setShowReminderTime(false);
  }

  const handleSelectedReminderProject = (project) => {
    dispatch(replaceReminderProject(project));
    setShowReminderProject(false);
  }

  const handleRemoveGuest = (guest) => {
    const updatedGuests = eventGuests.filter((item) => item !== guest);
    dispatch(replaceEventGuests(updatedGuests));

    const updatedFilteredGuests = [...filteredGuests, guest];
    dispatch(replaceFilteredGuests(updatedFilteredGuests));
  }

  const handleAddGuest = (guest) => {
    const updatedGuests = [...eventGuests, guest];
    dispatch(replaceEventGuests(updatedGuests));

    const updatedFilteredGuests = filteredGuests.filter((item) => item !== guest);
    dispatch(replaceFilteredGuests(updatedFilteredGuests));
  }

  const handleInviteSearch = (name) => {
    if (name.length === 0) {
      dispatch(replaceInviteSearch(''));
      dispatch(replaceFilteredGuests([]));
      return
    }

    const result = fuseGuests.search(name);
    const sortedResults = result.sort((a, b) => a.score - b.score);
    const filteredResults = sortedResults.filter((result) => result.score < 0.5);
    const filteredGuests = filteredResults.map((result) => result.item);
    const updatedGuests = filteredGuests.filter(fg => 
      !eventGuests.some(eg => 
        eg === fg
      )
    );
    dispatch(replaceInviteSearch(name));
    dispatch(replaceFilteredGuests(updatedGuests));
  }

  const handleLoadForm = (event) => {
    dispatch(replaceEventTitle(event.title));
    dispatch(replaceEventLocation(event.location));
    dispatch(replaceEventDescription(event.description));
    dispatch(replaceEventGuests(event.guests));
    dispatch(replaceEventReminder(eventReminders.find(reminder => reminder.value === event.reminder)));
    dispatch(replaceEventTimeStart(event.timeFrameStart));
    dispatch(replaceEventTimeEnd(event.timeFrameEnd));
    dispatch(replaceEventDateStart(event.dateFrameStart));
    dispatch(replaceEventDateEnd(event.dateFrameEnd));
    dispatch(replaceEventAllDay(false));
    dispatch(replaceEventColor(eventColors.find(color => color.color === event.color)));
    setRepeatRule(event.repeatRule);
    setSelectedFrequency(event.repeatType);

  }

  const handleClearEventForm = () => {
    dispatch(replaceEventTitle(''));
    dispatch(replaceEventLocation(''));
    dispatch(replaceEventDescription(''));
    dispatch(replaceEventGuests([]));
    dispatch(replaceEventReminder({}));
    dispatch(replaceEventTimeStart(null));
    dispatch(replaceEventTimeEnd(null));
    dispatch(replaceEventDateStart(null));
    dispatch(replaceEventDateEnd(null));
    dispatch(replaceEventAllDay(false));
    dispatch(replaceEventColor({}));
    setRepeatRule({});
    setSelectedFrequency(null);
    setSelectedEvery(0);
    setShowRepeat(false);
    setShowDateEndPicker(false);
    setShowDateStartPicker(false);
    setShowTimeStartPicker(false);
    setShowTimeEndPicker(false);
  }

  const handleEditReminder = async (project) => {
    await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: project.projectID,
        key: 'reminder',
        value: reminderTime.value ? reminderTime.value : project.reminder ? project.reminder : null,
      }),
    });

    await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: project.projectID,
        key: 'color',
        value: reminderColor.color ? reminderColor.color : project.color ? project.color : '#808080',
      }),
    });

    const projectsData = await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    const projectsJson = await projectsData.json();
    dispatch(replaceProjects(projectsJson));

    dispatch(replacePopupMsg({ message: `Changes saved!`, success: true }));
    dispatch(triggerPopupMsgClear());
    dispatch(replaceReminderColor({}));
    dispatch(replaceReminderTime({}));
    setShowEditReminder(false);
  }

  const handleDeleteReminder = async (project) => {
    await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: project.projectID,
        key: 'reminder',
        value: null,
      }),
    });

    const projectsData = await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    const projectsJson = await projectsData.json();
    dispatch(replaceProjects(projectsJson));
  }

  const handleCreateReminder = async () => {
    if (reminderProject.reminder) {
      dispatch(replacePopupMsg({ message: `Reminder already exists for this project.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }
    if (!reminderProject.projectName) {
      dispatch(replacePopupMsg({ message: `Select a project.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }
    if (!reminderTime.value) {
      dispatch(replacePopupMsg({ message: `Select a reminder time.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    const proj = projects.find((project) => project.projectID === reminderProject.projectID);
    
    await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: proj.projectID,
        key: 'reminder',
        value: reminderTime.value,
      }),
    });

    await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'PUT',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: proj.projectID,
        key: 'color',
        value: reminderColor.color ? reminderColor.color : '#808080',
      }),
    });

    const projectsData = await fetch(`${Config.ECOSPHERE_SERVER}/api/projects`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      }),
    });
    const projectsJson = await projectsData.json();
    dispatch(replaceProjects(projectsJson));

    dispatch(replacePopupMsg({ message: `Reminder added!`, success: true }));
    dispatch(triggerPopupMsgClear());
    dispatch(replaceReminderProject({}));
    dispatch(replaceReminderColor({}));
    dispatch(replaceReminderTime({}));
    setShowNewReminder(false);
  }

  const handleUpdateEvent = async () => {
    if (eventDateEnd < eventDateStart) {
      dispatch(replacePopupMsg({ message: `Select a later end date.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }
    if (endTimeMath < startTimeMath) {
      dispatch(replacePopupMsg({ message: `Select a later end time.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    if (eventTitle.length === 0) {
      dispatch(replacePopupMsg({ message: `Title is required.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    if (!eventDateStart || !eventDateEnd) {
      dispatch(replacePopupMsg({ message: `Dates are required.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    } else if (eventAllDay===false && (!eventTimeStart || !eventTimeEnd)) {
      dispatch(replacePopupMsg({ message: `Times are required.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    {console.log('eventitle', eventTitle)}

    const event = events.find((event) => event.eventID === selectedEvent.eventID);

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          title: 'title',
          value: eventTitle,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'dateFrameStart',
          value: eventDateStart,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'dateFrameEnd',
          value: eventDateEnd,

        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'timeFrameStart',
          value: eventAllDay===false && eventTimeStart ? eventTimeStart : null,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'timeFrameEnd',
          value: eventAllDay===false && eventTimeEnd ? eventTimeEnd : null,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'guests',
          value: eventGuests.length > 0 ? eventGuests : null,
        },
      }),
    });
    
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'color',
          value: Object.keys(eventColor).length > 0 ? eventColor.color : '#808080',
        },
      }),
    });
    
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'description',
          value: eventDescription ? eventDescription : null,
        },
      }),
    });
    
    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'location',
          value: eventLocation ? eventLocation : null,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'repeatType',
          value: selectedFrequency ? selectedFrequency : null,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'repeatRule',
          value: repeatRule ? repeatRule : null,
        },
      }),
    });

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/update`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: event.eventID,
          key: 'reminder',
          value: eventReminder.value && eventReminder.value !== null ? eventReminder.value : null,
        },
      }),
    });

    const newEvents = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/get`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      })
    })

    const newEventsData = await newEvents.json();
    dispatch(replaceEvents(newEventsData))
    setShowEditEvent(false);
    handleClearEventForm();
    dispatch(replaceSelectedEvent(null));
    dispatch(replacePopupMsg({ message: `Changes saved!`, success: true }));
    dispatch(triggerPopupMsgClear());

  }

  const handleCreateEvent = async () => {
    if (eventDateEnd < eventDateStart) {
      dispatch(replacePopupMsg({ message: `Select a later end date.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }
    if (endTimeMath < startTimeMath) {
      dispatch(replacePopupMsg({ message: `Select a later end time.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    if (eventTitle.length === 0) {
      dispatch(replacePopupMsg({ message: `Title is required.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    if (!eventDateStart || !eventDateEnd) {
      dispatch(replacePopupMsg({ message: `Dates are required.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    } else if (eventAllDay===false && (!eventTimeStart || !eventTimeEnd)) {
      dispatch(replacePopupMsg({ message: `Times are required.`, success: false }));
      dispatch(triggerPopupMsgClear());
      return
    }

    await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/create`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
        event: {
          eventID: [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          orgCode: orgCode,
          title: eventTitle,
          dateFrameStart: eventDateStart,
          dateFrameEnd: eventDateEnd,
          timeFrameStart: eventAllDay===false && eventTimeStart ? eventTimeStart : null,
          timeFrameEnd: eventAllDay===false && eventTimeEnd ? eventTimeEnd : null,
          guests: eventGuests.length > 0 ? eventGuests : null,
          color: Object.keys(eventColor).length > 0 ? eventColor.color : '#808080',
          description: eventDescription ? eventDescription : null,
          repeatType: selectedFrequency ? selectedFrequency : null,
          repeatRule: repeatRule ? repeatRule : null,
          reminder: eventReminder.value && eventReminder.value !== null ? eventReminder.value : null,
          location: eventLocation ? eventLocation : null,
        },
      }),
    });

    const newEvents = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/event/get`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orgCode: orgCode,
      })
    })

    // {console.log('text', await newEvents.text())}
    const newEventsData = await newEvents.json();

    dispatch(replaceEvents(newEventsData))
    handleClearEventForm();
    setShowNewEvent(false);
    dispatch(replacePopupMsg({ message: `Event created!`, success: true }));
    dispatch(triggerPopupMsgClear());
  }
  
  const handleClearAll = async () => {
    try {
      for (const request of requests) {
        await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/remove-request`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(request),
        });
      }
      if (requestState === 'incoming') {
        await returnIncomingRequests();
      } else {
        await returnPendingRequests();
      }
      setClearing(false);
      setShowMainNav(true);
      dispatch(replacePopupMsg({ message: `All requests cleared`, success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      dispatch(replacePopupMsg({ message: `Clearing requests failed`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleAcceptRequest = async () => {
    try {
      if (selectedRequest.destination === 'project') {
        await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/station/copy`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            stationID: selectedRequest.assetID,
            newStationID: selectedRequest.newAssetID,
            projectID: selectedRequest.projectID,
            newProjectID: selectedRequest.newProjectID,
            creator: selectedRequest.userName,
            projectName: selectedRequest.projectName,
          }),
        });
      } else {
        await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/station/merge`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            stationID: selectedRequest.assetID,
            newStationID: selectedRequest.newAssetID,
            projectID: selectedRequest.projectID,
            newProjectID: selectedRequest.newProjectID,
            projectName: selectedRequest.projectName,
            newAssetName: selectedRequest.newAssetName,
          }),
        });
      }
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/remove-request`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRequest),
      });
      if (requestState === 'incoming') {
        await returnIncomingRequests();
      } else {
        await returnPendingRequests();
      }

      setShowPreview(false);
      setShowMainNav(true);
      setSelectedRequest(null);
      dispatch(replacePopupMsg({ message: 'Request accepted', success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      dispatch(replacePopupMsg({ message: 'Request acceptance failed', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleDenyRequest = async () => {
    try {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/remove-request`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRequest),
      });
      if (requestState === 'incoming') {
        await returnIncomingRequests();
      } else {
        await returnPendingRequests();
      }

      setDenying(false);
      setShowPreview(false);
      setShowMainNav(true);
      setSelectedRequest(null);
      dispatch(replacePopupMsg({ message: 'Request denied', success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      dispatch(replacePopupMsg({ message: 'Request denial failed', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleWithdrawRequest = async () => {
    try {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/merge/remove-request`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRequest),
      });
      if (requestState === 'incoming') {
        await returnIncomingRequests();
      } else {
        await returnPendingRequests();
      }

      setWithdrawing(false);
      setShowMainNav(true);
      setSelectedRequest(null);
      dispatch(replacePopupMsg({ message: 'Request withdrawn', success: true }));
      dispatch(triggerPopupMsgClear());
    } catch (error) {
      dispatch(replacePopupMsg({ message: 'Request withdrawal failed', success: false }));
      dispatch(triggerPopupMsgClear());
    }
  };

  const handleSelectRequest = async (request) => {

    const stationData = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/station/get-station`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        stationID: request.assetID,
      }),
    });
    const {station, images} = await stationData.json();
    let renewed = false;
    for (const image of images) {
      const expiration =
        (
          image.imageLink &&
          image.imageLink !== undefined &&
          image.imageLink.length
        ) ?
          parseInt(image.imageLink.split('Expires=')[1].split('&')[0])
        : Date.now();
      if (Date.now() / 1000 > expiration) {
        await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/image/renew`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify(image),
        });
        renewed = true;
      }
    }

    if (renewed) {
      const newStationData = await fetch(`${REACT_APP_ECOSNAP_SERVER}/api/station/get-station`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          stationID: request.assetID,
        }),
      });
      const newStationdata = await newStationData.json();
      setSelectedRequest(request);
      setPreviewAsset(newStationdata.station);
      setPreviewAssetImages(newStationdata.images)
      setShowMainNav(false);
      setShowPreview(true);
    } else {
      setSelectedRequest(request);
      setPreviewAsset(station);
      setPreviewAssetImages(images)
      setShowMainNav(false);
      setShowPreview(true);
    }
  };


      
      
    return {
      selectedRequest, setSelectedRequest,
      previewAsset, setPreviewAsset,
      previewAssetImages, setPreviewAssetImages,
      showPreview, setShowPreview,
      clearing, setClearing,
      withdrawing, setWithdrawing,
      denying, setDenying,
      requestState, setRequestState,
      requests, setRequests,
      showDCDrag, setShowDCDrag,
      showDCCalendar, setShowDCCalendar,
      gridCalendar, setGridCalendar,
      showNewEvent, setShowNewEvent,
      showInvite, setShowInvite,
      showLocation, setShowLocation,
      locationSearchValue, setLocationSearchValue,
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
      selectedEvery, setSelectedEvery,
      selectedFrequency, setSelectedFrequency,
      showLeaveNewEvent, setShowLeaveNewEvent,
      repeatRule, setRepeatRule,
      showRepeat, setShowRepeat,
      showEventDetails, setShowEventDetails,
      showSurveySlideUp, setShowSurveySlideUp,
      showEventSlideUp, setShowEventSlideUp,
      showDeleteReminder, setShowDeleteReminder,
      showEventList, setShowEventList,
      selectedEvents, setSelectedEvents,
      showProjectReminders, setShowProjectReminders,
      showNewReminder, setShowNewReminder,
      showReminderProject, setShowReminderProject,
      showReminderColor, setShowReminderColor,
      showReminderTime, setShowReminderTime,
      showEditReminder, setShowEditReminder,
      selectedProject, setSelectedProject,
      showRequests, setShowRequests,
      showEventOptions, setShowEventOptions,
      showMore, setShowMore,
      showDeleteEvent, setShowDeleteEvent,
      showEditEvent, setShowEditEvent,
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
      events,
      startTimeMath,
      endTimeMath,
      schedule,
      allForms,
      selectedSurvey,
      selectedDoc,
      currentMonth,
      currentYear,
      calendarDays,
      reminderProject,
      reminderColor,
      reminderTime,
      selectedEvent,



      dirs,
      eventColors,
      eventReminders,



      returnIncomingRequests,
      returnPendingRequests,
      getFormattedStartTime,
      getFormattedEndTime,




      handleClearAll,
      handleAcceptRequest,
      handleDenyRequest,
      handleWithdrawRequest,
      handleSelectRequest,
      handleCreateEvent,
      handleInviteSearch,
      handleRemoveGuest,
      handleAddGuest,
      handleSelectedColor,
      handleSelectedReminder,
      handleSetStartDate,
      handleSetEndDate,
      handleSetStartTime,
      handleSetEndTime,
      handleEditRule,
      handleRemoveKey,
      handleClearEventForm,
      handleRemoveSurveyReminder,
      handleGenerateCalendarArray,
      handleGridDayPress,
      handleSelectedReminderProject,
      handleSelectedReminderColor,
      handleSelectedReminderTime,
      handleCreateReminder,
      handleDeleteReminder,
      handleEditReminder,
      handleDeleteEvent,
      handleLoadForm,
      handleUpdateEvent,
    }
  }
      
  export default useAlertHelpers;