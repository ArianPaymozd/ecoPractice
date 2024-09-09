import React from 'react';
import {
  View,
  Image,
  StyleSheet
} from 'react-native';
import { useUniversalState } from '../../../Context';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const Lightbox = () => {
  const {
    deviceWidth,
    deviceHeight,
  } = useUniversalState();

  const scale = useSharedValue(1);

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = event.scale;
    })
    .onEnd(() => {
      scale.value = withTiming(1);
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={{
      height: deviceHeight,
      width: deviceWidth,
      position: 'absolute',
      top: 0,
      left: 0,
      backgroundColor: '#FFFFFF'
    }}>
      <GestureDetector gesture={pinchGesture}>
        <Animated.View style={[styles.pinchable, animatedStyle]}>
          <Image
            source={{ uri: 'https://example.com/your-image.jpg' }}
            style={{ width: deviceWidth, height: deviceHeight }}
            resizeMode="contain"
          />
        </Animated.View>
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