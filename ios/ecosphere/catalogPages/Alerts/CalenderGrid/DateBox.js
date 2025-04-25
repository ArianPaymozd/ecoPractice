import { Pressable, Text, Touchable, TouchableOpacity, View, ImageBackground } from 'react-native';
import { useUniversalState } from "../../../../Context"
import Event from "./Event"
import { useDispatch } from 'react-redux';

const DateBox = ({useAlertHelpers, date}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
  } = useUniversalState()

  const {
		events,
		schedule,
		allForms,
    currentMonth,
    currentYear,
    calendarDays,
  } = useAlertHelpers

  const dispatch = useDispatch();


  return (
    <View style={{
      flexDirection: "column",
      alignItems: "center",
      width: deviceWidth/7-0.001,
      height: getResponsiveHeight(104),
      borderTopColor: "#rgba(204,204,204,0.24)",
      borderTopWidth: 1,
      paddingVertical: getResponsiveHeight(2),
      borderRightColor: "#rgba(204,204,204,0.24)",
      borderRightWidth: 1,
    }}>
      <Text style={{
        color: "#cccccc",
        fontSize: getResponsiveHeight(14),
        fontFamily: "Poppins-Medium",
        marginBottom: getResponsiveHeight(8),
      }}>
        {date ? date : ''}
      </Text>

      {/* {schedule.filter(e => {
        const eventUnixTime = e.dueOn ?? e.dateFrameStart;
        const unixTime = Math.floor(new Date(currentYear, currentMonth - 1, date).getTime() / 1000);
        const nextMonthUnixTime = Math.floor(new Date(currentYear, currentMonth, 0).getTime() / 1000);
        return (
          eventUnixTime >= unixTime && eventUnixTime <= nextMonthUnixTime
        )
      })
      .map((event, index) => {
        return (
          <Event event={event} key={index} />
        )
      })} */}
    </View>
  )
}

export default DateBox