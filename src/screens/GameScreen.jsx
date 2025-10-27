import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Stickman from '../components/stickman';

export default function GameScreen() {
  const totalBlocks = 5;
  const [currentBlock, setCurrentBlock] = useState(0);
  const [predictedBlock, setPredictedBlock] = useState(null);
  const [destinationBlock, setDestinationBlock] = useState(
    Math.floor(Math.random() * totalBlocks)
  );
  const [isMoving, setIsMoving] = useState(false);

  const handlePrediction = (blockIndex) => {
    setPredictedBlock(blockIndex);
    setIsMoving(true);
  };

  useEffect(() => {
    if (isMoving) {
      const steps = generateRandomPath(totalBlocks, destinationBlock);
      let stepIndex = 0;

      const interval = setInterval(() => {
        setCurrentBlock(steps[stepIndex]);
        stepIndex++;

        if (stepIndex >= steps.length) {
          clearInterval(interval);
          setIsMoving(false);

          setTimeout(() => {
            Alert.alert(
              predictedBlock === destinationBlock
                ? '🎉 Correct Prediction!'
                : '❌ Wrong Prediction!',
              `Destination was block ${destinationBlock + 1}`
            );
          }, 400);
        }
      }, 900); 

      return () => clearInterval(interval);
    }
  }, [isMoving]);

  const generateRandomPath = (total, destination) => {
    const steps = [];
    const visited = new Set();

    while (steps.length < total - 1) {
      const rand = Math.floor(Math.random() * total);
      if (!visited.has(rand)) {
        steps.push(rand);
        visited.add(rand);
      }
    }

    if (!visited.has(destination)) steps.push(destination);
    else steps[steps.length - 1] = destination;

    return steps;
  };

  const resetGame = () => {
    setDestinationBlock(Math.floor(Math.random() * totalBlocks));
    setCurrentBlock(0);
    setPredictedBlock(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏃 Stickman Block Game</Text>

      <View style={styles.blocksContainer}>
        {[...Array(totalBlocks)].map((_, index) => (
          <View key={index} style={styles.block}>
            <Text style={styles.blockText}>{index + 1}</Text>
          </View>
        ))}
        <Stickman currentBlock={currentBlock} />
      </View>

      <View style={styles.predictions}>
        <Text style={styles.subtitle}>Guess the destination block:</Text>
        <View style={styles.buttons}>
          {[...Array(totalBlocks)].map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.button,
                predictedBlock === index && styles.selectedButton,
              ]}
              onPress={() => handlePrediction(index)}
              disabled={isMoving}
            >
              <Text style={styles.buttonText}>{index + 1}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={resetGame}>
        <Text style={styles.resetText}>🔄 Play Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f8ff', alignItems: 'center' },
  title: { fontSize: 24, marginVertical: 20, fontWeight: 'bold' },
  blocksContainer: {
    flexDirection: 'row',
    marginTop: 40,
    position: 'relative',
    justifyContent: 'center',
  },
  block: {
    width: 60,
    height: 60,
    margin: 10,
    backgroundColor: '#add8e6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blockText: { fontWeight: 'bold' },
  predictions: { marginTop: 50, alignItems: 'center' },
  subtitle: { fontSize: 18, marginBottom: 10 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  button: {
    backgroundColor: '#87cefa',
    padding: 10,
    margin: 5,
    borderRadius: 8,
  },
  selectedButton: { backgroundColor: '#4682b4' },
  buttonText: { color: 'white', fontWeight: 'bold' },
  resetBtn: { marginTop: 40, backgroundColor: '#333', padding: 12, borderRadius: 10 },
  resetText: { color: 'white', fontSize: 16 },
});
