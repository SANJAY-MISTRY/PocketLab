import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, ProgressBar } from 'react-native-paper';

const Timer = ({ id, name, duration, onDelete, onComplete }) => {
  const [remaining, setRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(1);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setRemaining(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            if (onComplete) onComplete(id);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, id, onComplete]);

  useEffect(() => {
    setProgress(remaining / duration);
  }, [remaining, duration]);

  const toggleTimer = () => {
    setIsRunning(prev => !prev);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setRemaining(duration);
    setProgress(1);
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.time}>{formatTime(remaining)}</Text>
        </View>
        <ProgressBar progress={progress} color="#2980b9" style={styles.progress} />
        <View style={styles.controls}>
          <IconButton
            icon={isRunning ? "pause" : "play"}
            size={24}
            onPress={toggleTimer}
          />
          <IconButton
            icon="restart"
            size={24}
            onPress={resetTimer}
          />
          <IconButton
            icon="delete"
            size={24}
            onPress={() => onDelete(id)}
          />
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    elevation: 2,
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  time: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2980b9',
  },
  progress: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
});

export default Timer;