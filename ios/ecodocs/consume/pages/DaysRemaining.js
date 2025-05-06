import { Text, TouchableOpacity, View } from "react-native"
import EcoDaysRemaining from "../../assets/icons/EcoDaysRemaining.svg"
import EcoLeave from "../../assets/icons/EcoLeave.svg"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import { useDispatch } from "react-redux"
import { replaceAppState } from "../../../slices/globalValuesSlice"

const DaysRemaining = ({useConsumeHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    surveyInfo,
  } = useGlobalState()

  const dispatch = useDispatch()

  const {
    showDaysRemaining, setShowDaysRemaining,
    showForm, setShowForm,
  } = useConsumeHelpers

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        backgroundColor: "#171717",
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <TouchableOpacity
        style={{
          position: "absolute",
          top: getResponsiveHeight(72),
          left: getResponsiveWidth(16),
        }}
        onPress={() => dispatch(replaceAppState(0))}
      >
        <EcoLeave height={getResponsiveHeight(19)} width={getResponsiveWidth(19)} />
      </TouchableOpacity>
      <View
        style={{
          marginTop: getResponsiveHeight(313),
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <EcoDaysRemaining height={getResponsiveHeight(66)} width={getResponsiveWidth(55)} />
        <Text
          style={{
            marginTop: getResponsiveHeight(68),
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-Regular',
            color: '#EDEDED',
          }}
        >
          You have <Text style={{fontFamily: 'Poppins-SemiBold',}}>{Math.floor((surveyInfo.dueOn - (Date.now() / 1000)) / 86400)} days</Text> left to complete this form.       
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(20),
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-Regular',
            textAlign: 'center',
            color: '#EDEDED',
          }}
        >
          Save your progress at any time within the document.       
        </Text>
      </View>
      <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(200),
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 29,
          height: getResponsiveHeight(49),
          backgroundColor: "#76B1CC",
        }}
        onPress={() => {setShowForm(true); setShowDaysRemaining(false)}}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(15),
            fontFamily: 'Poppins-SemiBold',
            color: '#EDEDED',
          }}
        >
          Start
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default DaysRemaining