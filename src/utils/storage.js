import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
export const STORAGE_KEYS = {
  TIMERS: 'pocketlab_timers',
  RECENT_CALCULATIONS: 'pocketlab_recent_calculations',
  USER_PREFERENCES: 'pocketlab_user_preferences',
};

// Save timers to AsyncStorage
export const saveTimers = async (timers) => {
  try {
    const jsonValue = JSON.stringify(timers);
    await AsyncStorage.setItem(STORAGE_KEYS.TIMERS, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving timers:', error);
    return false;
  }
};

// Load timers from AsyncStorage
export const loadTimers = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.TIMERS);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading timers:', error);
    return [];
  }
};

// Save recent calculations to AsyncStorage
export const saveRecentCalculations = async (calculations) => {
  try {
    const jsonValue = JSON.stringify(calculations);
    await AsyncStorage.setItem(STORAGE_KEYS.RECENT_CALCULATIONS, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving calculations:', error);
    return false;
  }
};

// Load recent calculations from AsyncStorage
export const loadRecentCalculations = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.RECENT_CALCULATIONS);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading calculations:', error);
    return [];
  }
};

// Save user preferences to AsyncStorage
export const saveUserPreferences = async (preferences) => {
  try {
    const jsonValue = JSON.stringify(preferences);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving preferences:', error);
    return false;
  }
};

// Load user preferences from AsyncStorage
export const loadUserPreferences = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
    return jsonValue != null ? JSON.parse(jsonValue) : {
      // Default preferences
      theme: 'light',
      decimalPlaces: 2,
      defaultUnits: {
        volume: 'mL',
        mass: 'g',
        concentration: 'M'
      }
    };
  } catch (error) {
    console.error('Error loading preferences:', error);
    return {
      theme: 'light',
      decimalPlaces: 2,
      defaultUnits: {
        volume: 'mL',
        mass: 'g',
        concentration: 'M'
      }
    };
  }
};

// Clear all app data
export const clearAllData = async () => {
  try {
    const keys = [
      STORAGE_KEYS.TIMERS,
      STORAGE_KEYS.RECENT_CALCULATIONS,
      STORAGE_KEYS.USER_PREFERENCES
    ];
    await AsyncStorage.multiRemove(keys);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};