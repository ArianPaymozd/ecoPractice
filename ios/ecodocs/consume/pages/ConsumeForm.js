import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../Context"
import EcoLeave from "../../assets/icons/EcoLeave.svg"
import EcoSaveBlue from "../../assets/icons/EcoSaveBlue.svg"
import { useGlobalState } from "../../Context"
import TextComponent from "../../global/elements/TextComponent"
import SingleLineInput from "../../global/elements/SingleLineInput"
import Checkbox from "../../global/elements/Checkbox"
import Drawing from "../../global/elements/Drawing"
import Slider from "../../global/elements/Slider/Slider"

const ConsumeForm = ({useConsumeHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
  } = useUniversalState()

  const {
    docInfo,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    elements,
    setShowLeaving,



    
  } = useGlobalState()

  const {
    showDrawPage, setShowDrawPage,



    handleEditInput,
    handleSave,
    handleOpenDrawing,
    handleSliderValue, 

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
          marginTop: getResponsiveHeight(70),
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
      <TouchableOpacity
        style={{
          position: "absolute",
          right: getResponsiveWidth(17),
          top: getResponsiveHeight(70)
        }}
        onPress={() => handleSave()}
      >
        <EcoSaveBlue
          width={getResponsiveWidth(22)}
          height={getResponsiveHeight(22)}
        />
      </TouchableOpacity>
      <Text
        style={{
          fontFamily: "Poppins-Medium",
          color: "#CCCCCC",
          fontSize: getResponsiveHeight(12),
          marginLeft: getResponsiveWidth(55),
          marginTop: getResponsiveHeight(8),
        }}
      >
        Due: {timeConverter(surveyInfo.dueOn).date} ({Math.floor((surveyInfo.dueOn - (Date.now() / 1000)) / 86400)} days remaining) 
      </Text>
      <ScrollView
        style={{
          width: deviceWidth,
          height: getResponsiveHeight(709),
          backgroundColor: "#F1F1F1",
          marginTop: getResponsiveHeight(16),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <Pressable>
          {
            surveyElements.sort((a, b) => a.index - b.index).map((element, index) => {
              const elementInfo = elements.find(e => e.elementID === element.elementID)
              return (
                <View>
                  {element.elementType === "text" && <TextComponent element={elementInfo} />}
                  {element.elementType === "singleLineText" && <SingleLineInput element={element} handler={handleEditInput} />}
                  {element.elementType === "checkBox" && <Checkbox element={element} handler={handleEditInput} />}
                  {element.elementType === "drawing" && <Drawing element={element} handler={() => handleOpenDrawing(element.elementID)} />}
                  {element.elementType === "slider" && <Slider element={element} handler={handleSliderValue}/>}
                </View>
              )
            })
          }
        </Pressable>
      </ScrollView>
    </View>
  )
}

export default ConsumeForm