import { Pressable, Text, Touchable, TouchableOpacity, View, ImageBackground } from 'react-native';
import { useUniversalState } from "../../../../Context"
import { useDispatch } from 'react-redux';

const Event = ({useAlertHelpers, event}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
    projects
  } = useUniversalState();

  const {
    handleGenerateCalendarArray,
    schedule, 
    events,
    allForms,
    currentMonth,
    currentYear,
    calendarDays,
  } = useAlertHelpers

  const dispatch = useDispatch();

  const form = allForms.find(i => i.formID === event.formID)
  const surveyColor = projects.find(i => i.projectID === event.projectID)

  return (
    <View
      style={{
        backgroundColor: event.eventID ? event.color : event.formID ? surveyColor.color : "#808080",
        padding: getResponsiveHeight(2),
        width: "100%",
        marginBottom: getResponsiveHeight(0.5),
        borderRadius: getResponsiveHeight(0),
      }}
    >
      <Text
        style={{
          color: "#171717",
          fontSize: getResponsiveHeight(11),
          fontFamily: "Poppins-Regular",
        }}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {
          event.eventID ? event.title :
          `${form.formName} due`
        }
      </Text>
    </View>
  )
}

export default Event