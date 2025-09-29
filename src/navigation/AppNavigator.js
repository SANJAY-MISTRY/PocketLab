import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import CalculatorsScreen from '../screens/CalculatorsScreen';
import TimersScreen from '../screens/TimersScreen';
import MolarityCalculator from '../screens/MolarityCalculator';
import ProtocolsScreen from '../screens/ProtocolsScreen';
import ReferencesScreen from '../screens/ReferencesScreen';

// Create navigators
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Calculator stack navigator
const CalculatorStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2980b9',
        },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="Calculators" component={CalculatorsScreen} />
      <Stack.Screen name="MolarityCalculator" component={MolarityCalculator} options={{ title: 'Molarity Calculator' }} />
    </Stack.Navigator>
  );
};

// Main tab navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'CalculatorTab') {
            iconName = focused ? 'calculator' : 'calculator-outline';
          } else if (route.name === 'Timers') {
            iconName = focused ? 'timer' : 'timer-outline';
          } else if (route.name === 'Protocols') {
            iconName = focused ? 'file-document' : 'file-document-outline';
          } else if (route.name === 'References') {
            iconName = focused ? 'book' : 'book-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2980b9',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#2980b9',
        },
        headerTintColor: '#fff',
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: 'Lab.Hacks',
          headerShown: false
        }} 
      />
      <Tab.Screen 
        name="CalculatorTab" 
        component={CalculatorStack} 
        options={{ 
          title: 'Calculators',
          headerShown: false
        }} 
      />
      <Tab.Screen 
        name="Timers" 
        component={TimersScreen} 
      />
      <Tab.Screen 
        name="Protocols" 
        component={ProtocolsScreen} 
      />
      <Tab.Screen 
        name="References" 
        component={ReferencesScreen} 
        options={{ title: 'References' }}
      />
    </Tab.Navigator>
  );
};

// Main app navigator
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};

export default AppNavigator;