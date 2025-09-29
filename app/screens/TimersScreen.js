import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Vibration } from 'react-native';

const { width } = Dimensions.get('window');

const TimersScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Timer');
  
  // Timer state
  const [timers, setTimers] = useState([
    { id: 1, name: 'Timer 1', duration: 0, remaining: 0, isRunning: false, color: '#E91E63' },
  ]);
  
  // Stopwatch state
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  
  // Counter state
  const [counters, setCounters] = useState([
    { id: 1, name: 'Colonies', value: 0, color: '#4CAF50' },
    { id: 2, name: 'Cells', value: 0, color: '#FF5722' },
  ]);
  const [selectedCounter, setSelectedCounter] = useState(0);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      // Update timers
      setTimers(prevTimers => 
        prevTimers.map(timer => {
          if (timer.isRunning && timer.remaining > 0) {
            const newRemaining = timer.remaining - 1;
            if (newRemaining === 0) {
              Vibration.vibrate([0, 500, 200, 500]);
              Alert.alert(
                '⏰ Timer Finished!', 
                `${timer.name} has completed.`,
                [{ text: 'OK', style: 'default' }]
              );
              return { ...timer, remaining: 0, isRunning: false };
            }
            return { ...timer, remaining: newRemaining };
          }
          return timer;
        })
      );

      // Update stopwatch
      if (stopwatchRunning) {
        setStopwatchTime(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [stopwatchRunning]);

  // Pulse animation for active timers
  useEffect(() => {
    const hasRunningTimer = timers.some(timer => timer.isRunning);
    if (hasRunningTimer) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [timers]);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const addNewTimer = () => {
    const colors = ['#E91E63', '#FF9800', '#2196F3', '#4CAF50', '#9C27B0', '#FF5722'];
    const newTimer = {
      id: Date.now(),
      name: 'New Timer',
      duration: 0, // User will set the time
      remaining: 0,
      isRunning: false,
      color: colors[timers.length % colors.length]
    };
    setTimers(prev => [...prev, newTimer]);
    animatePress();
  };

  const removeTimer = (timerId) => {
    console.log('Removing timer with ID:', timerId);
    setTimers(prev => prev.filter(t => t.id !== timerId));
    animatePress();
  };

  const TabButton = ({ title, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.activeTab]}
      onPress={onPress}
    >
      <Ionicons 
        name={title === 'Timer' ? 'timer' : title === 'Stopwatch' ? 'stopwatch' : 'add-circle'} 
        size={20} 
        color={isActive ? '#4CAF50' : '#AAAAAA'} 
      />
      <Text style={[styles.tabText, isActive && styles.activeTabText]}>{title}</Text>
    </TouchableOpacity>
  );

  const TimerCard = ({ timer, index }) => {
    const [editingTime, setEditingTime] = useState(false);
    const [editingName, setEditingName] = useState(false);
    const [hours, setHours] = useState('00');
    const [minutes, setMinutes] = useState('05');
    const [seconds, setSeconds] = useState('00');
    const [tempName, setTempName] = useState(timer.name);
    const nameInputRef = useRef(null);

    // Initialize time inputs when component mounts or timer changes
    React.useEffect(() => {
      if (timer.duration > 0) {
        const totalSeconds = timer.duration;
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        setHours(h.toString().padStart(2, '0'));
        setMinutes(m.toString().padStart(2, '0'));
        setSeconds(s.toString().padStart(2, '0'));
      } else {
        // Set default values when no duration is set
        setHours('00');
        setMinutes('05');
        setSeconds('00');
      }
    }, [timer.id, timer.duration]);

    // Update tempName when timer name changes (but not when editing)
    React.useEffect(() => {
      if (!editingName) {
        setTempName(timer.name);
      }
    }, [timer.name, editingName]);

    // Handle focus when editing name starts
    React.useEffect(() => {
      if (editingName && nameInputRef.current) {
        const focusTimeout = setTimeout(() => {
          nameInputRef.current?.focus();
        }, 100);
        return () => clearTimeout(focusTimeout);
      }
    }, [editingName]);

    const startTimer = () => {
      if (timer.duration === 0 || editingTime) {
        // Parse and validate time inputs
        const h = Math.max(0, Math.min(23, parseInt(hours) || 0));
        const m = Math.max(0, Math.min(59, parseInt(minutes) || 0));
        const s = Math.max(0, Math.min(59, parseInt(seconds) || 0));
        const totalSeconds = h * 3600 + m * 60 + s;
        
        if (totalSeconds > 0) {
          setTimers(prev => prev.map(t => 
            t.id === timer.id ? { 
              ...t, 
              duration: totalSeconds, 
              remaining: totalSeconds, 
              isRunning: true 
            } : t
          ));
          setEditingTime(false);
        } else {
          Alert.alert('Invalid Time', 'Please set a valid time duration (at least 1 second).');
          return;
        }
      } else {
        // Resume existing timer
        setTimers(prev => prev.map(t => 
          t.id === timer.id ? { ...t, isRunning: true } : t
        ));
      }
      animatePress();
    };

    const pauseTimer = () => {
      setTimers(prev => prev.map(t => 
        t.id === timer.id ? { ...t, isRunning: false } : t
      ));
    };

    const resetTimer = () => {
      setTimers(prev => prev.map(t => 
        t.id === timer.id ? { 
          ...t, 
          remaining: 0, 
          duration: 0, 
          isRunning: false 
        } : t
      ));
      // Reset time inputs to default
      setHours('00');
      setMinutes('05');
      setSeconds('00');
      setEditingTime(false);
    };

    const saveTimerName = () => {
      const trimmedName = tempName.trim();
      if (trimmedName && trimmedName !== timer.name) {
        setTimers(prev => prev.map(t => 
          t.id === timer.id ? { ...t, name: trimmedName } : t
        ));
      } else if (!trimmedName) {
        // Reset to original name if empty
        setTempName(timer.name);
      }
      setEditingName(false);
    };

    const cancelNameEdit = () => {
      setTempName(timer.name);
      setEditingName(false);
    };

    const startNameEdit = () => {
      setTempName(timer.name);
      setEditingName(true);
    };

    const progress = timer.duration > 0 ? (timer.duration - timer.remaining) / timer.duration : 0;
    const isActive = timer.isRunning || timer.remaining > 0;

    return (
      <View 
        style={[
          styles.timerCard, 
          { borderLeftColor: timer.color }
        ]}
      >
        <View style={styles.timerHeader}>
          <View style={[styles.timerIcon, { backgroundColor: timer.color }]}>
            <Ionicons name="timer" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.timerInfo}>
            {editingName ? (
              <View style={styles.nameEditContainer}>
                <TextInput
                  ref={nameInputRef}
                  style={styles.nameInput}
                  value={tempName}
                  onChangeText={setTempName}
                  onSubmitEditing={saveTimerName}
                  placeholder="Enter timer name"
                  placeholderTextColor="#666666"
                  returnKeyType="done"
                  selectTextOnFocus={true}
                  blurOnSubmit={false}
                  multiline={false}
                  editable={true}
                  autoCorrect={false}
                  autoCapitalize="words"
                  onBlur={saveTimerName}
                />
                <View style={styles.nameEditButtons}>
                  <TouchableOpacity onPress={saveTimerName} style={styles.saveButton}>
                    <Ionicons name="checkmark" size={20} color="#4CAF50" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={cancelNameEdit} style={styles.cancelButton}>
                    <Ionicons name="close" size={20} color="#FF5722" />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.nameDisplayContainer}>
                <Text style={styles.timerName}>{timer.name}</Text>
                <TouchableOpacity 
                  onPress={startNameEdit}
                  style={styles.nameEditButton}
                  activeOpacity={0.7}
                >
                  <Ionicons name="create-outline" size={18} color="#4CAF50" />
                </TouchableOpacity>
              </View>
            )}
            <Text style={[
              styles.timerStatus,
              { color: timer.isRunning ? '#4CAF50' : timer.remaining > 0 ? '#FF9800' : '#AAAAAA' }
            ]}>
              {timer.isRunning ? '🔴 Running' : timer.remaining > 0 ? '⏸️ Paused' : '⚪ Ready'}
            </Text>
          </View>
          <View style={styles.timerHeaderButtons}>
            <TouchableOpacity 
              style={[styles.editButton, editingTime && styles.editButtonActive]}
              onPress={() => {
                if (editingTime) {
                  // Save the time when closing edit mode
                  const h = Math.max(0, Math.min(23, parseInt(hours) || 0));
                  const m = Math.max(0, Math.min(59, parseInt(minutes) || 0));
                  const s = Math.max(0, Math.min(59, parseInt(seconds) || 0));
                  const totalSeconds = h * 3600 + m * 60 + s;
                  
                  if (totalSeconds > 0) {
                    setTimers(prev => prev.map(t => 
                      t.id === timer.id ? { 
                        ...t, 
                        duration: totalSeconds, 
                        remaining: totalSeconds
                      } : t
                    ));
                  }
                }
                setEditingTime(!editingTime);
              }}
            >
              <Ionicons 
                name={editingTime ? "checkmark" : "time"} 
                size={20} 
                color={editingTime ? "#4CAF50" : "#AAAAAA"} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => removeTimer(timer.id)}
            >
              <Ionicons name="trash-outline" size={18} color="#FF5722" />
            </TouchableOpacity>
          </View>
        </View>
        
        {editingTime ? (
          <View style={styles.timeInputContainer}>
            <View style={styles.timeInputGroup}>
              <TextInput
                style={styles.timeInput}
                value={hours}
                onChangeText={(text) => {
                  const num = text.replace(/[^0-9]/g, '');
                  if (num === '' || (parseInt(num) >= 0 && parseInt(num) <= 23)) {
                    setHours(num.padStart(2, '0').slice(-2));
                  }
                }}
                keyboardType="numeric"
                maxLength={2}
                placeholder="00"
                placeholderTextColor="#666666"
                selectTextOnFocus={true}
              />
              <Text style={styles.timeInputLabel}>h</Text>
            </View>
            <Text style={styles.timeSeparator}>:</Text>
            <View style={styles.timeInputGroup}>
              <TextInput
                style={styles.timeInput}
                value={minutes}
                onChangeText={(text) => {
                  const num = text.replace(/[^0-9]/g, '');
                  if (num === '' || (parseInt(num) >= 0 && parseInt(num) <= 59)) {
                    setMinutes(num.padStart(2, '0').slice(-2));
                  }
                }}
                keyboardType="numeric"
                maxLength={2}
                placeholder="00"
                placeholderTextColor="#666666"
                selectTextOnFocus={true}
              />
              <Text style={styles.timeInputLabel}>m</Text>
            </View>
            <Text style={styles.timeSeparator}>:</Text>
            <View style={styles.timeInputGroup}>
              <TextInput
                style={styles.timeInput}
                value={seconds}
                onChangeText={(text) => {
                  const num = text.replace(/[^0-9]/g, '');
                  if (num === '' || (parseInt(num) >= 0 && parseInt(num) <= 59)) {
                    setSeconds(num.padStart(2, '0').slice(-2));
                  }
                }}
                keyboardType="numeric"
                maxLength={2}
                placeholder="00"
                placeholderTextColor="#666666"
                selectTextOnFocus={true}
              />
              <Text style={styles.timeInputLabel}>s</Text>
            </View>
          </View>
        ) : (
          <View style={styles.timerDisplayContainer}>
            <Animated.View style={[
              styles.timerDisplayCircle,
              { borderColor: timer.color },
              timer.isRunning && { 
                borderColor: '#4CAF50',
                transform: [{ scale: pulseAnim }]
              }
            ]}>
              <Text style={[
                styles.timerDisplay,
                timer.isRunning && { color: '#4CAF50' }
              ]}>
                {formatTime(timer.remaining)}
              </Text>
              {timer.duration > 0 && (
                <Text style={styles.timerDurationText}>
                  / {formatTime(timer.duration)}
                </Text>
              )}
            </Animated.View>
            {timer.duration > 0 && (
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${progress * 100}%`, 
                        backgroundColor: timer.isRunning ? '#4CAF50' : timer.color 
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>
                  {Math.round(progress * 100)}% complete • {formatTime(timer.duration - timer.remaining)} elapsed
                </Text>
              </View>
            )}
          </View>
        )}

        <View style={styles.timerControls}>
          <TouchableOpacity 
            style={[
              styles.controlButton, 
              styles.resetButton,
              !isActive && { opacity: 0.5 }
            ]} 
            onPress={resetTimer}
            disabled={!isActive}
          >
            <Ionicons name="refresh" size={20} color="#AAAAAA" />
            <Text style={[styles.controlButtonText, { color: '#AAAAAA' }]}>Reset</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.controlButton, 
              styles.playButton,
              { 
                backgroundColor: timer.isRunning ? '#FF5722' : 
                               timer.remaining > 0 ? '#FF9800' : 
                               timer.color 
              }
            ]} 
            onPress={timer.isRunning ? pauseTimer : startTimer}
          >
            <Ionicons 
              name={timer.isRunning ? "pause" : "play"} 
              size={20} 
              color="#FFFFFF" 
            />
            <Text style={[styles.controlButtonText, { color: '#FFFFFF' }]}>
              {timer.isRunning ? 'Pause' : timer.remaining > 0 ? 'Resume' : 'Start'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const StopwatchView = () => {
    const addLap = () => {
      if (stopwatchTime > 0) {
        const lapTime = stopwatchTime - (laps.length > 0 ? laps[laps.length - 1].total : 0);
        setLaps(prev => [...prev, { 
          id: prev.length + 1, 
          lapTime, 
          total: stopwatchTime 
        }]);
      }
    };

    const resetStopwatch = () => {
      setStopwatchTime(0);
      setStopwatchRunning(false);
      setLaps([]);
    };

    return (
      <ScrollView 
        style={styles.stopwatchScrollView}
        contentContainerStyle={styles.stopwatchScrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.stopwatchContainer}>
          <View style={styles.stopwatchHeader}>
            <Text style={styles.stopwatchTitle}>Stopwatch</Text>
            <Text style={styles.stopwatchSubtitle}>Precision timing for experiments</Text>
          </View>

          <View style={styles.stopwatchDisplayContainer}>
            <Animated.View style={[
              styles.stopwatchCircle,
              stopwatchRunning && { transform: [{ scale: pulseAnim }] }
            ]}>
              <Text style={styles.stopwatchDisplay}>{formatTime(stopwatchTime)}</Text>
              <Text style={styles.stopwatchLabel}>
                {stopwatchRunning ? 'Running' : stopwatchTime > 0 ? 'Stopped' : 'Ready'}
              </Text>
            </Animated.View>
          </View>
          
          <View style={styles.stopwatchControls}>
            <View style={styles.stopwatchButtonRow}>
              <TouchableOpacity
                style={[
                  styles.stopwatchButton, 
                  styles.lapButton,
                  stopwatchTime === 0 && { opacity: 0.5 }
                ]}
                onPress={addLap}
                disabled={stopwatchTime === 0}
              >
                <Ionicons name="flag" size={24} color="#4CAF50" />
                <Text style={[styles.stopwatchButtonText, { color: '#4CAF50' }]}>Lap</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.stopwatchButton, 
                  styles.resetStopwatchButton,
                  (stopwatchTime === 0 && !stopwatchRunning) && { opacity: 0.5 }
                ]}
                onPress={resetStopwatch}
                disabled={stopwatchTime === 0 && !stopwatchRunning}
              >
                <Ionicons name="refresh" size={24} color="#AAAAAA" />
                <Text style={[styles.stopwatchButtonText, { color: '#AAAAAA' }]}>Reset</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.stopwatchMainButton,
                { backgroundColor: stopwatchRunning ? '#FF5722' : '#4CAF50' }
              ]}
              onPress={() => {
                setStopwatchRunning(!stopwatchRunning);
                animatePress();
              }}
            >
              <Ionicons 
                name={stopwatchRunning ? "pause" : "play"} 
                size={32} 
                color="#FFFFFF" 
              />
              <Text style={[styles.stopwatchMainButtonText, { color: '#FFFFFF' }]}>
                {stopwatchRunning ? 'Pause' : 'Start'}
              </Text>
            </TouchableOpacity>
          </View>

          {laps.length > 0 && (
            <View style={styles.lapsContainer}>
              <Text style={styles.lapsTitle}>Lap Times</Text>
              <ScrollView style={styles.lapsList} showsVerticalScrollIndicator={false}>
                {laps.slice().reverse().map((lap, index) => (
                  <View key={lap.id} style={styles.lapItem}>
                    <Text style={styles.lapNumber}>#{laps.length - index}</Text>
                    <Text style={styles.lapTime}>{formatTime(lap.lapTime)}</Text>
                    <Text style={styles.lapTotal}>{formatTime(lap.total)}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    );
  };

  const CounterView = () => {
    const incrementCounter = (id) => {
      setCounters(prev => prev.map(counter =>
        counter.id === id ? { ...counter, value: counter.value + 1 } : counter
      ));
      animatePress();
    };

    const decrementCounter = (id) => {
      setCounters(prev => prev.map(counter =>
        counter.id === id ? { ...counter, value: Math.max(0, counter.value - 1) } : counter
      ));
    };

    const resetCounter = (id) => {
      setCounters(prev => prev.map(counter =>
        counter.id === id ? { ...counter, value: 0 } : counter
      ));
    };

    const resetAllCounters = () => {
      setCounters(prev => prev.map(counter => ({ ...counter, value: 0 })));
    };

    const addCounter = () => {
      const colors = ['#4CAF50', '#FF5722', '#2196F3', '#FF9800', '#9C27B0', '#795548'];
      const names = ['Colonies', 'Cells', 'Samples', 'Reactions', 'Plates', 'Tubes'];
      const newId = Math.max(...counters.map(c => c.id)) + 1;
      const newCounter = {
        id: newId,
        name: names[Math.min(newId - 1, names.length - 1)] || `Counter ${newId}`,
        value: 0,
        color: colors[Math.min(newId - 1, colors.length - 1)] || '#4CAF50'
      };
      setCounters(prev => [...prev, newCounter]);
    };

    const removeCounter = (id) => {
      if (counters.length > 1) {
        setCounters(prev => prev.filter(counter => counter.id !== id));
        if (selectedCounter >= counters.length - 1) {
          setSelectedCounter(0);
        }
      }
    };

    const currentCounter = counters[selectedCounter] || counters[0];
    const totalCount = counters.reduce((sum, counter) => sum + counter.value, 0);

    return (
      <ScrollView 
        style={styles.counterScrollView}
        contentContainerStyle={styles.counterScrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        bounces={false}
        scrollEventThrottle={16}
      >
        <View style={styles.counterContainer}>
          <View style={styles.counterHeader}>
            <Text style={styles.counterTitle}>Lab Counter</Text>
            <Text style={styles.counterSubtitle}>Count colonies, cells, and samples</Text>
          </View>

          {/* Counter Selector */}
          <ScrollView 
            horizontal 
            style={styles.counterSelector} 
            contentContainerStyle={styles.counterSelectorContent}
            showsHorizontalScrollIndicator={false}
          >
            {counters.map((counter, index) => (
              <TouchableOpacity
                key={counter.id}
                style={[
                  styles.counterTab,
                  { borderColor: counter.color },
                  selectedCounter === index && { backgroundColor: counter.color + '20' }
                ]}
                onPress={() => setSelectedCounter(index)}
              >
                <Text style={[
                  styles.counterTabText,
                  selectedCounter === index && { color: counter.color }
                ]}>
                  {counter.name}
                </Text>
                <Text style={[styles.counterTabValue, { color: counter.color }]}>
                  {counter.value}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.addCounterTab} onPress={addCounter}>
              <Ionicons name="add" size={24} color="#4CAF50" />
            </TouchableOpacity>
          </ScrollView>

          {/* Main Counter Display */}
          <View style={styles.mainCounterContainer}>
            <View style={styles.counterDisplaySection}>
              <Animated.View 
                style={[
                  styles.counterCircle,
                  { borderColor: currentCounter.color },
                  { transform: [{ scale: scaleAnim }] }
                ]}
              >
                <Text style={styles.counterCircleText}>{currentCounter.value}</Text>
                <Text style={styles.counterCircleLabel}>{currentCounter.name}</Text>
              </Animated.View>
            </View>

            <View style={styles.counterControlsSection}>
              <TouchableOpacity
                style={[
                  styles.counterControlButton, 
                  styles.decrementButton,
                  currentCounter.value === 0 && { opacity: 0.5 }
                ]}
                onPress={() => decrementCounter(currentCounter.id)}
                disabled={currentCounter.value === 0}
              >
                <Ionicons name="remove" size={36} color="#FF5722" />
              </TouchableOpacity>

              <View style={styles.counterValueDisplay}>
                <Text style={styles.counterValueText}>{currentCounter.value}</Text>
                <Text style={styles.counterValueLabel}>{currentCounter.name}</Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.counterControlButton, 
                  styles.incrementButton,
                  { backgroundColor: currentCounter.color }
                ]}
                onPress={() => incrementCounter(currentCounter.id)}
              >
                <Ionicons name="add" size={36} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Statistics */}
          <View style={styles.counterStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Count</Text>
              <Text style={styles.statValue}>{totalCount}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Average</Text>
              <Text style={styles.statValue}>
                {counters.length > 0 ? Math.round(totalCount / counters.length) : 0}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Counters</Text>
              <Text style={styles.statValue}>{counters.length}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.counterActions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.resetSingleButton]}
              onPress={() => resetCounter(currentCounter.id)}
            >
              <Ionicons name="refresh" size={20} color="#FF9800" />
              <Text style={[styles.actionButtonText, { color: '#FF9800' }]}>
                Reset Current
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.resetAllButton]}
              onPress={resetAllCounters}
            >
              <Ionicons name="refresh-circle" size={20} color="#FF5722" />
              <Text style={[styles.actionButtonText, { color: '#FF5722' }]}>
                Reset All
              </Text>
            </TouchableOpacity>

            {counters.length > 1 && (
              <TouchableOpacity
                style={[styles.actionButton, styles.removeButton]}
                onPress={() => removeCounter(currentCounter.id)}
              >
                <Ionicons name="trash" size={20} color="#AAAAAA" />
                <Text style={[styles.actionButtonText, { color: '#AAAAAA' }]}>
                  Remove
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TabButton
          title="Timer"
          isActive={activeTab === 'Timer'}
          onPress={() => setActiveTab('Timer')}
        />
        <TabButton
          title="Stopwatch"
          isActive={activeTab === 'Stopwatch'}
          onPress={() => setActiveTab('Stopwatch')}
        />
        <TabButton
          title="Counter"
          isActive={activeTab === 'Counter'}
          onPress={() => setActiveTab('Counter')}
        />
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {activeTab === 'Timer' && (
          <ScrollView 
            style={styles.scrollContent}
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Lab Timers</Text>
              <Text style={styles.sectionSubtitle}>Manage multiple experiment timers</Text>
            </View>
            {timers.map((timer, index) => (
              <TimerCard key={timer.id} timer={timer} index={index} />
            ))}
            
            {/* Add New Timer Button */}
            <TouchableOpacity style={styles.addTimerButton} onPress={addNewTimer}>
              <Ionicons name="add-circle" size={24} color="#4CAF50" />
              <Text style={styles.addTimerText}>Add New Timer</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
        
        {activeTab === 'Stopwatch' && <StopwatchView />}
        
        {activeTab === 'Counter' && <CounterView />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  headerContainer: {
    backgroundColor: '#121212',
    paddingTop: 40,
    paddingBottom: 5,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: '500',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  contentContainer: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  activeTab: {
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
  },
  tabText: {
    fontSize: 14,
    color: '#AAAAAA',
    marginLeft: 6,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#AAAAAA',
  },
  // Timer Styles
  timerCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  timerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  timerInfo: {
    flex: 1,
  },
  timerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  timerStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  editButton: {
    padding: 8,
    borderRadius: 6,
  },
  editButtonActive: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  nameDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  nameEditButton: {
    padding: 8,
    marginLeft: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  editIcon: {
    marginLeft: 8,
  },
  nameEditContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 8,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  nameInput: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: 'transparent',
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
  },
  nameEditButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  saveButton: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  cancelButton: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 87, 34, 0.2)',
  },
  timerDisplayContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  timerDisplayCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    marginBottom: 16,
  },
  timerDisplay: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    fontFamily: 'monospace',
  },
  timerDurationText: {
    fontSize: 14,
    color: '#AAAAAA',
    textAlign: 'center',
    fontFamily: 'monospace',
    marginTop: 4,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#333333',
    borderRadius: 3,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#AAAAAA',
  },
  timeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  timeInputGroup: {
    alignItems: 'center',
  },
  timeInput: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 16,
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    width: 70,
    fontFamily: 'monospace',
    borderWidth: 1,
    borderColor: '#333333',
  },
  timeInputLabel: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 4,
  },
  timeSeparator: {
    fontSize: 24,
    color: '#FFFFFF',
    marginHorizontal: 12,
  },
  timerControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 100,
    justifyContent: 'center',
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  resetButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#333333',
  },
  playButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  // Stopwatch Styles
  stopwatchScrollView: {
    flex: 1,
  },
  stopwatchScrollContent: {
    flexGrow: 1,
    paddingBottom: 50,
  },
  stopwatchContainer: {
    flex: 1,
    padding: 20,
  },
  stopwatchHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  stopwatchTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  stopwatchSubtitle: {
    fontSize: 16,
    color: '#AAAAAA',
  },
  stopwatchDisplayContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  stopwatchCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 4,
    borderColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
  },
  stopwatchDisplay: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'monospace',
    marginBottom: 8,
  },
  stopwatchLabel: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  stopwatchControls: {
    alignItems: 'center',
    marginBottom: 30,
  },
  stopwatchButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  stopwatchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 100,
    justifyContent: 'center',
  },
  stopwatchMainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 50,
    minWidth: 160,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  stopwatchMainButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  lapButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  resetStopwatchButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#333333',
  },
  stopwatchButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  lapsContainer: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 16,
  },
  lapsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  lapsList: {
    maxHeight: 200,
  },
  lapItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    marginBottom: 8,
  },
  lapNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    width: 40,
  },
  lapTime: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'monospace',
    flex: 1,
    textAlign: 'center',
  },
  lapTotal: {
    fontSize: 14,
    color: '#AAAAAA',
    fontFamily: 'monospace',
    width: 80,
    textAlign: 'right',
  },
  // Counter Styles
  counterScrollView: {
    flex: 1,
  },
  counterScrollContent: {
    flexGrow: 1,
    paddingBottom: 50,
  },
  headerContainer: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    marginBottom: 24,
  },
  counterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  counterSubtitle: {
    fontSize: 16,
    color: '#AAAAAA',
  },
  counterSelector: {
    marginBottom: 30,
    maxHeight: 100,
  },
  counterSelectorContent: {
    paddingHorizontal: 4,
  },
  counterTab: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    minWidth: 100,
    alignItems: 'center',
    borderWidth: 2,
  },
  counterTabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  counterTabValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  addCounterTab: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
  },
  mainCounterContainer: {
    marginBottom: 30,
  },
  counterDisplaySection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  counterControlsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  counterValueDisplay: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 20,
  },
  counterValueText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  counterValueLabel: {
    fontSize: 16,
    color: '#AAAAAA',
    marginTop: 4,
  },
  counterCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    marginBottom: 20,
  },
  counterCircleText: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  counterCircleLabel: {
    fontSize: 16,
    color: '#AAAAAA',
    fontWeight: '600',
  },
  counterMainControls: {
    flexDirection: 'row',
    gap: 20,
  },
  counterControlButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  decrementButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FF5722',
  },
  incrementButton: {
    // backgroundColor set dynamically
  },
  counterStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  counterActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#333333',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  // New Timer Styles
  addTimerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 20,
    marginTop: 16,
    marginHorizontal: 16,
  },
  addTimerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginLeft: 8,
  },
  timerHeaderButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deleteButton: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 87, 34, 0.1)',
  },
});

export default TimersScreen;
