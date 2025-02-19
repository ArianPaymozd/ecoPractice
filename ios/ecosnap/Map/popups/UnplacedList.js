import React from 'react';
import { useUniversalState } from '../../../Context';
import { useGlobalState } from '../../Context';
import { Image, Text, TouchableOpacity, View, Pressable } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import EcoSnapEmptyPic from '../../assets/icons/EcoSnapEmptyPic.svg';
import EcoWarning from "../../assets/icons/EcoWarning.svg";
import SlideUp from '../../../universalComponents/SlideUp';
import SvgButton from '../../../ecoUI/SvgButton';


const UnplacedList = ({useMapHelpers}) => {
  const { 
    setShowMainNav 
  } = useGlobalState();

  const {
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    images
  } = useUniversalState();

  const {
    selectedStationImages,
    unplaced,
    setShowSelectionPopUp,



    selectMarker,



    styles
  } = useMapHelpers


  return (
    <>
      <SlideUp
        toggler={() => {
          setShowSelectionPopUp(false);
          setShowMainNav(true);
        }}
        padding={true}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
          <SvgButton
            style={{ marginRight: getResponsiveWidth(14) }}
            onPress={() => {
              setShowSelectionPopUp(false);
              setShowMainNav(true);
            }}
          >
            <EcoBackArrow />
          </SvgButton>
          <Text style={{ ...styles.headerText, fontSize: getResponsiveHeight(16.5), marginRight: getResponsiveWidth(10) }}>Location Needed ({unplaced.length})</Text>
          <EcoWarning width={getResponsiveWidth(19)} height={getResponsiveHeight(19)} />
        </View>
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(204,204,204, 0.6)',
            marginBottom: getResponsiveHeight(28),
            marginTop: getResponsiveHeight(20),
          }}
        >

          {console.log(images)}
        </View>
        <ScrollView style={{ height: getResponsiveHeight(400), marginBottom: getResponsiveHeight(24) }}>
          <Pressable>
            {unplaced.map((station, idx) => {
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => selectMarker(station)}
                  style={{ flexDirection: 'row', marginBottom: getResponsiveHeight(44), justifyContent: 'space-between' }}
                >
                  <View style={{ flexDirection: 'row' }}>
                    {images.some(i => i.stationID === station.stationID) ?
                      <Image
                        style={{ height: getResponsiveHeight(84), width: getResponsiveWidth(171), borderRadius: 7 }}
                        //source={{ uri: images.find(i => i.stationID === station.stationID && station.oneOff ? i.imageLink : i.dir === "N").imageLink }}
                        source={{ uri: images.find(i => i.stationID === station.stationID && (station.oneOff || i.dir === "N")).imageLink }}
                      />
                    : <View
                        style={{
                          height: getResponsiveHeight(84),
                          width: getResponsiveWidth(171),
                          borderRadius: 7,
                          backgroundColor: 'rgba(90, 90, 90, 0.4)',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <EcoSnapEmptyPic width={getResponsiveWidth(23)} height={getResponsiveHeight(19)} />
                      </View>
                    }

                    <View style={{ marginLeft: getResponsiveWidth(16) }}>
                      <Text
                        style={{
                          fontFamily: 'Poppins-SemiBold',
                          fontSize: getResponsiveHeight(15),
                          color: 'rgba(241, 241, 241, 0.8)',
                          marginBottom: getResponsiveHeight(12),
                        }}
                      >
                        {station.stationName}
                      </Text>
                      <Text style={{ fontSize: getResponsiveHeight(12), fontFamily: 'Poppins-Italic', color: '#fea91d' }}>
                        Missing Location
                      </Text>
                    </View>
                    <View
                      style={{
                        position: 'absolute',
                        top: getResponsiveHeight(8),
                        left: getResponsiveWidth(141),
                      }}
                    >
                      <EcoWarning width={getResponsiveWidth(22)} height={getResponsiveHeight(22)} />
                    </View>
                  </View>

                  <View style={{ justifyContent: 'center' }}>
                    <EcoBackArrow style={{ transform: [{ rotateY: '180deg' }] }} />
                  </View>
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </ScrollView>
      </SlideUp>
    </>
  );
};

export default UnplacedList;
