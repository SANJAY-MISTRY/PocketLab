import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Title, Button, Card, TextInput, IconButton, Text, ProgressBar, Surface, Snackbar } from 'react-native-paper';
import { saveTimers, loadTimers } from '../utils/storage';

const TimersScreen = () => {
  const [timers, setTimers] = useState([]);
  const [timerName, setTimerName] = useState('');
  const [hours, setHours] = useState('');
  const [minutes, setMinutes] = useState('');
  const [seconds, setSeconds] = useState('');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Load saved timers on component mount
  useEffect(() => {
    const fetchTimers = async () => {
      const savedTimers = await loadTimers();
      if (savedTimers.length > 0) {
        // Reset any running timers to paused state
        const restoredTimers = savedTimers.map(timer => ({
          ...timer,
          isRunning: false,
          intervalId: null
        }));
        setTimers(restoredTimers);
        showSnackbar('Timers loaded from storage');
      }
    };
    
    fetchTimers();
  }, []);

  // Save timers whenever they change
  useEffect(() => {
    const persistTimers = async () => {
      // Create a clean version of timers without intervalId for storage
      const timersToSave = timers.map(({ intervalId, ...timerData }) => timerData);
      await saveTimers(timersToSave);
    };
    
    if (timers.length > 0) {
      persistTimers();
    }
  }, [timers]);

  // Show snackbar message
  const showSnackbar = (message) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const addTimer = () => {
    if (!timerName.trim()) {
      showSnackbar('Please enter a timer name');
      return;
    }
    
    const totalSeconds = 
      (parseInt(hours || '0') * 3600) + 
      (parseInt(minutes || '0') * 60) + 
      parseInt(seconds || '0');
    
    if (totalSeconds <= 0) {
      showSnackbar('Please enter a valid time');
      return;
    }

    const newTimer = {
      id: Date.now().toString(),
      name: timerName,
      totalSeconds,
      remainingSeconds: totalSeconds,
      isRunning: false,
      intervalId: null
    };

    setTimers([...timers, newTimer]);
    setTimerName('');
    setHours('');
    setMinutes('');
    setSeconds('');
    showSnackbar('Timer added');
  };

  const toggleTimer = (id) => {
    setTimers(timers.map(timer => {
      if (timer.id === id) {
        if (timer.isRunning) {
          // Pause timer
          if (timer.intervalId) {
            clearInterval(timer.intervalId);
          }
          return { ...timer, isRunning: false, intervalId: null };
        } else {
          // Start timer
          const intervalId = setInterval(() => {
            setTimers(prevTimers => {
              const updatedTimers = prevTimers.map(t => {
                if (t.id === id) {
                  const remainingSeconds = Math.max(0, t.remainingSeconds - 1);
                  if (remainingSeconds === 0) {
                    clearInterval(t.intervalId);
                    showSnackbar(`Timer "${t.name}" completed!`);
                    return { ...t, remainingSeconds, isRunning: false, intervalId: null };
                  }
                  return { ...t, remainingSeconds };
                }
                return t;
              });
              return updatedTimers;
            });
          }, 1000);
          return { ...timer, isRunning: true, intervalId };
        }
      }
      return timer;
    }));
  };

  const resetTimer = (id) => {
    setTimers(timers.map(timer => {
      if (timer.id === id) {
        if (timer.intervalId) {
          clearInterval(timer.intervalId);
        }
        return { 
          ...timer, 
          remainingSeconds: timer.totalSeconds, 
          isRunning: false, 
          intervalId: null 
        };
      }
      return timer;
    }));
    showSnackbar('Timer reset');
  };

  const deleteTimer = (id) => {
    const timerToDelete = timers.find(timer => timer.id === id);
    setTimers(timers.filter(timer => {
      if (timer.id === id && timer.intervalId) {
        clearInterval(timer.intervalId);
      }
      return timer.id !== id;
    }));
    showSnackbar(`Timer "${timerToDelete?.name || ''}" deleted`);
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0')
    ].join(':');
  };

  // Clean up intervals on unmount
  useEffect(() => {
    return () => {
      timers.forEach(timer => {
        if (timer.intervalId) {
          clearInterval(timer.intervalId);
        }
      });
    };
  }, [timers]);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Lab Timers</Title>
            
            <TextInput
              label="Timer Name"
              value={timerName}
              onChangeText={setTimerName}
              style={styles.input}
              mode="outlined"
            />
            
            <View style={styles.timeInputContainer}>
              <TextInput
                label="Hours"
                value={hours}
                onChangeText={setHours}
                keyboardType="numeric"
                style={styles.timeInput}
                mode="outlined"
              />
              <TextInput
                label="Minutes"
                value={minutes}
                onChangeText={setMinutes}
                keyboardType="numeric"
                style={styles.timeInput}
                mode="outlined"
              />
              <TextInput
                label="Seconds"
                value={seconds}
                onChangeText={setSeconds}
                keyboardType="numeric"
                style={styles.timeInput}
                mode="outlined"
              />
            </View>
            
            <Button 
              mode="contained" 
              onPress={addTimer}
              style={styles.addButton}
            >
              Add Timer
            </Button>
          </Card.Content>
        </Card>

        {timers.map(timer => (
          <Surface key={timer.id} style={styles.timerCard}>
            <View style={styles.timerHeader}>
              <Title>{timer.name}</Title>
              <Text style={styles.timeDisplay}>
                {formatTime(timer.remainingSeconds)}
              </Text>
            </View>
            
            <ProgressBar 
              progress={timer.remainingSeconds / timer.totalSeconds} 
              color="#2980b9"
              style={styles.progressBar}
            />
            
            <View style={styles.timerControls}>
              <IconButton
                icon={timer.isRunning ? "pause" : "play"}
                size={24}
                onPress={() => toggleTimer(timer.id)}
              />
              <IconButton
                icon="refresh"
                size={24}
                onPress={() => resetTimer(timer.id)}
              />
              <IconButton
                icon="delete"
                size={24}
                onPress={() => deleteTimer(timer.id)}
              />
            </View>
          </Surface>
        ))}
      </ScrollView>
      
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'Dismiss',
          onPress: () => setSnackbarVisible(false),
        }}>
        {snackbarMessage}
      </Snackbar>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 4,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 12,
  },
  timeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeInput: {
    flex: 1,
    marginHorizontal: 4,
  },
  addButton: {
    marginTop: 8,
    backgroundColor: '#2980b9',
  },
  timerCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    elevation: 4,
  },
  timerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeDisplay: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginVertical: 8,
  },
  timerControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
});

export default TimersScreen;