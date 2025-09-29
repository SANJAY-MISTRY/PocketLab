import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Button, TextInput, ProgressBar, Text } from 'react-native-paper';

interface Timer {
  id: string;
  name: string;
  duration: number;
  remaining: number;
  isRunning: boolean;
}

export default function TimersScreen() {
  const [timers, setTimers] = useState<Timer[]>([]);
  const [timerName, setTimerName] = useState('');
  const [duration, setDuration] = useState('');

  const addTimer = () => {
    if (timerName && duration) {
      const newTimer: Timer = {
        id: Date.now().toString(),
        name: timerName,
        duration: parseInt(duration) * 60, // Convert to seconds
        remaining: parseInt(duration) * 60,
        isRunning: false,
      };
      setTimers([...timers, newTimer]);
      setTimerName('');
      setDuration('');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>Lab Timers</Title>
      
      <Card style={styles.card}>
        <Card.Content>
          <Title>Add New Timer</Title>
          <TextInput
            label="Timer Name"
            value={timerName}
            onChangeText={setTimerName}
            style={styles.input}
          />
          <TextInput
            label="Duration (minutes)"
            value={duration}
            onChangeText={setDuration}
            keyboardType="numeric"
            style={styles.input}
          />
          <Button mode="contained" onPress={addTimer} style={styles.button}>
            Add Timer
          </Button>
        </Card.Content>
      </Card>
      
      {timers.map((timer) => (
        <Card key={timer.id} style={styles.timerCard}>
          <Card.Content>
            <Title>{timer.name}</Title>
            <Text>
              {Math.floor(timer.remaining / 60)}:
              {(timer.remaining % 60).toString().padStart(2, '0')}
            </Text>
            <ProgressBar
              progress={timer.remaining / timer.duration}
              style={styles.progressBar}
            />
          </Card.Content>
          <Card.Actions>
            <Button 
              icon={timer.isRunning ? 'pause' : 'play'}
              mode="outlined"
            >
              {timer.isRunning ? 'Pause' : 'Start'}
            </Button>
            <Button icon="refresh" mode="outlined">Reset</Button>
            <Button icon="delete" mode="outlined">Delete</Button>
          </Card.Actions>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 8,
  },
  timerCard: {
    marginBottom: 16,
  },
  progressBar: {
    marginVertical: 10,
  },
});