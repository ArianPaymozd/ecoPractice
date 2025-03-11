import React, { useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  Touchable
} from 'react-native';
import { useUniversalState } from '../../../Context';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import EcoDownload from '../../assets/icons/EcoDownload.svg';
import { useGlobalState } from '../../Context';

const Lightbox = ({useGalleryHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    curStation,
    setShowMainNav,
  } = useGlobalState();

  const {
    showLightbox, setShowLightbox,
    lightboxImage, setLightboxImage,

    returnCoords,



    dirMap,

    handleDownloadImage,
  } = useGalleryHelpers

  const [areaSize, setAreaSize] = useState({width: 0, height: 0});

  const zoomDifference = useSharedValue({x: 0, y: 0})
  const zoomStart = useSharedValue({x: 0, y: 0})
  const startScale = useSharedValue(0);
  const zooming = useSharedValue(false) 
  const scale = useSharedValue(1);
  const zoomX = useSharedValue(0);
  const zoomY = useSharedValue(0);
  const opacity = useSharedValue(1);

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = event.scale;
    })
    .onEnd(() => {
      scale.value = withTiming(1);
    });

    const zoom = Gesture.Pinch()
  .onStart((event) => {
    zooming.value = true
    const middleX = areaSize.width / 2
    const middleY = areaSize.height / 2
    startScale.value = scale.value;
    zoomDifference.value = {x: middleX - event.focalX, y: middleY - event.focalY}
    zoomStart.value = {x: zoomX.value, y: zoomY.value}
  })
  .onUpdate((event) => {
    const {velocity} = event
    scale.value = startScale.value * event.scale
    if (startScale.value * event.scale <= 1.05) {
      opacity.value = withTiming(1)
    } else {
      opacity.value = withTiming(0)
    }
    if (velocity > 0) {
      if (Math.abs(zoomX.value - zoomStart.value.x) < Math.abs(zoomDifference.value.x)) {  
        if (zoomDifference.value.x > 0) {
          zoomX.value = zoomX.value + (5 / scale.value)
        } else {
          zoomX.value = zoomX.value - (5 / scale.value)
        }
      }
      if (Math.abs(zoomY.value - zoomStart.value.y) < Math.abs(zoomDifference.value.y)) {
        if (zoomDifference.value.y > 0) {
          zoomY.value = zoomY.value + (5 / scale.value)
        } else {
          zoomY.value = zoomY.value - (5 / scale.value)
        }
      }
    } else {
      if (zoomX.value > 0) {
        zoomX.value = zoomX.value - (5 / scale.value)
      }
      if (zoomY.value > 0) {
        zoomY.value = zoomY.value - (5 / scale.value)
      }
      if (zoomX.value < 0) {
        zoomX.value = zoomX.value + (5 / scale.value)
      }
      if (zoomY.value < 0) {
        zoomY.value = zoomY.value + (5 / scale.value)
      }
    }
  })
  .onEnd(() => {
    zooming.value = false
  })

  const zoomStyles= useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { translateX: zoomX.value },
        { translateY: zoomY.value },
      ],
    };
  });

  const fadeStyles = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  })

  return (
    <View style={{
      height: deviceHeight,
      width: deviceWidth,
      position: 'absolute',
      top: 0,
      left: 0,
      backgroundColor: '#141414'
    }}>
      <GestureDetector gesture={zoom}>
        <View
          onLayout={(event) => {
            const {width, height} = event.nativeEvent.layout;
            setAreaSize({width: width, height: height});
          }}
        >
          <TouchableOpacity
            style={{
              marginTop: getResponsiveHeight(75),
              marginLeft: getResponsiveWidth(16),
            }}
            onPress={() => {setShowLightbox(false); setLightboxImage(null); setShowMainNav(true)}}
          >
            <EcoBackArrow />
          </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDownloadImage()}
              style={{
                position: 'absolute',
                right: getResponsiveWidth(16),
                top: getResponsiveHeight(75),
              }}
            >
              <EcoDownload />
            </TouchableOpacity>
          <Animated.Image 
            style={[
              {
                position: 'relative',
                zIndex: 20,
                height: getResponsiveHeight(172),
                width: getResponsiveWidth(388),
                marginTop: getResponsiveHeight(247),
              },
              zoomStyles
            ]}
            source={{ uri: lightboxImage.imageLink }}
          />
          <Animated.View
            style={[
              {
                marginTop: getResponsiveHeight(108), 
                height: getResponsiveHeight(256),
                width: deviceWidth,
                borderTopColor: '#5A5A5A',
                borderTopWidth: 1,
                paddingHorizontal: getResponsiveWidth(16),
              },
              fadeStyles
            ]}
          >
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getResponsiveHeight(13),
                color: '#CCCCCC',
                marginTop: getResponsiveHeight(16),
              }}
            >
              File Name: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{curStation.stationName}</Text>
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getResponsiveHeight(13),
                color: '#CCCCCC',
                marginTop: getResponsiveHeight(8),
              }}
            >
              Date: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{lightboxImage.date}</Text>
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getResponsiveHeight(13),
                color: '#CCCCCC',
                marginTop: getResponsiveHeight(8),
              }}
            >
              Direction: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{dirMap.find((i) => i.value === lightboxImage.dir).label}</Text>
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getResponsiveHeight(13),
                color: '#CCCCCC',
                marginTop: getResponsiveHeight(8),
              }}
            >
              Longitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(lightboxImage).lng}</Text>
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getResponsiveHeight(13),
                color: '#CCCCCC',
                marginTop: getResponsiveHeight(8),
              }}
            >
              Latitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(lightboxImage).lat}</Text>
            </Text>
          </Animated.View>
        </View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  pinchable: {
    flex: 1,
  },
});

export default Lightbox;