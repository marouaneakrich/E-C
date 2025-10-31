import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  FadeOut,
} from 'react-native-reanimated';

const AnimatedImage = Animated.createAnimatedComponent(Image);
export default function AnimatedSplash({ onAnimationFinish, imageSource }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        {
          scale: scale.value,
        },
      ],
    };
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      scale.value = withTiming(1.5, { duration: 1500 });
      opacity.value = withTiming(0, { duration: 2000 }, (isFinished) => {
        if (isFinished) {
          if (onAnimationFinish) {
            onAnimationFinish();
          }
        }
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);



  return (
    <View style={styles.container}>
      <Animated.View style={[styles.imageContainer, animatedStyle]}>
        <AnimatedImage
          source={imageSource}
          style={styles.image}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
