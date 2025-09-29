import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import screens
import BufferPrepCalculatorScreen from '../screens/BufferPrepCalculatorScreen';
import CalculatorsScreen from '../screens/CalculatorsScreen';
import DilutionCalculatorScreen from '../screens/DilutionCalculatorScreen';
import FormulasScreen from '../screens/FormulasScreen';
import HomeScreen from '../screens/HomeScreen';
import MastermixCalculatorScreen from '../screens/MastermixCalculatorScreen';
import MolarityCalculatorScreen from '../screens/MolarityCalculatorScreen';
import ProtocolDetailScreen from '../screens/ProtocolDetailScreen';
import ProtocolsScreen from '../screens/ProtocolsScreen';
import ReferencesScreen from '../screens/ReferencesScreen';
import TimersScreen from '../screens/TimersScreen';
import UnitConversionCalculatorScreen from '../screens/UnitConversionCalculatorScreen';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Stack Navigator for the main content
const MainStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={({ navigation }) => ({ 
          title: 'Pocket Lab',
          headerLeft: () => (
            <TouchableOpacity onPress={() => navigation.openDrawer()} style={{ marginLeft: 15 }}>
              <Ionicons name="menu" size={32} color="#003366" />
            </TouchableOpacity>
          ),
        })} 
      />
      <Stack.Screen name="Calculators" component={CalculatorsScreen} />
      <Stack.Screen name="Timers" component={TimersScreen} />
      <Stack.Screen name="Protocols" component={ProtocolsScreen} />
      <Stack.Screen name="References" component={ReferencesScreen} />
      <Stack.Screen name="Formulas" component={FormulasScreen} />
      <Stack.Screen name="ProtocolDetail" component={ProtocolDetailScreen} options={{ title: 'Protocol Details' }} />
      <Stack.Screen name="DilutionCalculator" component={DilutionCalculatorScreen} options={{ title: 'Dilution Calculator' }} />
      <Stack.Screen name="MolarityCalculator" component={MolarityCalculatorScreen} options={{ title: 'Molarity Calculator' }} />
      <Stack.Screen name="BufferPrepCalculator" component={BufferPrepCalculatorScreen} options={{ title: 'Buffer Prep Calculator' }} />
      <Stack.Screen name="MastermixCalculator" component={MastermixCalculatorScreen} options={{ title: 'Mastermix Calculator' }} />
      <Stack.Screen name="UnitConversionCalculator" component={UnitConversionCalculatorScreen} options={{ title: 'Unit Conversion' }} />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Drawer.Navigator initialRouteName="Main">
      <Drawer.Screen name="Main" component={MainStackNavigator} options={{ title: 'Home' }} />
      <Drawer.Screen name="CalculatorsDrawer" component={CalculatorsScreen} options={{ title: 'Calculators' }} />
      <Drawer.Screen name="TimersDrawer" component={TimersScreen} options={{ title: 'Timers' }} />
      <Drawer.Screen name="ProtocolsDrawer" component={ProtocolsScreen} options={{ title: 'Protocols' }} />
      <Drawer.Screen name="ReferencesDrawer" component={ReferencesScreen} options={{ title: 'References' }} />
      <Drawer.Screen name="FormulasDrawer" component={FormulasScreen} options={{ title: 'Formulas' }} />
    </Drawer.Navigator>
  );
};

export default AppNavigator;
