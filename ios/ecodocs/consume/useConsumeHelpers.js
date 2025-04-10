import { useRef, useState, useEffect } from "react"
import { useGlobalState } from "../Context"
import useFetchHelpers from "../useFetchHelpers"
import { useUniversalState } from "../../Context"
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch } from "react-redux";
import { editSurveyElement, replaceShownPages, replaceSurveyElements, replaceSurveyInfo } from "../slices/docsDataSlice";
import { replaceAppState, replacePopupMsg, triggerPopupMsgClear } from "../../slices/globalValuesSlice";
import { replaceSurveys } from "../../slices/globalDataSlice";


const useConsumeHelpers = () => {

  // CONTEXT VALUES
  const {
    userEmail,
    surveys,
  } = useUniversalState()
  

  const {
    elements,
    surveyInfo,
    surveyElements,
    setUserState,
    shownPages,
  } = useGlobalState()

  const {
    saveSurvey,
    getSurvey,
    completeSurvey,
    getShowPages,
    updateShowSubmitResponse,
    getSurveys,
    updateSurveyElementImage,
    updateSurvey,
  } = useFetchHelpers()
  
  
  const dispatch = useDispatch()
  
  // STATE VALUES
  const [showDaysRemaining, setShowDaysRemaining] = useState(surveyInfo.completed !== true)
  const [showForm, setShowForm] = useState(surveyInfo.completed == true)
  const [showSubmitResponse, setShowSubmitResponse] = useState(false)
  const [showDrawPage, setShowDrawPage] = useState(false)
  const [drawID, setDrawID] = useState(null)
  const [isClear, setIsClear] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [answeredQuestions, setAnsweredQuestions] = useState(0)  
  const [showWildlifeSearch, setShowWildlifeSearch] = useState(false)
  const [checkedItems, setCheckedItems] = useState({})
  const [selectedWildlife, setSelectedWildlife] = useState(null)
  const [answeredRequiredQuestions, setAnsweredRequiredQuestions] = useState(0)
  const [answeredOptionalQuestions, setAnsweredOptionalQuestions] = useState(0)
  
  
  
  // REFS
  const mapRef = useRef(null)
  
  
  
  
  // CONSTANTS
  const inputs = {
    singleLineText: true,
    checkBox: true,
    drawing: true,
    slider: true,
    longitudeLatitude: true,
    timestamp: true,
    date: true,
    temperature: true,
    windSpeed: true,
    windDirection: true,
    precipitation: true,
    address: true,
    map: true,
    wildlifeSearch: true,
    plantSearch: true,
    signature: true,
    consumerImage: true,
    radio: true,
    multiLineText: true,
    cloudCover: true,
    humidity: true, 
  }
  const [totalQuestions, setTotalQuestions] = useState(surveyElements.filter(element => inputs[element.elementType]).length)
  const [optionalQuestions, setOptionalQuestions] = useState(surveyElements.filter(element => element.required === false && inputs[element.elementType]).length)
  const [requiredQuestions, setRequiredQuestions] = useState(surveyElements.filter(element => element.required === true && inputs[element.elementType]).length)
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    let count = 0
    let required = 0
    let optional = 0

    surveyElements.forEach((element) => {
      let found = false
      if (element.elementType === 'radio') {
        Object.keys(element).filter(key => key.startsWith("radio_") && key.endsWith("_value")).map((key) => {
          if (found) return
          if (element[key] === true) {
            found = true
            count++
            if (element.required === true) {
              required++
            } else {
              optional++
            }
          }
          //return
        })
      }

      if (element.elementType === 'checkBox') {
        if (found) return
        const checkboxKeys = Object.keys(element).filter(key => key.startsWith("check_") && key.endsWith("_value"))
        const check = checkboxKeys.some(key => element[key] === true)

        if (check) {
          found = true
          count++
          if (element.required === true) {
            required++
          } else {
            optional++
          }
        }
      }

      if (element.elementType === 'singleLineText' || element.elementType === 'multiLineText') {
        if (found) return
        if (element.answer === null || element.answer === "") {
          found = false
          count--
          if (element.required === true) {
            required--
          } else {
            optional--
          }
        }
      }

      Object.keys(element).filter(key => 
        key.includes("answer")
        || (key === "paths" && element[key].length > 0)
        || (key === "answer_image" && element[key] !== null)
      ).map((key) => {
        if (found) return
        found = true
        count++
        if (element.required === true) {
          required++
        } else {
          optional++
        }
      }) 
    })

    setAnsweredQuestions(count)
    setAnsweredRequiredQuestions(required)
    setAnsweredOptionalQuestions(optional) 

  }, [surveyElements]);
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS

  const handleCheckbox = (value, elementID, idx) => {
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element[`check_${idx}_value`] = !value
    dispatch(editSurveyElement(element))
  }

  const handleRadio = (elementID, idx) => {
    const newElement = {...surveyElements.find((element) => element.elementID === elementID)}
    Object.keys(newElement)
      .filter(key => key.startsWith("radio_") && key.endsWith("_value"))
      .forEach((key) => {
        const i = key.split("_")[1];
        newElement[key] = i === idx;
      });
    dispatch(editSurveyElement(newElement))
  }

  const handleEditInput = (value, elementID) => {
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = value
    dispatch(editSurveyElement(element))
  }

  const handleGetLocation = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return
    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer_lat = location.coords.latitude
    element.answer_lng = location.coords.longitude
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Longitude/Latitude recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())

  }

  const handleMapUpload = async (elementID, file) => {
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer_image = { uri: file }
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Map recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleAddress = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return
    let location = await Location.getCurrentPositionAsync({accuracy: 6});

    const { latitude, longitude } = location.coords;
    let addresses = await Location.reverseGeocodeAsync({ latitude, longitude });
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = `${addresses[0].name}, ${addresses[0].city}, ${addresses[0].region}, ${addresses[0].postalCode}, ${addresses[0].country}`
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Address recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleTemperature = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = weather.main.temp

    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Temperature recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())

  }

  const handlePrecipitation = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = weather?.rain?.['1h'] ? weather.rain['1h'] * 0.03937 : 0
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Precipitation recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleHumidity = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = weather.main.humidity 
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Humidity recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleCloudCover = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = weather.clouds.all
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `% cloud cover recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleWindSpeed = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = weather.wind.speed
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Wind speed recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())

  }

  const handleWindDirection= async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const direction = degreesToCardinal(weather.wind.deg)
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = direction
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Wind direction recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())

  }

  const degreesToCardinal = (degrees) => {
    const directions = [
      "N", "NNE", "NE", "ENE",
      "E", "ESE", "SE", "SSE",
      "S", "SSW", "SW", "WSW",
      "W", "WNW", "NW", "NNW"
    ];
    degrees = degrees % 360;
    const index = Math.floor((degrees + 11.25) / 22.5) % 16;
    return directions[index];
  }

  const handleTimestamp = (elementID) => {
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Timestamp recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleDate = (elementID) => {
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = `${new Date().getMonth() + 1}/${new Date().getDate()}/${new Date().getFullYear()}`
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Date recorded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleSliderValue = (elementID, value, position) => {
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer = value
    element.position = position
    dispatch(editSurveyElement(element))
  }

  const handleSave = async () => {
    //let completed = answeredQuestions === totalQuestions
    let completed = surveyInfo.requiredQuestions === surveyInfo.answeredRequired
    if (completed) {
      if (!showSubmitResponse && shownPages["show_send_response"]) {
        setShowSubmitResponse(true)
        return
      }
      await completeSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
      setShowSubmitResponse(false)
    }
    const newElements = [...surveyElements].map(element => {
      const newElement = {...element}
      if (element.elementType === "wildlifeSearch") {
        if (element.answer) {
          newElement.answer = JSON.stringify(element.answer)
          console.log(typeof element.answer)
        }
      }
      return newElement
    })
    await saveSurvey(newElements, answeredQuestions, totalQuestions)
    const newImages = surveyElements.filter(doc => doc.answer_image !== null && typeof doc.answer_image === "object").map(doc => {
      return {
        image: doc.answer_image.uri,
        element: doc
      }
    })
    for (const image of newImages) {
      await updateSurveyElementImage(image.element, image.image)
    }

    await updateSurvey(surveyInfo.formID, surveyInfo.versionID, 'answeredRequired', answeredRequiredQuestions)
    await updateSurvey(surveyInfo.formID, surveyInfo.versionID, 'answeredOptional', answeredOptionalQuestions)

    dispatch(replacePopupMsg({ message: `Progress saved!`, success: true }));
    dispatch(triggerPopupMsgClear())
    const newSurveys = await getSurveys()
    dispatch(replaceSurveys(newSurveys))
    if (completed) {
      dispatch(replacePopupMsg({ message: `Survey completed.`, success: true }));
      dispatch(triggerPopupMsgClear())
      dispatch(replaceAppState(0))
      return
    }
    const {survey, elements} = await getSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
    dispatch(replaceSurveyInfo(survey))
    dispatch(replaceSurveyElements(elements))
  }

  const handleShowSubmitResponse = async () => {
    const status = shownPages['show_submit_response'] === true
    await updateShowSubmitResponse(!status)
    const newShown = await getShowPages()
    dispatch(replaceShownPages(newShown))
  }

  const handleOpenDrawing = (elementID) => {
    setDrawID(elementID)
    setShowDrawPage(true)
  }
  
  const handleImageUpload = async (elementID, mode) => {
    let result;
    
    if (mode === 'camera') {
      // const perms = await ImagePicker.requestMediaLibraryPermissionsAsync()
      const camPerms = await ImagePicker.requestCameraPermissionsAsync()
      // const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
      const camAllowed = await ImagePicker.getCameraPermissionsAsync()
      if (!camPerms.granted || !camAllowed.granted) return alert('Please allow access to your photos in settings.');
      result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });
    } else {
      const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
      if (!allowed.granted) return
      result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
        allowsMultipleSelection: false,
      });
    }
    const element = {...surveyElements.find(element => element.elementID === elementID)}
    element.answer_image = {uri: result.assets[0].uri}
    dispatch(editSurveyElement(element))
    dispatch(replacePopupMsg({ message: `Image uploaded.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }


  const handleCheckboxPress = (item) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const handleOpenWildlife = (element) => {
    setCheckedItems(element.answer || {})
    setSelectedWildlife(element.elementID)
    setShowWildlifeSearch(true)
  }

  const handleSaveWildlife = () => {
    const checked = {}
    Object.keys(checkedItems).forEach(key => {if (checkedItems[key] === true) checked[key] = true})
    const element = {...surveyElements.find(element => element.elementID === selectedWildlife)}
    if (Object.keys(checked).length === 0) {
      delete element.answer
    } else {
      element.answer = checked
    }
    dispatch(editSurveyElement(element))
    setShowWildlifeSearch(false)
    setSelectedWildlife(null)
  }
  
  
  
      return {
        showDaysRemaining, setShowDaysRemaining,
        showForm, setShowForm,
        showSubmitResponse, setShowSubmitResponse,
        showDrawPage, setShowDrawPage,
        drawID, setDrawID,
        isChecked, setIsChecked,
        answeredQuestions, setAnsweredQuestions,
        totalQuestions, setTotalQuestions,
        showWildlifeSearch, setShowWildlifeSearch,
        checkedItems, setCheckedItems,
        answeredRequiredQuestions, setAnsweredRequiredQuestions,
        requiredQuestions, setRequiredQuestions,
        answeredOptionalQuestions, setAnsweredOptionalQuestions,
        optionalQuestions, setOptionalQuestions,



        handleEditInput,
        handleSave,
        handleShowSubmitResponse,
        handleOpenDrawing,
        handleSliderValue,
        handleGetLocation,
        handleTimestamp,
        handleDate,
        handleTemperature,
        handleWindSpeed,
        handleWindDirection,
        handlePrecipitation,
        handleAddress,
        handleMapUpload,
        handleImageUpload,
        handleCheckbox,
        handleRadio,
        handleCheckboxPress,
        handleOpenWildlife,
        handleSaveWildlife,
        handleCloudCover,
        handleHumidity,
      }
  }
  
  export default useConsumeHelpers;