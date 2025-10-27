import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet } from 'react-native';

function Stickman({ currentBlock }) {
  const xPos = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(xPos, {
      toValue: currentBlock * 80,
      duration: 600, 
      useNativeDriver: true,
    }).start();
  }, [currentBlock]);

  return (
    <Animated.View style={[styles.stickman, { transform: [{ translateX: xPos }] }]}>
      <Text style={styles.text}>🏃</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stickman: {
    position: 'absolute',
    top: -50, 
    left: 20, 
  },
  text: {
    fontSize: 40,
  },
});

export default Stickman;
