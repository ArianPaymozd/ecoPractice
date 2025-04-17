import { useUniversalState } from '../../../Context';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../../Context';
import Config from '../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg } from '../../helpers/fetchHelpers';
import { useDispatch, useSelector } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../slices/globalValuesSlice';
import { replaceEventTimeEnd, replaceEventTimeStart, replaceEventDateEnd, replaceEventDateStart, replaceEventReminder, replaceEventColor, replaceEventGuests, openFocus, closeFocus, replaceInviteSearch, replaceFilteredGuests,selectIsFocused, selectInviteSearch, selectFilteredGuests, selectEventColor, selectEventLocation, selectEventDescription, selectEventGuests, selectEventRecur, selectEventReminder, selectEventTimeEnd, selectEventTimeStart, selectEventDateEnd, selectEventDateStart, selectEventAllDay, selectEvents, selectEventTitle } from '../../slices/projectRenderSlice';
import Fuse from 'fuse.js';
import { refresh } from '@react-native-community/netinfo';

const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;
const REACT_APP_ECOSNAP_SERVER = Config.ECOSNAP_SERVER;
const useAlertHelpers = () => {

  // CONTEXT VALUES
  const { 
    setShowMainNav, 
    setHasRequest 
  } = useGlobalState();

  const {
    orgs,
    userEmail,
    orgCode,
    roles,
    timeConverter, 
  } = useUniversalState();

  const dispatch = useDispatch();
      
      
      
      
  // STATE VALUES
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [previewAsset, setPreviewAsset] = useState(null);
  const [previewAssetImages, setPreviewAssetImages] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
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

  const eventTitle = useSelector(selectEventTitle);
  const eventLocation = useSelector(selectEventLocation);
  const eventDescription = useSelector(selectEventDescription);
  const eventGuests = useSelector(selectEventGuests);
  const eventRecur = useSelector(selectEventRecur);
  const eventReminder = useSelector(selectEventReminder);
  const eventTimeStart = useSelector(selectEventTimeStart);
  const eventTimeEnd = useSelector(selectEventTimeEnd);
  const eventDateStart = useSelector(selectEventDateStart);
  const eventDateEnd = useSelector(selectEventDateEnd);
  const eventAllDay = useSelector(selectEventAllDay);
  const eventColor = useSelector(selectEventColor);
  const events = useSelector(selectEvents);
  const inviteSearch = useSelector(selectInviteSearch);
  const filteredGuests = useSelector(selectFilteredGuests);
  const isFocused = useSelector(selectIsFocused);
  
      
      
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
    {color: '#8f8f8f', label: 'None'},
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
    {label: 'None', value: 0},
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

  //im turning them into seconds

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
    
      
      
      
      
  // HANDLERS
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
      let timestamp = Math.floor(dateObj.getTime() / 1000);
      dispatch(replaceEventTimeStart(timestamp));
      setSelectedStartTime(dateObj)

      const [time, period] = timeConverter(timestamp).time.split(' ');
      const [hours, minutes] = time.split(':');
      const formattedTime = `${hours}:${minutes} ${period}`; 
      setFormattedStartTime(formattedTime);
    }
  }

  const handleSetEndTime = (event, dateObj) => {
    if (event.type === 'set' && dateObj) {
      let timestamp = Math.floor(dateObj.getTime() / 1000);
      dispatch(replaceEventTimeEnd(timestamp));
      setSelectedEndTime(dateObj)

      const [time, period] = timeConverter(timestamp).time.split(' ');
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

  const handleSelectedReminder = (time) => {
    dispatch(replaceEventReminder(time));
    setShowReminder(false);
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

  const handleCreateEvent = async () => {
    if (eventDateEnd < eventDateStart) {
      return
    }
    if (eventTimeEnd < eventTimeStart) {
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
          //make sure data types match, ex i saved reminder as obj but it accepts num
        },
      }),

      //add errors if date or time is past start time/date
    });

    //clear states
    //pull 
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
      repeatRule, setRepeatRule,
      showRepeat, setShowRepeat,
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



      dirs,
      eventColors,
      eventReminders,



      returnIncomingRequests,
      returnPendingRequests,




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
    }
  }
      
  export default useAlertHelpers;