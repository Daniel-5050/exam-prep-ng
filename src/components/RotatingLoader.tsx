import React, { useEffect, useRef } from 'react';
import {
  Animated,
  View,
  StyleSheet,
} from 'react-native';

export default function RotatingLoader() {
  const rotateAnim = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={{
        transform: [{ rotate }],
      }}
    >
      <View style={styles.grid}>
        <View style={[styles.box, styles.box1]} />
        <View style={[styles.box, styles.box2]} />
        <View style={[styles.box, styles.box3]} />
        <View style={[styles.box, styles.box4]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: 50,
    height: 50,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  box: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },

  box1: {
    backgroundColor: '#2563EB',
  },

  box2: {
    backgroundColor: '#3B82F6',
  },

  box3: {
    backgroundColor: '#60A5FA',
  },

  box4: {
    backgroundColor: '#1D4ED8',
  },
});