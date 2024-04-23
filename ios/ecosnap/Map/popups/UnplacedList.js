import React from 'react';
import { useUniversalState } from '../../../Context';
import { useGlobalState } from '../../Context';
import { Image, Text, TouchableOpacity, View, Pressable } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import EcoSnapEmptyPic from '../../assets/icons/EcoSnapEmptyPic.svg';
import SlideUp from '../../../universalComponents/SlideUp';


const UnplacedList = ({useMapHelpers}) => {
  const { 
    setShowMainNav 
  } = useGlobalState();

  const {
    deviceWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const {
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
          <TouchableOpacity
            style={{ width: 27 }}
            onPress={() => {
              setShowSelectionPopUp(false);
              setShowMainNav(true);
            }}
          >
            <EcoBackArrow />
          </TouchableOpacity>
          <Text style={{ ...styles.headerText, fontSize: 18 }}>Unspecified Photo Stations ({unplaced.length})</Text>
        </View>
        <View style={{ marginLeft: 27 }}>
          <Text style={{ ...styles.subtitle, marginTop: 12 }}>Select a photo station to add a location to.</Text>
        </View>
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(204,204,204, 0.6)',
            marginBottom: 28,
            marginTop: 20,
          }}
        ></View>
        <ScrollView style={{ height: getResponsiveHeight(128), marginBottom: getResponsiveHeight(24) }}>
          <Pressable>
            {unplaced.map((station, idx) => {
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => selectMarker(station)}
                  style={{ flexDirection: 'row', marginBottom: 44, justifyContent: 'space-between' }}
                >
                  <View style={{ flexDirection: 'row' }}>
                    {Object.keys(station.stationData).length > 0 ?
                      <Image
                        style={{ height: 84, width: deviceWidth / 2 - 0.08 * deviceWidth, borderRadius: 7 }}
                        source={{ uri: station.stationData[Object.keys(station.stationData)[0]]['N'].fileData }}
                      />
                    : <View
                        style={{
                          height: 84,
                          width: deviceWidth / 2 - 24,
                          borderRadius: 7,
                          backgroundColor: 'rgba(90, 90, 90, 0.4)',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <EcoSnapEmptyPic width={23} height={19} />
                      </View>
                    }

                    <View style={{ marginLeft: 16 }}>
                      <Text
                        style={{
                          fontFamily: 'Poppins-SemiBold',
                          fontSize: 15,
                          color: 'rgba(241, 241, 241, 0.8)',
                          marginBottom: 12,
                        }}
                      >
                        {station.stationName}
                      </Text>
                      <Text style={{ fontSize: 12, fontFamily: 'Poppins-Italic', color: '#fea91d' }}>
                        Missing Location
                      </Text>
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
