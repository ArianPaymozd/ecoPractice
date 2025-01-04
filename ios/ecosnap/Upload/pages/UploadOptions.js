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
import SvgButton from '../../../ecoUI/SvgButton';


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



    handleCreateOneOffStation,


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
      <SvgButton
        onPress={() => {
          setUploadProjectID("")
          setShowUploadOptions(false); 
          setShowMainNav(true)
        }}
        style={{ 
          alignSelf: "flex-start",
          marginTop: getResponsiveHeight(75),
        }}
      >
        <EcoBackArrow />
      </SvgButton>
      <Text
        style={{
          fontSize: getResponsiveHeight(24),
          color: "#F1F1F1",
          fontFamily: "Poppins-SemiBold",
          marginTop: getResponsiveHeight(24),
        }}
      >
        What type of pictures are you taking today?
      </Text>
      <Text
        style={{
          fontSize: getResponsiveHeight(16),
          color: "#F1F1F1",
          fontFamily: "Poppins-Italic",
          marginTop: getResponsiveHeight(24),
        }}
      >
        Select an option:
      </Text>
      <Text
        style={{
          fontSize: getResponsiveHeight(13),
          color: "#F1F1F1",
          fontFamily: "Poppins-Italic",
          marginTop: getResponsiveHeight(12),
        }}
      >
        * Please note that the option you choose cannot be changed for future uploads to the same file.
      </Text>
      <TouchableOpacity
        onPress={() => {
          setUploadNumber(8);
          setCreatingStation(true)
          setShowUploadOptions(false);          
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(92),
          marginTop: getResponsiveHeight(32),
          borderWidth: 2,
          borderColor: "#98C93C",
          borderRadius: 9,
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(16),
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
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
            marginTop: getResponsiveHeight(16),
          }}
        >
          Covers directions <Text style={{fontFamily: "Poppins-SemiBold"}}>N, E, S, W, NE, SE, SW, NW</Text>
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          setUploadNumber(4);
          setCreatingStation(true)
          setShowUploadOptions(false);
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(92),
          marginTop: getResponsiveHeight(20),
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(16),
          borderWidth: 2,
          borderColor: "#91C5B7",
          borderRadius: 9,
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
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
            marginTop: getResponsiveHeight(16),
          }}
        >
          Covers directions <Text style={{fontFamily: "Poppins-SemiBold"}}>N, E, S, W</Text>
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          setUploadNumber(1);
          setCreatingStation(true)
          setShowUploadOptions(false);
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(92),
          marginTop: getResponsiveHeight(20),
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(16),
          borderWidth: 2,
          borderColor: "#93DDFF",
          borderRadius: 9,
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
          Single Photo
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Italic",
            marginTop: getResponsiveHeight(16),
          }}
        >
          Covers any bearing angle 
        </Text>
      </TouchableOpacity>
      <View 
        style={{
          marginTop: getResponsiveHeight(24),
          width: getResponsiveWidth(358),
          height: 1,
          backgroundColor: "#CCCCCC",
          opacity: 0.6,
        }}
      />
      <TouchableOpacity
        onPress={() => {
          handleCreateOneOffStation()
        }}
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(112),
          marginTop: getResponsiveHeight(24),
          paddingHorizontal: getResponsiveWidth(24),
          paddingVertical: getResponsiveHeight(16),
          borderWidth: 2,
          borderColor: "#8BC7FF",
          borderRadius: 9,
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
        One-off
        </Text>
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Italic",
            marginTop: getResponsiveHeight(16),
          }}
        >
          A one-time upload of a photo. No future uploads available for this option.
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default UploadOptions;