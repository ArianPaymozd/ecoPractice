import { Pressable, Text, Touchable, TouchableOpacity, View, ImageBackground } from 'react-native';
import { useEffect, useState } from 'react';
import DateBox from "./DateBox"
import useAlertHelpers from "../useAlertHelpers"
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { fonts } from "@rneui/base";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import SvgButton from "../../../../ecoUI/SvgButton";
import Svg from "react-native-svg";
import { useUniversalState } from "../../../../Context"
import { replaceCalendarDays, replaceCurrentMonth, replaceCurrentYear } from '../../../slices/projectRenderSlice';
import { useDispatch } from 'react-redux';


const CalenderGrid = ({useAlertHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
  } = useUniversalState();

  //paras based on what's on the reg calendar

  const {
    handleGenerateCalendarArray,
    schedule, 
    events,
    currentMonth,
    currentYear,
    calendarDays,
  } = useAlertHelpers

  const dispatch = useDispatch();

  const weekDays = ["S", "M", "T", "W", "T", "F", "S"]
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const handlePrevMonth = () => {
    const newMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const newYear = currentMonth === 1 ? currentYear - 1 : currentYear;
  
    dispatch(replaceCurrentMonth(newMonth));
    dispatch(replaceCurrentYear(newYear));
  };
  
  const handleNextMonth = () => {
    const newMonth = currentMonth === 12 ? 1 : currentMonth + 1;
    const newYear = currentMonth === 12 ? currentYear + 1 : currentYear;

    dispatch(replaceCurrentMonth(newMonth));
    dispatch(replaceCurrentYear(newYear));
  };

  

  return (
    <View>
      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        paddingHorizontal: getResponsiveHeight(16),
        paddingBottom: getResponsiveHeight(8),
        marginTop: getResponsiveHeight(20),
      }}>
        <SvgButton
          onPress={() => handlePrevMonth()}
        >
          <EcoBack
            width={getResponsiveHeight(16)}
            height={getResponsiveHeight(16)}
          />
        </SvgButton>

        <Text style={{
          fontSize: getResponsiveHeight(15),
          color: "#f1f1f1",
          fontFamily: "Poppins-Regular",
        }}>
          {months[currentMonth-1]} {currentYear}
        </Text>

        <SvgButton
          onPress={() => handleNextMonth()}
        >
          <EcoBack
            width={getResponsiveHeight(16)}
            height={getResponsiveHeight(16)}
            transform={[{ rotate: "180deg" }]}
          />
        </SvgButton>
      </View>

      <View style={{
        borderTopColor: "#rgba(204,204,204,0.24)",
        borderTopWidth: 1,
      }}/>

      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: getResponsiveHeight(8),
        paddingHorizontal: getResponsiveHeight(28),
      }}>
        {weekDays.map((day, index) => {
          return (
            <Text
              key={index}
              style={{
                fontSize: getResponsiveHeight(12),
                color: "#cccccc",
                fontFamily: "Poppins-Medium",
              }}
            >
              {day}
            </Text>
          )
        })}
      </View>

      <View style={{
        flexDirection: "row",
        flexWrap: "wrap",
        width: "100%",
        height: "100%",
      }}>
        {calendarDays.map((i, index) => {
          return <DateBox useAlertHelpers={useAlertHelpers} 
            date={i} 
            key={index}
          />
        })}
      </View>
    </View>
  )
}

export default CalenderGrid