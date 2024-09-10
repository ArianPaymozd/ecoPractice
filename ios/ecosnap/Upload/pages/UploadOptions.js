import {
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';

import EcoForwardArrow from '../../assets/icons/EcoForwardArrow.svg';
import EcoLeave from '../../assets/icons/EcoLeave.svg';
import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import { ScrollView } from 'react-native-gesture-handler';


const UploadOptions = ({useUploadHelpers}) => {
  const {
      setUploadState,
      setUploadProjectID,
      setLeaving,
      setShowMainNav,
  } = useGlobalState();

  const {
      stationData,
      projectID,
      projects,
      userEmail,
      refreshGestureRef,
      getResponsiveHeight, 
      getResponsiveWidth,
      deviceHeight,
      deviceWidth,
      permissions
  } = useUniversalState();

  const {
    showUploadOptions, setShowUploadOptions,
    uploadNumber, setUploadNumber,
    setCreatingStation,


    styles
  } = useUploadHelpers

  return (
    <View 
      style={{ 
        position: "absolute",
        width: deviceWidth,
        height: deviceHeight,
        top: 0,
        left: 0,
        backgroundColor: "#222222",
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <TouchableOpacity
        onPress={() => {
          setUploadProjectID("")
          setShowUploadOptions(false)
        }}
        style={{ 
          marginTop: getResponsiveHeight(75),
        }}
      >
        <EcoBackArrow />
      </TouchableOpacity>
      <Text
        style={{
          fontSize: getResponsiveHeight(27),
          color: "#F1F1F1",
          fontFamily: "Poppins-SemiBold",
          marginTop: getResponsiveHeight(36),
        }}
      >
        How many photos are you taking today?
      </Text>
      <Text
        style={{
          fontSize: getResponsiveHeight(15),
          color: "#F1F1F1",
          fontFamily: "Poppins-Italic",
          marginTop: getResponsiveHeight(28),
        }}
      >
        Select an option:
      </Text>
      <TouchableOpacity
        onPress={() => {
          setUploadNumber(8);
          setShowUploadOptions(false);
          setUploadState('auto');
          setShowMainNav(false);
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(107),
          marginTop: getResponsiveHeight(52),
          borderWidth: 2,
          borderColor: "#98C93C",
          borderRadius: 9,
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(20),
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(18),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
          8 Photos
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Italic",
            marginTop: getResponsiveHeight(20),
          }}
        >
          Covers directions <Text style={{fontFamily: "Poppins-SemiBold"}}>N, E, S, W, NE, SE, SW, NW</Text>
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          setUploadNumber(4);
          setShowUploadOptions(false);
          setUploadState('auto');
          setShowMainNav(false);
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(107),
          marginTop: getResponsiveHeight(28),
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(20),
          borderWidth: 2,
          borderColor: "#91C5B7",
          borderRadius: 9,
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(18),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
          4 Photos
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Italic",
            marginTop: getResponsiveHeight(20),
          }}
        >
          Covers directions <Text style={{fontFamily: "Poppins-SemiBold"}}>N, E, S, W</Text>
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          setUploadNumber(1);
          setShowUploadOptions(false);
          setUploadState('auto');
          setShowMainNav(false);
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(127),
          marginTop: getResponsiveHeight(28),
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(20),
          borderWidth: 2,
          borderColor: "#93DDFF",
          borderRadius: 9,
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(18),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
          1 Photo
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Italic",
            marginTop: getResponsiveHeight(20),
          }}
        >
          Covers one chosen direction. Direction cannot be changed for future iterations.
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default UploadOptions;