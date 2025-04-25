import { Pressable, Text, Touchable, TouchableOpacity, View, ImageBackground } from 'react-native';
import { useUniversalState } from "../../../../Context"
import Event from "./Event"
import { useDispatch } from 'react-redux';
import { unix } from 'moment/moment';
import useAlertHelpers from "../useAlertHelpers"


const DateBox = ({useAlertHelpers, date}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
  } = useUniversalState()

  const {
		schedule,
		allForms,
    currentMonth,
    currentYear,
    calendarDays,



    handleGridDayPress,



  } = useAlertHelpers

  const dispatch = useDispatch();


  return (
    <TouchableOpacity 
      onPress={() => {
        handleGridDayPress(date)
      }}
      style={{
        flexDirection: "column",
        alignItems: "center",
        width: deviceWidth/7-0.001,
        height: getResponsiveHeight(106),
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
        marginBottom: getResponsiveHeight(3),
      }}>
        {date ? date : ''}
      </Text>

      {date ?
        schedule.filter(e => {
          const eventStart = e.dueOn ?? e.dateFrameStart;
          const eventEnd = e.dueOn ?? e.dateFrameEnd;

          const dayStart = Math.floor(new Date(currentYear, currentMonth - 1, date).getTime() / 1000);
          const dayEnd = Math.floor(new Date(currentYear, currentMonth - 1, date + 1).getTime() / 1000) - 1;

          return (
            (eventStart >= dayStart && eventEnd <= dayEnd) ||
            (eventStart < dayStart && eventEnd > dayStart) ||
            (eventStart < dayEnd && eventEnd > dayEnd)
          );
        })
        .slice(0, 4)
        .map((event, index) => {
          return (
            <Event useAlertHelpers={useAlertHelpers} event={event} key={index} />
          )
        })
        : null
      }

    </TouchableOpacity>
  )
}

export default DateBox;