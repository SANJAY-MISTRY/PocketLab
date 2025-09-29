import { createDrawerNavigator } from '@react-navigation/drawer';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import 'react-native-gesture-handler';

// Import screens
import CalculatorsScreen from './app/screens/CalculatorsScreen';
import FormulasScreen from './app/screens/FormulasScreen';
import HomeScreen from './app/screens/HomeScreen';
import ProtocolsScreen from './app/screens/ProtocolsScreen';
import ReferencesScreen from './app/screens/ReferencesScreen';
import TimersScreen from './app/screens/TimersScreen';

// Import calculator screens
import BufferPrepCalculatorScreen from './app/screens/BufferPrepCalculatorScreen';
import DilutionCalculatorScreen from './app/screens/DilutionCalculatorScreen';
import MastermixCalculatorScreen from './app/screens/MastermixCalculatorScreen';
import MolarityCalculatorScreen from './app/screens/MolarityCalculatorScreen';
import UnitConversionCalculatorScreen from './app/screens/UnitConversionCalculatorScreen';

// Import custom drawer
import CustomDrawerContent from './app/components/CustomDrawerContent';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Dark theme
const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#4CAF50',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    border: '#333333',
    notification: '#4CAF50',
  },
};

// Stack Navigator for Calculator screens
function CalculatorStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1E1E1E',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="CalculatorsList" component={CalculatorsScreen} options={{ title: 'Calculators' }} />
      <Stack.Screen name="DilutionCalculator" component={DilutionCalculatorScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MolarityCalculator" component={MolarityCalculatorScreen} options={{ headerShown: false }} />
      <Stack.Screen name="BufferPrepCalculator" component={BufferPrepCalculatorScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MastermixCalculator" component={MastermixCalculatorScreen} options={{ headerShown: false }} />
      <Stack.Screen name="UnitConversionCalculator" component={UnitConversionCalculatorScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <StatusBar style="light" />
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1E1E1E',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerStyle: {
            backgroundColor: '#1E1E1E',
            width: 280,
          },
        }}
      >
        <Drawer.Screen name="Home" component={HomeScreen} options={{ title: 'Lab.Helper' }} />
        <Drawer.Screen name="Calculators" component={CalculatorStack} options={{ headerShown: false }} />
        <Drawer.Screen 
          name="DilutionCalculator" 
          component={DilutionCalculatorScreen} 
          options={{ 
            headerShown: false, 
            drawerItemStyle: { height: 0, overflow: 'hidden' } 
          }} 
        />
        <Drawer.Screen 
          name="MolarityCalculator" 
          component={MolarityCalculatorScreen} 
          options={{ 
            headerShown: false, 
            drawerItemStyle: { height: 0, overflow: 'hidden' } 
          }} 
        />
        <Drawer.Screen 
          name="BufferPrepCalculator" 
          component={BufferPrepCalculatorScreen} 
          options={{ 
            headerShown: false, 
            drawerItemStyle: { height: 0, overflow: 'hidden' } 
          }} 
        />
        <Drawer.Screen 
          name="UnitConversionCalculator" 
          component={UnitConversionCalculatorScreen} 
          options={{ 
            headerShown: false, 
            drawerItemStyle: { height: 0, overflow: 'hidden' } 
          }} 
        />
        <Drawer.Screen 
          name="MastermixCalculator" 
          component={MastermixCalculatorScreen} 
          options={{ 
            headerShown: false, 
            drawerItemStyle: { height: 0, overflow: 'hidden' } 
          }} 
        />
        <Drawer.Screen name="Timers" component={TimersScreen} />
        <Drawer.Screen name="Protocols" component={ProtocolsScreen} />
        <Drawer.Screen name="References" component={ReferencesScreen} options={{ title: 'Tables' }} />
        <Drawer.Screen name="Formulas" component={FormulasScreen} options={{ title: 'Library' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}