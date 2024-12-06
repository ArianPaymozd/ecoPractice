import { useRef, useState, useEffect } from "react"
import { useGlobalState } from "../Context"
import useFetchHelpers from "../useFetchHelpers"
import { useUniversalState } from "../../Context"
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';


const useConsumeHelpers = () => {

  // CONTEXT VALUES
  const {
    userEmail,
    setPopupMsgState,
    setClearPopupState,
    setAppState,
    surveys, setSurveys,
  } = useUniversalState()
  

  const {
    showLoading, setShowLoading,
    setForms,
    setDocInfo,
    setElements,
    elements,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    setUserState,
    shownPages, setShownPages,
  } = useGlobalState()

  const {
    saveSurvey,
    getSurvey,
    completeSurvey,
    getShowPages,
    updateShowSubmitResponse,
    getSurveys,
    updateSurveyElementImage,
  } = useFetchHelpers()
  
  
  
  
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
    image: true,
  }
  const [totalQuestions, setTotalQuestions] = useState(surveyElements.filter(element => inputs[element.elementType]).length)

  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    let count = 0

    surveyElements.forEach((element) => {
      if (element.answer_image) console.log("IMAGE ANSWER", element)
      let found = false
      if (element.elementType === 'radio') {
        Object.keys(element).filter(key => key.startsWith("radio_") && key.endsWith("_value")).map((key) => {
          if (found) return
          if (element[key] === true) {
            found = true
            count++
          }
          return
        })
      }

      if (element.elementType === 'checkBox') {
        if (found) return
        const checkboxKeys = Object.keys(element).filter(key => key.startsWith("check_") && key.endsWith("_value"))
        const check = checkboxKeys.some(key => element[key] === true)

        if (check) {
          found = true
          count++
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
      }) 
    })

    setAnsweredQuestions(count)

  }, [surveyElements]);
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS

  const handleCheckbox = (value, elementID, idx) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        if (value) {
          element[`check_${idx}_value`] = false
        } else {
          element[`check_${idx}_value`] = true
        }
      }
      return element
    })
    setSurveyElements(newElements)
  }

  const handleRadio = (elementID, idx) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        Object.keys(element)
          .filter(key => key.startsWith("radio_") && key.endsWith("_label"))
          .map((key) => {
            const i = key.split("_")[1];
            element[`radio_${i}_value`] = i === idx;
          });
      }
      return element
    })
    
    setSurveyElements(newElements)
  }

  const handleEditInput = (value, elementID) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = value
      }
      return element
    })
    setSurveyElements(newElements)
  }

  const handleGetLocation = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return
    let location = await Location.getCurrentPositionAsync({accuracy: 6});

    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer_lat = location.coords.latitude
        element.answer_lng = location.coords.longitude
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Longitude/Latitude updated.`, success: true });
    setClearPopupState(true);

  }

  const handleMapUpload = async (elementID, file) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer_image = { uri: file }
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Map updated.`, success: true });
    setClearPopupState(true);
  }

  const handleAddress = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return
    let location = await Location.getCurrentPositionAsync({accuracy: 6});

    const { latitude, longitude } = location.coords;
    let addresses = await Location.reverseGeocodeAsync({ latitude, longitude });

    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = 
          `${addresses[0].name}, ${addresses[0].city}, ${addresses[0].region}, ${addresses[0].postalCode}, ${addresses[0].country}`  
      }
      return element
    })

    setSurveyElements(newElements)
    setPopupMsgState({ message: `Address updated.`, success: true });
    setClearPopupState(true);
  }

  const handleTemperature = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()

    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = weather.main.temp
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Temperature updated.`, success: true });
    setClearPopupState(true);

  }

  const handlePrecipitation = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()

    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        {element.answer = weather?.rain?.['1h'] ? weather.rain['1h'] * 0.03937 : 0}
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Precipitation updated.`, success: true });
    setClearPopupState(true);
  }

  const handleWindSpeed = async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()

    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = weather.wind.speed
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Wind speed updated.`, success: true });
    setClearPopupState(true);

  }

  const handleWindDirection= async (elementID) => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return

    let location = await Location.getCurrentPositionAsync({accuracy: 6});
    const { latitude, longitude } = location.coords;
    
    const weatherData = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=2a5cad7d078ad99afc73f22ca3acb6bd`)
    const weather = await weatherData.json()
    const direction = degreesToCardinal(weather.wind.deg)


    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = direction
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Wind direction updated.`, success: true });
    setClearPopupState(true);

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
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = 
          `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`;
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Timestamp updated.`, success: true });
    setClearPopupState(true);
  }

  const handleDate = (elementID) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = 
          `${new Date().getMonth() + 1}/${new Date().getDate()}/${new Date().getFullYear()}`;
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Date updated.`, success: true });
    setClearPopupState(true);
  }

  const handleSliderValue = (elementID, value, position) => {
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer = value
        element.position = position
      }
      return element
    })
    setSurveyElements(newElements)
  }

  const handleSave = async () => {
    let completed = answeredQuestions === totalQuestions
    if (completed) {
      if (!showSubmitResponse && shownPages["show_send_response"]) {
        setShowSubmitResponse(true)
        return
      }
      await completeSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
      setShowSubmitResponse(false)
    }
    await saveSurvey(surveyElements, answeredQuestions, totalQuestions)
    const newImages = surveyElements.filter(doc => doc.answer_image !== null && typeof doc.answer_image === "object").map(doc => {
      return {
        image: doc.answer_image.uri,
        element: doc
      }
    })
    for (const image of newImages) {
      await updateSurveyElementImage(image.element, image.image)
    }
    setPopupMsgState({ message: `Progress saved!`, success: true });
    setClearPopupState(true);
    const newSurveys = await getSurveys()
    setSurveys(newSurveys)
    if (completed) {
      setPopupMsgState({ message: `Survey completed.`, success: true });
      setClearPopupState(true);
      setAppState(0)
      return
    }
    const {survey, elements} = await getSurvey(surveyInfo.formID, surveyInfo.versionID, userEmail)
    setSurveyInfo(survey)
    setSurveyElements(elements)
  }

  const handleShowSubmitResponse = async () => {
    const status = shownPages['show_submit_response'] === true
    await updateShowSubmitResponse(!status)
    const newShown = await getShowPages()
    setShownPages(newShown)
  }

  const handleOpenDrawing = (elementID) => {
    setDrawID(elementID)
    setShowDrawPage(true)
  }
  
  const handleImageUpload = async (elementID, mode) => {
    let result;
    
    if (mode === 'camera') {
      const perms = await ImagePicker.requestMediaLibraryPermissionsAsync()
      const allowed = await ImagePicker.getMediaLibraryPermissionsAsync()
      if (!perms.granted || !allowed.granted) return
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
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === elementID) {
        element.answer_image = {uri: result.assets[0].uri}
      }
      return element
    })
    setSurveyElements(newElements)
    setPopupMsgState({ message: `Image uploaded.`, success: true });
    setClearPopupState(true);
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
    const newElements = [...surveyElements].map((element) => {
      if (element.elementID === selectedWildlife) {
        element.answer = checked
      }
      return element
    })
    setShowWildlifeSearch(false)
    setSurveyElements(newElements)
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
      }
  }
  
  export default useConsumeHelpers;