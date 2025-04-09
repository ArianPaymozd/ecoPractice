import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../Context"
import EcoLeave from "../../assets/icons/EcoLeave.svg"
import EcoSaveBlue from "../../assets/icons/EcoSaveBlue.svg"
import EcoCheck from "../../assets/icons/EcoCheck.svg"
import { useGlobalState } from "../../Context"
import TextComponent from "../../global/elements/TextComponent"
import SingleLineInput from "../../global/elements/SingleLineInput"
import Checkbox from "../../global/elements/Checkbox"
import Radio from "../../global/elements/Radio"
import Drawing from "../../global/elements/Drawing"
import Slider from "../../global/elements/Slider/Slider"
import LongitudeLatitude from "../../global/elements/LongitudeLatitude"
import ImageComponent from "../../global/elements/Image"
import Timestamp from "../../global/elements/Timestamp"
import Temperature from "../../global/elements/Temperature"
import WindSpeed from "../../global/elements/WindSpeed"
import WindDirection from "../../global/elements/WindDirection"
import Precipitation from "../../global/elements/Precipitation"
import CloudCover from "../../global/elements/CloudCover"
import Humidity from "../../global/elements/Humidity"
import Address from "../../global/elements/Address"
import Map from "../../global/elements/Map"
// import PlantSearch from "../../global/elements/PlantSearch"
import Signature from "../../global/elements/Signature"
import ConsumerImage from "../../global/elements/ConsumerImage"
import MultiLineTextInput from "../../global/elements/MultiLineTextInput"
import Date from "../../global/elements/Date"
import WildlifePlantSearch from "../../global/elements/WildlifePlantSearch/WildlifePlantSearch"
import WildlifeSearch from "../../global/elements/WildlifePlantSearch/WildlifeSearch"


const ConsumeForm = ({useConsumeHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
    userEmail,
  } = useUniversalState()

  const {
    docInfo,
    surveyInfo,
    surveyElements,
    elements,
    setShowLeaving,



    
  } = useGlobalState()

  const {
    showDrawPage, setShowDrawPage,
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
    handleWildlifeSearch,
    handleSignature,
    handleImageUpload,
    handleCheckbox,
    handleRadio,
    handleCheckboxPress,
    handleOpenWildlife,
    handleSaveWildlife,
    handleCloudCover,
    handleHumidity,
  } = useConsumeHelpers




  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "#1E1E1E",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: getResponsiveHeight(52),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <TouchableOpacity
          onPress={() => setShowLeaving(true)}
        >
          <EcoLeave
            width={getResponsiveWidth(22)}
            height={getResponsiveHeight(22)}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontFamily: "Poppins-SemiBold",
            color: "#f1f1f1",
            fontSize: getResponsiveHeight(18),
            marginLeft: getResponsiveWidth(20),
          }}
        >
          {docInfo.formName}
        </Text>
      </View>
      { answeredRequiredQuestions !== requiredQuestions ?
        <TouchableOpacity
          style={{
            position: "absolute",
            right: getResponsiveWidth(16),
            top: getResponsiveHeight(52)
          }}
          onPress={() => handleSave()}
        >
          <EcoSaveBlue
            width={getResponsiveWidth(20)}
            height={getResponsiveHeight(20)}
          />
        </TouchableOpacity>
        :
        <TouchableOpacity
        style={{
          position: "absolute",
          right: getResponsiveWidth(16),
          top: getResponsiveHeight(52)
        }}
        onPress={() => handleSave()}
        >
          <EcoCheck
            width={getResponsiveWidth(22)}
            height={getResponsiveHeight(22)}
            stroke='#76B1CC'
          />
        </TouchableOpacity>
      }
        <Text
          style={{
            fontFamily: "Poppins-Medium",
            color: "#CCCCCC",
            fontSize: getResponsiveHeight(12),
            marginLeft: getResponsiveWidth(55),
            marginTop: getResponsiveHeight(8),
          }}
        >
        Due: {timeConverter(surveyInfo.dueOn).date}{' '}
          {/* ({Math.floor((surveyInfo.dueOn - (Date.now() / 1000)) / 86400)} days remaining)  */}
        <Text style={{
          color: '#f1f1f1',
          fontFamily: 'Poppins-SemiBold'
        }}>
          ({answeredRequiredQuestions}/{requiredQuestions}{' '}
          <Text style={{color: '#CF6679'}}>
            REQUIRED
          </Text>, {answeredOptionalQuestions}/{optionalQuestions} OPTIONAL)
        </Text>
      </Text>
      <ScrollView
        style={{
          width: deviceWidth,
          height: getResponsiveHeight(709),
          backgroundColor: "#F1F1F1",
          marginTop: getResponsiveHeight(12),
          //paddingHorizontal: getResponsiveWidth(4),
        }}
      >
        <View style={{
          paddingBottom: getResponsiveHeight(20),
        }}/>
        <Pressable>
          {
            [...surveyElements].sort((a, b) => a.index - b.index).map((element, idx) => {
              const elementInfo = elements.find(e => e.elementID === element.elementID)
              const parent = surveyElements.find(e => e.elementID === element.subID)
              if (element.subID && !parent[`radio_${parent.toggler}_value`]) return null
              return (
                <View style={{
                  marginTop: elementInfo.cellID || idx === 0  ? 0 : getResponsiveHeight(22),
                  pointerEvents: surveyInfo.userEmail === userEmail ? 'auto' : 'none',
                  marginLeft: elementInfo && elementInfo.subID ? getResponsiveWidth(20) : 0,
                  borderWidth: elementInfo.cellID ? 2 : 0,
                  borderColor: "rgba(154, 154, 154, 0.75)",
                  paddingVertical: elementInfo.cellID && elementInfo.elementType !== "text"  ? getResponsiveHeight(12) : 0,
                  //paddingLeft: elementInfo.elementType === "text" ? getResponsiveHeight(16) : 0,
                  backgroundColor: elementInfo.cellID && elementInfo.elementType === "text" ? "#D9D9D9" : "#F1F1F1",
                  justifyContent: "center",
                  alignItems: element.elementType === "text" || !element.cellID ? "flex-start" : "center",
                  paddingHorizontal: element.required ? getResponsiveWidth(6) : getResponsiveWidth(18),
                  flexDirection: 'row',
                }}>
                  {element.required &&
                    <Text style={{
                      fontSize: getResponsiveHeight(19),
                      color: "#B00020",
                      fontFamily: "Poppins-SemiBold",
                      marginRight: getResponsiveWidth(2),
                      //marginTop: getResponsiveHeight(6),
                    }}>
                      *
                    </Text>
                  }
                  {element.elementType === "text" && <TextComponent element={elementInfo} />}
                  {element.elementType === "singleLineText" && <SingleLineInput element={element} handler={handleEditInput} />}
                  {element.elementType === "checkBox" && <Checkbox element={element} handler={handleCheckbox} />}
                  {element.elementType === "radio" && <Radio element={element} handler={handleRadio} />}
                  {element.elementType === "drawing" && <Drawing element={element} handler={() => handleOpenDrawing(element.elementID)} />}
                  {element.elementType === "slider" && <Slider element={element} handler={handleSliderValue}/>}
                  {element.elementType === "longitudeLatitude" && <LongitudeLatitude element={element} handler={handleGetLocation}/>}
                  {element.elementType === "timestamp" && <Timestamp element={element} handler={handleTimestamp}/>}
                  {element.elementType === "date" && <Date element={element} handler={handleDate}/>}
                  {element.elementType === 'temperature' && <Temperature element={element} handler={handleTemperature}/>}
                  {element.elementType === 'windSpeed' && <WindSpeed element={element} handler={handleWindSpeed}/>}
                  {element.elementType === 'windDirection' && <WindDirection element={element} handler={handleWindDirection}/>}
                  {element.elementType === 'precipitation' && <Precipitation element={element} handler={handlePrecipitation}/>}
                  {element.elementType === 'cloudCover' && <CloudCover element={element} handler={handleCloudCover}/>}
                  {element.elementType === 'humidity' && <Humidity element={element} handler={handleHumidity}/>}
                  {element.elementType === 'address' && <Address element={element} handler={handleAddress}/>}
                  {element.elementType === 'map' && <Map element={element} handler={handleMapUpload}/>}
                  {element.elementType === 'wildlifeSearch' && <WildlifeSearch element={element} onPress={() => handleOpenWildlife(element)}/>}
                  {/* {element.elementType === 'plantSearch' && <PlantSearch element={element} handler={handleWildlifeSearch}/>} */}
                  {element.elementType === 'signature' && <Signature element={element} handler={() => handleOpenDrawing(element.elementID)}/>}
                  {element.elementType === 'consumerImage' && <ConsumerImage element={element} handler={handleImageUpload}/>}
                  {element.elementType === 'multiLineText' && <MultiLineTextInput element={element} handler={handleEditInput}/>}
                  {element.elementType === 'image' && <ImageComponent element={element} />}
                
                </View>
              )
            })
          }
        </Pressable>
      </ScrollView>

			{showWildlifeSearch && (
				<WildlifePlantSearch
					onClose={() => handleSaveWildlife()}
					checkedItems={checkedItems}
					handleCheckboxPress={handleCheckboxPress}
				/>
			)}
    </View>
  )
}

export default ConsumeForm